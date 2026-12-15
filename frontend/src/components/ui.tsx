import * as AlertPrimitive from "@radix-ui/react-alert-dialog";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import * as SelectPrimitive from "@radix-ui/react-select";
import { Check, ChevronDown, MoreHorizontal, PanelRightClose, X } from "lucide-react";
import React, {
  useEffect,
  useRef,
  useState,
  type ButtonHTMLAttributes,
  type ChangeEvent,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { createPortal } from "react-dom";

const EMPTY_SELECT_VALUE = "__praxis_empty__";

export interface SelectOptionProps {
  value: string | number;
  disabled?: boolean;
  children?: ReactNode;
}

export function SelectOption(_props: SelectOptionProps) {
  return null;
}

interface ParsedSelectOption {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}

function encodeSelectValue(value: string | number | readonly string[] | undefined): string | undefined {
  if (value === undefined) return undefined;
  const text = Array.isArray(value) ? String(value[0] ?? "") : String(value);
  return text === "" ? EMPTY_SELECT_VALUE : text;
}

function decodeSelectValue(value: string): string {
  return value === EMPTY_SELECT_VALUE ? "" : value;
}

function collectSelectOptions(children: ReactNode): ParsedSelectOption[] {
  const options: ParsedSelectOption[] = [];
  React.Children.forEach(children, (child) => {
    if (!React.isValidElement(child)) return;
    if (child.type === React.Fragment) {
      const fragmentProps = child.props as { children?: ReactNode };
      options.push(...collectSelectOptions(fragmentProps.children));
      return;
    }
    if (child.type === "option" || child.type === SelectOption) {
      const optionProps = child.props as {
        value?: string | number;
        disabled?: boolean;
        children?: ReactNode;
      };
      const rawValue = optionProps.value !== undefined
        ? String(optionProps.value)
        : typeof optionProps.children === "string" || typeof optionProps.children === "number"
          ? String(optionProps.children)
          : "";
      options.push({
        value: rawValue,
        label: optionProps.children ?? rawValue,
        disabled: optionProps.disabled,
      });
    }
  });
  return options;
}

export function Button({ className = "", variant = "default", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "default" | "primary" | "danger" | "ghost" }) {
  return <button className={`pg-button pg-button-${variant} ${className}`.trim()} {...props} />;
}

export function Input({ className = "", ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={`pg-input ${className}`.trim()} {...props} />;
}

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "size"> {
  onValueChange?: (value: string) => void;
  placeholder?: string;
}

export function Select({
  className = "",
  value,
  defaultValue,
  onChange,
  onValueChange,
  disabled,
  required,
  name,
  id,
  placeholder,
  children,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
  title,
  tabIndex,
  autoFocus,
}: SelectProps) {
  const options = collectSelectOptions(children);
  const encodedValue = encodeSelectValue(value);
  const encodedDefaultValue = encodeSelectValue(defaultValue);

  function handleValueChange(next: string) {
    const decoded = decodeSelectValue(next);
    onValueChange?.(decoded);
    if (onChange) {
      const event = {
        target: { value: decoded, name: name ?? "" },
        currentTarget: { value: decoded, name: name ?? "" },
      } as ChangeEvent<HTMLSelectElement>;
      onChange(event);
    }
  }

  return (
    <SelectPrimitive.Root
      value={encodedValue}
      defaultValue={encodedDefaultValue}
      onValueChange={handleValueChange}
      disabled={disabled}
      required={required}
      name={name}
    >
      <SelectPrimitive.Trigger
        id={id}
        className={`pg-input pg-select ${className}`.trim()}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-describedby={ariaDescribedBy}
        aria-invalid={ariaInvalid}
        title={title}
        tabIndex={tabIndex}
        autoFocus={autoFocus}
      >
        <SelectPrimitive.Value placeholder={placeholder} />
        <SelectPrimitive.Icon className="pg-select-icon">
          <ChevronDown aria-hidden="true" size={15} />
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Content className="pg-select-content" position="popper" sideOffset={4}>
          <SelectPrimitive.Viewport className="pg-select-viewport">
            {options.map((option, index) => {
              const itemValue = encodeSelectValue(option.value) ?? EMPTY_SELECT_VALUE;
              return (
                <SelectPrimitive.Item
                  key={`${itemValue}-${index}`}
                  value={itemValue}
                  disabled={option.disabled}
                  className="pg-select-item"
                >
                  <SelectPrimitive.ItemIndicator className="pg-select-indicator">
                    <Check aria-hidden="true" size={14} />
                  </SelectPrimitive.ItemIndicator>
                  <SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>
                </SelectPrimitive.Item>
              );
            })}
          </SelectPrimitive.Viewport>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  );
}

export function Textarea({ className = "", ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={`pg-input pg-textarea ${className}`.trim()} {...props} />;
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="pg-field">
      <span className={hint ? "praxis-title" : undefined}>
        {label}
        {hint ? <praxis-tip label={label} text={hint} /> : null}
      </span>
      {children}
    </label>
  );
}

export function Dialog({ open, onOpenChange, children }: { open: boolean; onOpenChange(open: boolean): void; children: ReactNode }) {
  return <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>{children}</DialogPrimitive.Root>;
}

export function DialogContent({ title, description, closeLabel, kind = "modal", children }: { title: string; description: string; closeLabel: string; kind?: "modal" | "drawer"; children: ReactNode }) {
  return <DialogPrimitive.Portal>
    <DialogPrimitive.Overlay className="pg-overlay" />
    <DialogPrimitive.Content className={`pg-dialog pg-dialog-${kind}`}>
      <header><div><DialogPrimitive.Title>{title}</DialogPrimitive.Title><DialogPrimitive.Description>{description}</DialogPrimitive.Description></div><DialogPrimitive.Close asChild><Button variant="ghost" aria-label={closeLabel}><X size={18} aria-hidden="true" /></Button></DialogPrimitive.Close></header>
      <div className="pg-dialog-body">{children}</div>
    </DialogPrimitive.Content>
  </DialogPrimitive.Portal>;
}

export function ConfirmDialog({ open, title, description, cancel, confirm, danger = false, busy = false, children, onOpenChange, onConfirm }: { open: boolean; title: string; description: string; cancel: string; confirm: string; danger?: boolean; busy?: boolean; children?: ReactNode; onOpenChange(open: boolean): void; onConfirm(): void }) {
  return <AlertPrimitive.Root open={open} onOpenChange={onOpenChange}><AlertPrimitive.Portal>
    <AlertPrimitive.Overlay className="pg-overlay" />
    <AlertPrimitive.Content className="pg-alert">
      <AlertPrimitive.Title>{title}</AlertPrimitive.Title><AlertPrimitive.Description>{description}</AlertPrimitive.Description>
      {children}
      <div className="pg-dialog-actions"><AlertPrimitive.Cancel asChild><Button disabled={busy}>{cancel}</Button></AlertPrimitive.Cancel><Button variant={danger ? "danger" : "primary"} disabled={busy} onClick={onConfirm}>{confirm}</Button></div>
    </AlertPrimitive.Content>
  </AlertPrimitive.Portal></AlertPrimitive.Root>;
}

export function Code({ children }: { children: ReactNode }) { return <code className="pg-code">{children}</code>; }

let activeGuardInspectors = 0;
const INSPECTOR_WIDTH_KEY = "praxis.console.inspectorWidth";

function readStoredInspectorWidth(): number | undefined {
  try {
    const raw = window.localStorage.getItem(INSPECTOR_WIDTH_KEY);
    if (!raw) return undefined;
    const parsed = Number(raw);
    if (Number.isFinite(parsed)) return Math.min(720, Math.max(340, Math.round(parsed)));
  } catch {}
  return undefined;
}

function writeStoredInspectorWidth(width: number): void {
  try {
    window.localStorage.setItem(INSPECTOR_WIDTH_KEY, String(width));
  } catch {}
}

export function InspectorPane({ open, title, description, collapseLabel, onClose, children }: {
  open: boolean;
  title: string;
  description?: string;
  collapseLabel: string;
  onClose: () => void;
  children: ReactNode;
}) {
  const paneRef = useRef<HTMLElement>(null);
  const [resizing, setResizing] = useState(false);

  useEffect(() => {
    if (!open) return;
    activeGuardInspectors += 1;
    document.documentElement.dataset.praxisInspectorOpen = "true";
    const stored = readStoredInspectorWidth();
    if (stored) document.documentElement.style.setProperty("--praxis-inspector-width", `${stored}px`);
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (document.querySelector('[role="dialog"], [role="alertdialog"]')) return;
      onClose();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      activeGuardInspectors = Math.max(0, activeGuardInspectors - 1);
      if (activeGuardInspectors === 0) delete document.documentElement.dataset.praxisInspectorOpen;
    };
  }, [open, onClose]);

  function startResize(event: React.MouseEvent<HTMLDivElement>) {
    event.preventDefault();
    const startX = event.clientX;
    const startWidth = paneRef.current?.getBoundingClientRect().width || readStoredInspectorWidth() || 460;
    let latestWidth = startWidth;
    setResizing(true);
    function onMouseMove(moveEvent: MouseEvent) {
      latestWidth = Math.min(720, Math.max(340, Math.round(startWidth + (startX - moveEvent.clientX))));
      document.documentElement.style.setProperty("--praxis-inspector-width", `${latestWidth}px`);
    }
    function onMouseUp() {
      setResizing(false);
      writeStoredInspectorWidth(latestWidth);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    }
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  }

  function resetWidth() {
    document.documentElement.style.setProperty("--praxis-inspector-width", "460px");
    writeStoredInspectorWidth(460);
  }

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <aside ref={paneRef} className="praxis-inspector-pane pg-inspector" role="complementary" aria-label={title}>
      <div
        className="praxis-inspector-resizer"
        role="separator"
        aria-orientation="vertical"
        data-resizing={resizing ? "true" : undefined}
        onMouseDown={startResize}
        onDoubleClick={resetWidth}
      />
      <header className="pg-inspector-header">
        <div>
          <h2>{title}</h2>
          {description ? <p>{description}</p> : null}
        </div>
        <button type="button" className="pg-collapse-btn" onClick={onClose} aria-label={collapseLabel}>
          <PanelRightClose aria-hidden="true" size={16} />
          <span>{collapseLabel}</span>
        </button>
      </header>
      <div className="pg-dialog-body">{children}</div>
    </aside>,
    document.body,
  );
}

export interface RowActionItem {
  key: string;
  label: string;
  onClick: () => void;
  disabled?: boolean;
  variant?: "default" | "primary" | "danger";
}

export function RowActions({ actions, moreLabel, maxInline = 3 }: { actions: RowActionItem[]; moreLabel: string; maxInline?: number }) {
  const [open, setOpen] = useState(false);
  const [menuStyle, setMenuStyle] = useState<React.CSSProperties>();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const inline = actions.slice(0, maxInline);
  const overflow = actions.slice(maxInline);

  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    function onScroll() { setOpen(false); }
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("scroll", onScroll, true);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("scroll", onScroll, true);
    };
  }, [open]);

  function toggleMenu(event: React.MouseEvent<HTMLButtonElement>) {
    event.stopPropagation();
    if (open) { setOpen(false); return; }
    const rect = triggerRef.current?.getBoundingClientRect();
    if (rect && (rect.width > 0 || rect.height > 0)) {
      setMenuStyle({ position: "fixed", top: rect.bottom + 4, right: Math.max(8, window.innerWidth - rect.right) });
    } else {
      setMenuStyle(undefined);
    }
    setOpen(true);
  }

  return (
    <div
      ref={rootRef}
      className="pg-row-actions"
      onClick={(event) => event.stopPropagation()}
      onKeyDown={(event) => { if (event.key === "Enter" || event.key === " ") event.stopPropagation(); }}
    >
      {inline.map((action) => (
        <button
          key={action.key}
          type="button"
          disabled={action.disabled}
          className={`pg-row-action-btn${action.variant && action.variant !== "default" ? ` pg-row-action-btn--${action.variant}` : ""}`}
          onClick={(event) => { event.stopPropagation(); action.onClick(); }}
        >
          {action.label}
        </button>
      ))}
      {overflow.length > 0 && (
        <div className="pg-row-actions-more">
          <button
            ref={triggerRef}
            type="button"
            className="pg-row-action-btn pg-row-action-btn--icon"
            aria-label={moreLabel}
            aria-haspopup="menu"
            aria-expanded={open}
            onClick={toggleMenu}
          >
            <MoreHorizontal aria-hidden="true" size={15} />
          </button>
          {open && (
            <div className="pg-row-actions-menu" role="menu" style={menuStyle}>
              {overflow.map((action) => (
                <button
                  key={action.key}
                  type="button"
                  role="menuitem"
                  disabled={action.disabled}
                  className={`pg-row-actions-item${action.variant === "danger" ? " pg-row-actions-item--danger" : ""}`}
                  onClick={(event) => { event.stopPropagation(); setOpen(false); action.onClick(); }}
                >
                  {action.label}
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
