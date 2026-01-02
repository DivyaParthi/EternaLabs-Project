"use client";

import React from "react";

type Token = {
  name: string;
  symbol: string;
  price: number;
  prevPrice: number;
};

type Props = {
  token: Token;
  index: number;
  activeRow: number | null;
  setActiveRow: (v: number | null) => void;
  showTooltip: number | null;
  setShowTooltip: (v: number | null) => void;
};

export default function TokenRow({
  token,
  index,
  activeRow,
  setActiveRow,
  showTooltip,
  setShowTooltip,
}: Props) {
  const priceColor =
    token.price > token.prevPrice
      ? "green"
      : token.price < token.prevPrice
      ? "red"
      : "#000";

  return (
    <tr
      onMouseEnter={() => setActiveRow(index)}
      onMouseLeave={() => setActiveRow(null)}
      onClick={() => setActiveRow(index)}
      style={{
        background: activeRow === index ? "#f5f5f5" : "transparent",
        cursor: "pointer",
        transition: "background 0.2s",
      }}
    >
      <td style={tdStyle}>{token.name}</td>
      <td style={tdStyle}>{token.symbol}</td>
      <td
        style={{
          ...tdStyle,
          color: priceColor,
          fontWeight: 600,
          position: "relative",
          transition: "color 0.4s",
        }}
        onMouseEnter={() => setShowTooltip(index)}
        onMouseLeave={() => setShowTooltip(null)}
      >
        ${token.price.toLocaleString()}
        {showTooltip === index && (
          <span style={tooltipStyle}>Live price</span>
        )}
      </td>
    </tr>
  );
}

const tdStyle: React.CSSProperties = {
  padding: "10px",
  borderBottom: "1px solid #eee",
};

const tooltipStyle: React.CSSProperties = {
  position: "absolute",
  top: "100%",
  left: 0,
  background: "#000",
  color: "#fff",
  padding: "4px 8px",
  borderRadius: "4px",
  fontSize: "12px",
  whiteSpace: "nowrap",
};
