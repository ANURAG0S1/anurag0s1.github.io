import { ButtonLink, type ButtonLinkProps } from "@/components/beui/button/base";
import { Magnetic } from "@/components/beui/magnetic";
import { cn } from "@/lib/utils";

type CtaSize = "sm" | "md" | "lg";

/** Heights and type that match the site's original buttons (36 / 44 / 54px). */
const SIZE_CLASS: Record<CtaSize, string> = {
  sm: "h-9 px-3.5 text-sm",
  md: "h-11 px-5 text-[0.95rem]",
  lg: "h-[54px] px-[26px] text-base",
};

export type CtaLinkProps = Omit<ButtonLinkProps, "size"> & {
  size?: CtaSize;
  /** Magnetic pull strength. Default 0.25. */
  strength?: number;
  /** Classes for the magnetic wrapper, e.g. to stretch it full width. */
  wrapperClassName?: string;
};

/**
 * A link styled as a beUI button that leans toward the pointer (beUI Magnetic).
 * The pull is skipped on touch screens and with reduced motion.
 */
export function CtaLink({
  size = "md",
  strength = 0.25,
  wrapperClassName,
  className,
  ...rest
}: CtaLinkProps) {
  return (
    <Magnetic strength={strength} className={wrapperClassName}>
      <ButtonLink
        size="md"
        className={cn("font-semibold whitespace-nowrap", SIZE_CLASS[size], className)}
        {...rest}
      />
    </Magnetic>
  );
}
