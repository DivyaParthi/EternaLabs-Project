import { NextResponse } from "next/server";

export async function GET() {
  await new Promise((r) => setTimeout(r, 1000)); // delay to see loading

  return NextResponse.json([
    { name: "Bitcoin", symbol: "BTC", price: 30000 },
    { name: "Ethereum", symbol: "ETH", price: 2000 },
    { name: "Solana", symbol: "SOL", price: 40 },
  ]);
}

