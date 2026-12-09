import * as React from "react";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

// The site has exactly two button designs, identical in shape and size on
// every screen: SOLID (filled) and OUTLINE (hollow, bordered).
//   primary         - solid orange
//   secondary       - outline orange
//   inverse         - solid white, for orange or dark panels
//   inverse-outline - outline white, for orange or dark panels
//   muted           - kept for older content; renders as outline
// `size` is accepted for compatibility but every button is the same size.
export type ButtonVariant = "primary" | "secondary" | "inverse" | "inverse-outline" | "muted";

export interface CustomButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  rightIcon?: LucideIcon;
  iconClassName?: string;
  iconContainerClassName?: string;
  size?: "xs" | "sm" | "md" | "lg";
  variant?: ButtonVariant;
}

const variantClasses: Record<ButtonVariant, { button: string; chip: string; icon: string }> = {
  primary: {
    button: "bg-[#F3651B] border-[#F3651B] text-white hover:bg-[#E2560F] hover:border-[#E2560F]",
    chip: "bg-white",
    icon: "text-[#F3651B]",
  },
  secondary: {
    button: "bg-white border-[#F3651B] text-[#F3651B] hover:bg-[#FEF0E7]",
    chip: "bg-[#F3651B]",
    icon: "text-white",
  },
  inverse: {
    button: "bg-white border-white text-[#252B37] hover:bg-[#FEF0E7] hover:border-[#FEF0E7]",
    chip: "bg-[#F3651B]",
    icon: "text-white",
  },
  "inverse-outline": {
    button: "bg-transparent border-white text-white hover:bg-white/10",
    chip: "bg-white",
    icon: "text-[#F3651B]",
  },
  muted: {
    button: "bg-white border-[#F3651B] text-[#F3651B] hover:bg-[#FEF0E7]",
    chip: "bg-[#F3651B]",
    icon: "text-white",
  },
};

// Shared shape: 44px tall pill, 16px medium text, 1.5px border on both designs
// (solid buttons get a same-colour border so both are exactly the same size).
const BASE =
  "items-center justify-center gap-3 shrink-0 w-fit rounded-full border-[1.5px] h-11 text-base font-medium leading-none whitespace-nowrap " +
  "transition-colors duration-200 motion-reduce:transition-none " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F3651B]/50 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

/** Classes for anything that should look like a site button (links included). */
export function buttonClasses({ variant = "primary", withIcon = false, className }: { variant?: ButtonVariant; withIcon?: boolean; className?: string } = {}) {
  // On phones every button is full width with its label (and arrow) centred, so
  // buttons stacked in a group always line up. From 640px up they size to the text.
  return cn("inline-flex", BASE, withIcon ? "pl-5 pr-1" : "px-6", variantClasses[variant].button, className, "max-sm:w-full justify-center");
}

/** The round arrow chip at the end of a button. */
export function ButtonIcon({ icon: Icon, variant = "primary", className, iconClassName }: { icon: LucideIcon; variant?: ButtonVariant; className?: string; iconClassName?: string }) {
  return (
    <span className={cn("inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full", variantClasses[variant].chip, className)}>
      <Icon className={cn("h-4 w-4", variantClasses[variant].icon, iconClassName)} aria-hidden="true" />
    </span>
  );
}

const CustomButton = React.forwardRef<HTMLButtonElement, CustomButtonProps>(
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  ({ className, rightIcon: RightIcon, iconClassName, iconContainerClassName, size, variant = "primary", children, ...props }, ref) => (
    <button ref={ref} className={buttonClasses({ variant, withIcon: !!RightIcon, className: cn("flex my-2", className) })} {...props}>
      <span>{children}</span>
      {RightIcon && <ButtonIcon icon={RightIcon} variant={variant} className={iconContainerClassName} />}
    </button>
  )
);

CustomButton.displayName = "CustomButton";

export { CustomButton };
