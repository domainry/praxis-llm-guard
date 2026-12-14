use anyhow::{Result, ensure};
use reqwest::dns::{Addrs, Name, Resolve, Resolving};
use std::{
    error::Error,
    io,
    net::{IpAddr, Ipv4Addr, Ipv6Addr},
};
use url::Url;

#[derive(Clone, Copy)]
struct GuardedResolver {
    allow_loopback: bool,
}

impl Resolve for GuardedResolver {
    fn resolve(&self, name: Name) -> Resolving {
        let host = name.as_str().to_owned();
        let allow_loopback = self.allow_loopback;
        Box::pin(async move {
            let resolved = tokio::net::lookup_host((host.as_str(), 0))
                .await
                .map_err(|_| resolver_error())?;
            let mut addresses = resolved.collect::<Vec<_>>();
            if addresses.is_empty()
                || addresses
                    .iter()
                    .any(|address| !allowed_address(address.ip(), allow_loopback))
            {
                return Err(resolver_error());
            }
            addresses.sort_unstable();
            addresses.dedup();
            let addresses: Addrs = Box::new(addresses.into_iter());
            Ok(addresses)
        })
    }
}

pub fn client_builder(allow_loopback: bool) -> reqwest::ClientBuilder {
    reqwest::Client::builder().dns_resolver(GuardedResolver { allow_loopback })
}

pub fn validate_endpoint_address(endpoint: &Url, allow_loopback: bool) -> Result<()> {
    let host = endpoint
        .host_str()
        .ok_or_else(|| anyhow::anyhow!("endpoint host is required"))?;
    if let Ok(address) = host.parse::<IpAddr>() {
        ensure!(
            allowed_address(address, allow_loopback),
            "endpoint address is forbidden"
        );
    }
    Ok(())
}

pub fn loopback_host(host: &str) -> bool {
    host.eq_ignore_ascii_case("localhost")
        || host
            .parse::<IpAddr>()
            .is_ok_and(|address| address.is_loopback())
}

fn allowed_address(address: IpAddr, allow_loopback: bool) -> bool {
    !always_forbidden(address) && (allow_loopback || !address.is_loopback())
}

fn always_forbidden(address: IpAddr) -> bool {
    match normalize(address) {
        IpAddr::V4(address) => {
            let octets = address.octets();
            address.is_unspecified()
                || address.is_multicast()
                || address.is_link_local()
                || address.is_broadcast()
                || octets[0] == 0
                || octets[0] == 100 && (64..=127).contains(&octets[1])
                || address == Ipv4Addr::new(168, 63, 129, 16)
        }
        IpAddr::V6(address) => {
            let segments = address.segments();
            address.is_unspecified()
                || address.is_multicast()
                || address.is_unicast_link_local()
                || segments[..6] == [0x0064, 0xff9b, 0, 0, 0, 0]
                || segments[..3] == [0x0064, 0xff9b, 1]
                || address == Ipv6Addr::new(0xfd00, 0x0ec2, 0, 0, 0, 0, 0, 0x0254)
                || address == Ipv6Addr::new(0xfd20, 0x00ce, 0, 0, 0, 0, 0, 0x0254)
        }
    }
}

fn normalize(address: IpAddr) -> IpAddr {
    match address {
        IpAddr::V6(address) => address
            .to_ipv4_mapped()
            .map(IpAddr::V4)
            .unwrap_or(IpAddr::V6(address)),
        address => address,
    }
}

fn resolver_error() -> Box<dyn Error + Send + Sync> {
    io::Error::new(
        io::ErrorKind::PermissionDenied,
        "destination is not allowed",
    )
    .into()
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn infrastructure_addresses_are_always_forbidden() {
        for value in [
            "0.0.0.0",
            "168.63.129.16",
            "169.254.169.254",
            "100.100.100.200",
            "255.255.255.255",
            "ff02::1",
            "fe80::1",
            "64:ff9b::a9fe:a9fe",
            "64:ff9b:1::a9fe:a9fe",
            "fd00:ec2::254",
            "fd20:ce::254",
            "::ffff:169.254.169.254",
        ] {
            assert!(always_forbidden(value.parse().unwrap()), "{value}");
        }
    }

    #[test]
    fn loopback_requires_an_explicit_endpoint_policy() {
        let loopback = "127.0.0.1".parse().unwrap();
        assert!(!allowed_address(loopback, false));
        assert!(allowed_address(loopback, true));
        assert!(allowed_address("10.0.0.8".parse().unwrap(), false));
        assert!(allowed_address("8.8.8.8".parse().unwrap(), false));
    }
}
