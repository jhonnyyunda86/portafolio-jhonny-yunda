import React from "react";

export default function SectionDivider() {
  return (
    <div aria-hidden="true" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div
        className="h-px w-full opacity-55"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--accent-hex), var(--accent-2-hex), transparent)",
        }}
      />
    </div>
  );
}
