type MarkKind = "missed" | "sent" | "reply" | "forward" | "review";

/** Shared, angular signal-path graphics inspired by the Scale Surge arrow. */
export function ServiceMark({ kind, className = "" }: { kind: MarkKind; className?: string }) {
  return (
    <svg className={`service-mark service-mark-${kind} ${className}`} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="miter" aria-hidden="true">
      {kind === "missed" && <>
        <path className="mark-structure" d="M5 35V13h23M5 35h12" />
        <path d="M17 13h18v12M29 19l6 6 6-6M29 32l10 10m0-10L29 42" />
        <path className="mark-terminal" d="M2 32h6v6H2z" />
      </>}
      {kind === "sent" && <>
        <path className="mark-structure" d="M5 8h30v22H18L8 40V30H5z" />
        <path d="M15 19h27m-8-8 8 8-8 8" />
        <path className="mark-terminal" d="M2 5h6v6H2z" />
      </>}
      {kind === "reply" && <>
        <path className="mark-structure" d="M43 8H13v22h17l10 10V30h3z" />
        <path d="M32 19H5m8-8-8 8 8 8" />
        <path className="mark-terminal" d="M40 5h6v6h-6z" />
      </>}
      {kind === "forward" && <>
        <path className="mark-structure" d="M28 4h15v39H28V31M33 37h5" />
        <path d="M4 23h30m-8-8 8 8-8 8M5 10h12v6M5 36h12v-6" />
        <path className="mark-terminal" d="M1 20h6v6H1z" />
      </>}
      {kind === "review" && <>
        <path className="mark-structure" d="M5 7h38v26H22L10 43V33H5z" />
        <path d="m24 11 2.6 5.5 6 .8-4.3 4.3 1 6-5.3-2.8-5.3 2.8 1-6-4.3-4.3 6-.8z" />
        <path className="mark-terminal" d="M2 4h6v6H2z" />
      </>}
    </svg>
  );
}
