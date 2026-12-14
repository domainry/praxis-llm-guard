import { enUS, type LocaleMessages } from "./locales/en-US";
import { jaJP } from "./locales/ja-JP";
import { zhCN } from "./locales/zh-CN";
import type { SupportedLocale } from "./contracts";

export type MessageKey = keyof LocaleMessages;

export interface Translator {
  locale: SupportedLocale;
  text(key: MessageKey): string;
  number(value: number): string;
  date(value: number): string;
}

export function translator(locale: string): Translator {
  const normalized: SupportedLocale = locale === "zh-CN" || locale === "ja-JP" ? locale : "en-US";
  const messages: LocaleMessages = normalized === "zh-CN" ? zhCN : normalized === "ja-JP" ? jaJP : enUS;
  return {
    locale: normalized,
    text: (key) => messages[key],
    number: (value) => new Intl.NumberFormat(normalized).format(value),
    date: (value) => new Intl.DateTimeFormat(normalized, { dateStyle: "medium", timeStyle: "short" }).format(new Date(value)),
  };
}
