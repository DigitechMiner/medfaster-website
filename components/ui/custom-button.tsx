import * as React from "react";
import { cn } from "@/lib/utils";
import { styleClass } from "@/lib/buttons";

// Every button on the website looks the same: shape, size, text and the arrow
// come from Settings → Site Settings → Buttons, and only the colours change
// with the style. The rules are .kr-btn in app/(frontend)/globals.css.
//
// Styles a button uses by default (`variant`):
//   primary         - Solid
//   secondary       - Outline
//   inverse         - Light, for orange or dark panels
//   inverse-outline - outline version of Light, for orange or dark panels
//   muted           - older content; same as Outline
// A style picked on the button's field in the admin (`buttonStyle`) wins over the default.
export type ButtonVariant = "primary" | "secondary" | "inverse" | "inverse-outline" | "muted";

/** The symbol in the circle at the end of the button (shown when Buttons → Arrow is on). */
export type ButtonIconKind = "arrow" | "download" | "menu";

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary: "kr-btn--solid",
  secondary: "kr-btn--outline",
  muted: "kr-btn--outline",
  inverse: "kr-btn--light",
  "inverse-outline": "kr-btn--light-outline",
};

export interface CustomButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  /** Style picked in the admin for this button ("solid", "outline", "light" or an added style) */
  buttonStyle?: string;
  icon?: ButtonIconKind;
  /** @deprecated The arrow is set for every button in Site Settings → Buttons */
  rightIcon?: unknown;
  /** @deprecated */
  iconClassName?: string;
  /** @deprecated */
  iconContainerClassName?: string;
  /** @deprecated Every button is the same size */
  size?: "xs" | "sm" | "md" | "lg";
}

/** Classes for anything that should look like a site button (links included). */
export function buttonClasses({
  variant = "primary",
  buttonStyle,
  icon = "arrow",
  className,
}: { variant?: ButtonVariant; buttonStyle?: string; icon?: ButtonIconKind; className?: string; withIcon?: boolean } = {}) {
  return cn(
    "inline-flex items-center gap-2 shrink-0 w-fit transition-colors duration-200 motion-reduce:transition-none",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3651B]/50 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
    className,
    "kr-btn",
    VARIANT_CLASS[variant],
    styleClass(buttonStyle),
    icon !== "arrow" && `kr-btn--icon-${icon}`
  );
}

const CustomButton = React.forwardRef<HTMLButtonElement, CustomButtonProps>(
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  ({ className, rightIcon, iconClassName, iconContainerClassName, size, variant = "primary", buttonStyle, icon, children, ...props }, ref) => (
    <button ref={ref} className={buttonClasses({ variant, buttonStyle, icon, className: cn("flex", className) })} {...props}>
      <span>{children}</span>
    </button>
  )
);

CustomButton.displayName = "CustomButton";

export { CustomButton };
