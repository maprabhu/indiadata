/**
 * Joins conditional class names. A tiny local helper avoids pulling in `clsx` for a
 * handful of components (see docs/decisions/0001-phase-1-frontend-stack.md).
 */
export function cn(
  ...values: Array<string | false | null | undefined>
): string {
  return values.filter(Boolean).join(" ");
}
