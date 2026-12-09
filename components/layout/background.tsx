/** Soft aurora gradient + grain. Pure CSS, fixed behind content. */
export function Background() {
  return (
    <>
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div
          className="animate-aurora absolute -top-1/3 -left-1/4 h-[70vh] w-[70vw] rounded-full blur-[120px]"
          style={{ background: "var(--aurora-1)" }}
        />
        <div
          className="animate-aurora absolute top-1/4 -right-1/4 h-[60vh] w-[60vw] rounded-full blur-[120px] [animation-delay:-6s]"
          style={{ background: "var(--aurora-2)" }}
        />
        <div
          className="animate-aurora absolute -bottom-1/4 left-1/4 h-[50vh] w-[50vw] rounded-full blur-[120px] [animation-delay:-12s]"
          style={{ background: "var(--aurora-3)" }}
        />
      </div>
      <div aria-hidden className="grain" />
    </>
  );
}
