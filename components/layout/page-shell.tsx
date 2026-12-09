/** Top padding for standalone routes so content clears the sticky navbar. */
export function PageShell({ children }: { children: React.ReactNode }) {
  return <div className="pt-6 sm:pt-10">{children}</div>;
}
