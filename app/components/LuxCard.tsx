"use client";

import React from "react";

type LuxCardProps = {
  title: string;
  eyebrow?: string;
  footer?: React.ReactNode;
  children: React.ReactNode;
};

export const LuxCard: React.FC<LuxCardProps> = ({
  eyebrow,
  title,
  children,
  footer
}) => (
  <article className="lux-card">
    {eyebrow ? <span className="badge">{eyebrow}</span> : null}
    <h3 style={{ marginTop: "1.25rem", marginBottom: "1rem" }}>{title}</h3>
    <div style={{ color: "rgba(255, 255, 255, 0.85)", lineHeight: 1.8 }}>
      {children}
    </div>
    {footer ? (
      <footer
        style={{
          marginTop: "1.5rem",
          paddingTop: "1.5rem",
          borderTop: "1px solid rgba(255,255,255,0.08)",
          color: "rgba(255,255,255,0.6)",
          fontSize: "0.9rem"
        }}
      >
        {footer}
      </footer>
    ) : null}
  </article>
);
