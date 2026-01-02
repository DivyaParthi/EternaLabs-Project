"use client";

import React from "react";

export default function SkeletonRow() {
  return (
    <tr>
      <td style={skeleton} />
      <td style={skeleton} />
      <td style={skeleton} />
    </tr>
  );
}

const skeleton: React.CSSProperties = {
  height: "18px",
  background: "#e5e5e5",
  borderRadius: "4px",
  margin: "8px",
};
