import { cn } from "@/lib/utils";

/** Text that rolls up and is replaced by a copy of itself on hover of a `group` parent. */
export function RollText({ children, className }: { children: string; className?: string }) {
  return (
    <span className={cn("relative block overflow-hidden", className)}>
      <span className="block translate-y-0 skew-y-0 transition duration-500 ease-out group-hover:-translate-y-[125%] group-hover:skew-y-6">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 block translate-y-[125%] skew-y-6 transition duration-500 ease-out group-hover:translate-y-0 group-hover:skew-y-0"
      >
        {children}
      </span>
    </span>
  );
}
