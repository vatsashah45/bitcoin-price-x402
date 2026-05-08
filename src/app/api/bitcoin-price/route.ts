import { NextRequest, NextResponse } from "next/server";
import { withX402, x402ResourceServer } from "@x402/next";
import { HTTPFacilitatorClient } from "@x402/core/server";
import { ExactEvmScheme } from "@x402/evm/exact/server";

const facilitatorClient = new HTTPFacilitatorClient({
  url: "https://facilitator.x402.org",
});

const resourceServer = new x402ResourceServer(facilitatorClient).register(
  "eip155:8453",
  new ExactEvmScheme()
);

const handler = async (_request: NextRequest): Promise<NextResponse> => {
  const res = await fetch(
    "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd",
    { next: { revalidate: 30 } }
  );

  if (!res.ok) {
    return NextResponse.json(
      { error: "Failed to fetch Bitcoin price" },
      { status: 502 }
    );
  }

  const data = await res.json();

  return NextResponse.json({
    bitcoin: {
      usd: data.bitcoin.usd,
    },
    timestamp: new Date().toISOString(),
  });
};

export const GET = withX402(
  handler,
  {
    accepts: {
      scheme: "exact",
      price: "$0.01",
      network: "eip155:8453",
      payTo: "0x52ce108ae72712929fd2b8c6177a9b39e0ccf644",
    },
    description: "Current Bitcoin price in USD",
  },
  resourceServer,
  undefined,
  undefined,
  false
);
