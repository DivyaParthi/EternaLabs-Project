"use client";

import React, { useEffect, useMemo, useState } from "react";
import TokenRow from "./TokenRow";
import SkeletonRow from "./SkeletonRow";

type Token = {
  name: string;
  symbol: string;
  price: number;
  prevPrice: number;
};

type SortKey = "name" | "symbol" | "price";

export default function TokensTable() {
  const [tokens, setTokens] = useState<Token[]>([]);
  const [loading, setLoading] = useState(true);

  const [activeRow, setActiveRow] = useState<number | null>(null);
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [sortAsc, setSortAsc] = useState(true);
  const [showTooltip, setShowTooltip] = useState<number | null>(null);

  useEffect(() => {
    setTimeout(() => {
      setTokens([
        { name: "Bitcoin", symbol: "BTC", price: 30000, prevPrice: 30000 },
        { name: "Ethereum", symbol: "ETH", price: 2000, prevPrice: 2000 },
        { name: "Solana", symbol: "SOL", price: 40, prevPrice: 40 },
      ]);
      setLoading(false);
    }, 1200);
  }, []);

  useEffect(() => {
    if (loading) return;

    const interval = setInterval(() => {
      setTokens((prev) =>
        prev.map((token) => {
          const change =
            Math.random() > 0.5
              ? Math.random() * 50
              : -Math.random() * 50;

          return {
            ...token,
            prevPrice: token.price,
            price: Math.max(1, +(token.price + change).toFixed(2)),
          };
        })
      );
    }, 2000);

    return () => clearInterval(interval);
  }, [loading]);

  const sortedTokens = useMemo(() => {
    return [...tokens].sort((a, b) => {
      if (a[sortKey] < b[sortKey]) return sortAsc ? -1 : 1;
      if (a[sortKey] > b[sortKey]) return sortAsc ? 1 : -1;
      return 0;
    });
  }, [tokens, sortKey, sortAsc]);

  const handleSort = (key: SortKey) => {
    if (key === sortKey) setSortAsc((p) => !p);
    else {
      setSortKey(key);
      setSortAsc(true);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ fontSize: "20px", marginBottom: "12px" }}>
        Token Trading Table
      </h1>

      <table style={tableStyle}>
        <thead>
          <tr style={{ background: "#eee" }}>
            <th style={thStyle} onClick={() => handleSort("name")}>
              Name
            </th>
            <th style={thStyle} onClick={() => handleSort("symbol")}>
              Symbol
            </th>
            <th style={thStyle} onClick={() => handleSort("price")}>
              Price
            </th>
          </tr>
        </thead>

        <tbody>
          {loading &&
            Array.from({ length: 3 }).map((_, i) => (
              <SkeletonRow key={i} />
            ))}

          {!loading &&
            sortedTokens.map((token, index) => (
              <TokenRow
                key={token.symbol}
                token={token}
                index={index}
                activeRow={activeRow}
                setActiveRow={setActiveRow}
                showTooltip={showTooltip}
                setShowTooltip={setShowTooltip}
              />
            ))}
        </tbody>
      </table>
    </div>
  );
}

const tableStyle: React.CSSProperties = {
  width: "100%",
  borderCollapse: "collapse",
  border: "1px solid #ddd",
};

const thStyle: React.CSSProperties = {
  padding: "10px",
  borderBottom: "1px solid #ccc",
  cursor: "pointer",
  textAlign: "left",
};






