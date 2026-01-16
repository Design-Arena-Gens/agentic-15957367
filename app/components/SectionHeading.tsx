"use client";

import React from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: React.ReactNode;
  align?: "left" | "center";
};

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  description,
  align = "left"
}) => (
  <header
    style={{
      textAlign: align as "left" | "center",
      margin: align === "center" ? "0 auto 3rem" : "0 0 3rem",
      maxWidth: align === "center" ? "62ch" : "72ch"
    }}
  >
    {eyebrow ? (
      <span className="capsule" style={{ marginBottom: "1rem" }}>
        {eyebrow}
      </span>
    ) : null}
    <h2>{title}</h2>
    <div className="golden-divider" />
    {description ? (
      <div
        style={{
          color: "rgba(255,255,255,0.82)",
          fontSize: "1.05rem",
          lineHeight: 1.8
        }}
      >
        {description}
      </div>
    ) : null}
  </header>
);
