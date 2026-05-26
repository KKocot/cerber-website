import { useState } from "react";

const FAQ_ITEMS = [
  {
    question: "Is this a cryptocurrency project?",
    answer:
      "No. Cerber uses a public blockchain as infrastructure — the same way a website uses the DNS system. Customers and vendors do not need to hold, trade, or speculate on any token. Cerber abstracts away all on-chain mechanics behind the SDK; issuance costs are billed in fiat on a standard SaaS contract.",
  },
  {
    question: "Does the end user need a crypto wallet?",
    answer:
      "No. The client SDK provisions a key pair automatically on first launch and stores it in the OS keychain (macOS Keychain, Windows DPAPI, Linux Secret Service, Android Keystore, iOS Keychain). Users experience it as a normal activation flow — email or activation code.",
  },
  {
    question: "What happens when the internet is down?",
    answer:
      "The SDK caches the decrypted entitlement and honours a configurable offline grace window (default 7 days, tunable up to 90). Critical use cases (aircraft maintenance, broadcast TV, field survey) typically use 30–90 day grace.",
  },
  {
    question: "Do I need to run a blockchain node?",
    answer:
      "No. Cerber handles all infrastructure. Our default deployment is on a high-throughput public chain with sub-second block times and micro-cent fees. Vendors can also deploy on a permissioned chain of their choice for regulated or air-gapped environments.",
  },
  {
    question: "How does payment work?",
    answer:
      "Card, ACH, wire, stablecoin. Cerber works with Stripe, Adyen, Braintree, Chargebee, and Paddle. The customer pays via the processor → Cerber’s payment oracle verifies the signed webhook → the licence mints on-chain atomically. Under 60 seconds end-to-end.",
  },
  {
    question: "Is Cerber PCI compliant?",
    answer:
      "Cerber never touches card data. Card details flow from the customer’s browser directly to the processor’s hosted fields. The vendor inherits the minimal SAQ-A scope a standard Stripe integration already grants.",
  },
  {
    question: "Can I revoke a license?",
    answer:
      "Yes. Revocations are new, append-only events pointing to a prior license. The SDK reads both the issuance and the latest revocation state, so revocation is instant (one block time, usually seconds). The full audit trail is cryptographically provable and cannot be quietly rewritten.",
  },
  {
    question: "How do I migrate from FlexLM?",
    answer:
      "Cerber ships a migration shim that exposes a FlexLM-compatible local socket. Existing applications continue to call checkout_license(\"pro\") unchanged; the shim translates to Cerber SDK calls. Typical migration is a few days of parallel running followed by removing the shim.",
  },
  {
    question: "What about vendor lock-in?",
    answer:
      "All license data is recoverable by you — your signing key, the history of every license you issued, and the public chain record. Cerber does not hold your keys. Portability is by design.",
  },
  {
    question: "What’s the uptime guarantee?",
    answer:
      "Public chains have uptime records orders of magnitude better than any single vendor’s license server. The SDK’s offline grace window means transient chain issues are invisible to your users. Cerber also supports a multi-chain mirror mode for belt-and-braces uptime.",
  },
] as const;

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function handleToggle(index: number) {
    setOpenIndex((prev) => (prev === index ? null : index));
  }

  return (
    <div className="join join-vertical w-full">
      {FAQ_ITEMS.map((item, index) => (
        <div
          key={item.question}
          className={`collapse collapse-arrow join-item border border-base-300 bg-base-100 min-w-0 ${
            openIndex === index ? "collapse-open" : "collapse-close"
          }`}
        >
          <button
            type="button"
            className="collapse-title font-medium text-base-content text-left min-w-0 px-4 sm:px-6"
            onClick={() => handleToggle(index)}
            aria-expanded={openIndex === index}
            aria-controls={`faq-content-${index}`}
          >
            {item.question}
          </button>
          <div
            id={`faq-content-${index}`}
            role="region"
            className="collapse-content px-4 sm:px-6"
          >
            <p className="text-base-content/80 overflow-wrap-anywhere">
              {item.answer}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
