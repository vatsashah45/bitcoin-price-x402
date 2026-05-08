export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-[family-name:var(--font-geist-mono)] dark:bg-black">
      <main className="flex flex-1 w-full max-w-2xl flex-col justify-center py-32 px-8">
        <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50 mb-2">
          Bitcoin Price API
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 mb-10">
          Pay-per-call via x402. $0.01 USDC on Base per request.
        </p>

        <div className="space-y-6">
          <section>
            <h2 className="text-sm font-medium text-zinc-400 uppercase tracking-wider mb-3">
              Endpoint
            </h2>
            <code className="block bg-zinc-900 text-green-400 px-4 py-3 rounded text-sm">
              GET /api/bitcoin-price
            </code>
          </section>

          <section>
            <h2 className="text-sm font-medium text-zinc-400 uppercase tracking-wider mb-3">
              How it works
            </h2>
            <ol className="list-decimal list-inside space-y-2 text-zinc-600 dark:text-zinc-300 text-sm leading-relaxed">
              <li>
                Call the endpoint without payment &mdash; you get a{" "}
                <code className="bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded text-xs">
                  402 Payment Required
                </code>{" "}
                response with payment instructions.
              </li>
              <li>
                Sign a USDC transfer authorization (EIP-3009) for $0.01 on Base.
              </li>
              <li>
                Retry the request with the{" "}
                <code className="bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded text-xs">
                  X-PAYMENT
                </code>{" "}
                header &mdash; payment is verified and settled automatically.
              </li>
              <li>Receive the Bitcoin price data.</li>
            </ol>
          </section>

          <section>
            <h2 className="text-sm font-medium text-zinc-400 uppercase tracking-wider mb-3">
              Example with @x402/fetch
            </h2>
            <pre className="bg-zinc-900 text-zinc-100 px-4 py-3 rounded text-sm overflow-x-auto leading-relaxed">
{`import { wrapFetch } from "@x402/fetch";
import { createWalletClient, http } from "viem";
import { base } from "viem/chains";
import { privateKeyToAccount } from "viem/accounts";

const account = privateKeyToAccount(PRIVATE_KEY);
const wallet = createWalletClient({
  account,
  chain: base,
  transport: http(),
});

const fetchX402 = wrapFetch(fetch, wallet);
const res = await fetchX402(
  "https://your-domain.com/api/bitcoin-price"
);
const data = await res.json();
console.log(data);`}
            </pre>
          </section>

          <section>
            <h2 className="text-sm font-medium text-zinc-400 uppercase tracking-wider mb-3">
              Response
            </h2>
            <pre className="bg-zinc-900 text-zinc-100 px-4 py-3 rounded text-sm">
{`{
  "bitcoin": { "usd": 104250.00 },
  "timestamp": "2026-05-08T12:00:00.000Z"
}`}
            </pre>
          </section>

          <section>
            <h2 className="text-sm font-medium text-zinc-400 uppercase tracking-wider mb-3">
              Payment details
            </h2>
            <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-1 text-sm text-zinc-600 dark:text-zinc-300">
              <dt className="text-zinc-400">Price</dt>
              <dd>$0.01 USDC</dd>
              <dt className="text-zinc-400">Network</dt>
              <dd>Base (eip155:8453)</dd>
              <dt className="text-zinc-400">Protocol</dt>
              <dd>x402</dd>
              <dt className="text-zinc-400">Facilitator</dt>
              <dd>facilitator.x402.org</dd>
            </dl>
          </section>
        </div>
      </main>
    </div>
  );
}
