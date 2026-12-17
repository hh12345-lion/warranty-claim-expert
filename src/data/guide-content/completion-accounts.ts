import type { Guide } from "../guides";

export const completionAccountsGuide: Guide = {
  slug: "completion-accounts-guide",
  title: "Completion Accounts Explained",
  h1: "Completion Accounts Explained: How the Mechanism Works, with a Worked Example",
  description:
    "How the completion accounts mechanism adjusts the price in a share purchase, a worked example, the agreed accounting basis and how disputes are resolved.",
  metaTitle: "Completion Accounts Explained | Mechanism & Worked Example",
  metaDescription:
    "What completion accounts are in UK M&A, how the price adjustment works (net debt and working capital), a worked example, accounting policies and expert determination.",
  intro:
    "Completion accounts are one of the two main ways to set the final price in a UK share purchase. This guide explains how the mechanism works, walks through an example and covers where disputes usually arise.",
  published: "2026-12-17",
  sections: [
    {
      heading: "What are completion accounts?",
      content: [
        "Completion accounts are a set of accounts, usually a balance sheet, drawn up as at the completion date of a sale. The purchase price is adjusted after completion to reflect what they show, so the buyer pays for the business as it actually was when it took control.",
        "The adjustment usually covers some or all of cash, debt (together, net debt) and working capital, and sometimes net assets. The share purchase agreement (SPA) sets out what is measured, how, and the target or estimate it is compared with.",
        "The alternative is a [locked box mechanism](/guides/locked-box-leakage-guide), where the price is fixed by reference to an earlier balance sheet and there is no adjustment afterwards.",
      ],
    },
    {
      heading: "How the completion accounts mechanism works",
      content: [
        "A typical completion accounts process runs as follows:",
        {
          ol: [
            "**At completion:** the buyer pays an estimated price, based on the seller's estimates of net debt and working capital. Part may be held back in escrow or retention to cover a downward adjustment.",
            "**Draft completion accounts:** one party, usually the buyer because it now controls the books, prepares draft completion accounts within a set period after completion.",
            "**Review:** the other party reviews the draft, usually with access to the books and working papers, within a set period.",
            "**Disagreement notice:** if it disagrees, it serves a notice identifying the disputed items, with reasons and figures.",
            "**Negotiation:** the parties try to agree the disputed items.",
            "**Expert determination:** anything still disputed is referred to an independent accountant, whose decision is usually final and binding.",
            "**Payment:** the price is adjusted up or down, pound for pound, and the balance paid.",
          ],
        },
      ],
    },
    {
      heading: "A worked example",
      content: [
        "A buyer agrees to buy a company for an enterprise value of £20 million on a cash-free, debt-free basis, with a normal level of working capital (the target, or 'peg') of £2.5 million.",
        {
          table: {
            head: ["", "Estimate at completion", "Completion accounts", "Difference"],
            rows: [
              ["Enterprise value", "£20.0m", "£20.0m", "—"],
              ["Less: net debt", "(£3.0m)", "(£3.4m)", "(£0.4m)"],
              ["Working capital adjustment (actual vs £2.5m target)", "£0.0m", "(£0.3m)", "(£0.3m)"],
              ["Equity price", "£17.0m", "£16.3m", "(£0.7m)"],
            ],
          },
        },
        "At completion the buyer paid £17.0 million based on the estimates. The completion accounts show net debt £400,000 higher than estimated and working capital £300,000 below the target, so the final price is £16.3 million and the seller repays £700,000, typically from the escrow first.",
        "The figures are illustrative. In practice, each line is defined in the SPA, and disputes are about what goes into each one.",
      ],
    },
    {
      heading: "The agreed accounting basis",
      content: [
        "The SPA sets out how completion accounts must be prepared. This is usually a hierarchy of rules applied in order:",
        {
          ol: [
            "**Specific policies** written into the SPA, for example how a particular provision must be calculated.",
            "**Consistency** with the accounting policies, practices and estimation techniques used in the last audited accounts (the reference accounts).",
            "**The relevant accounting framework**, such as FRS 102 or IFRS, for anything not covered above.",
          ],
        },
        "The order matters. A treatment can comply with accounting standards and still be wrong for completion accounts purposes if it departs from the specific policies or from how the reference accounts were prepared. Many disputes turn on which level of the hierarchy governs an item.",
      ],
    },
    {
      heading: "Where completion accounts disputes arise",
      content: [
        "The items most often disputed are:",
        {
          ul: [
            "**Working capital definitions:** which balances count, and whether seasonal or one-off movements should be normalised.",
            "**Provisions and accruals:** bad debt, stock obsolescence, warranty and bonus provisions, and whether they were estimated consistently.",
            "**Revenue and cut-off:** income recorded in the wrong period, and deferred income.",
            "**Debt-like items:** whether items such as deferred consideration, unpaid tax, lease liabilities under IFRS 16 or overdue creditors count as debt.",
            "**Cash:** whether trapped or restricted cash counts as cash.",
            "**Post-completion information:** how far events after completion can be used to estimate balances at the completion date.",
          ],
        },
      ],
    },
    {
      heading: "How disputes are resolved: expert determination",
      content: [
        "Most SPAs refer unresolved completion accounts items to an independent accountant acting as an expert, not as an arbitrator. The SPA usually names the firm or an appointing body, sets the procedure and makes the expert's decision final and binding except in cases of fraud or manifest error.",
        "Each party makes written submissions on the disputed items, usually with support from forensic accountants who analyse the accounting, the SPA wording and the evidence. Because the scope for challenging a determination is narrow, the quality of the submissions matters. See [completion accounts disputes](/dispute-types/completion-accounts) and [SPA expert determination](/services/spa-expert-determination).",
      ],
    },
    {
      heading: "Completion accounts vs locked box",
      content: [
        {
          table: {
            head: ["", "Completion accounts", "Locked box"],
            rows: [
              ["Price set by", "Balance sheet at completion, after the event", "Balance sheet at an earlier 'locked box' date"],
              ["Price adjustment after completion", "Yes, up or down", "No, but leakage can be recovered"],
              ["Economic risk passes", "At completion", "At the locked box date"],
              ["Typical dispute", "What the completion balance sheet should show", "Whether value has leaked to the seller"],
              ["Certainty of price at signing", "Lower", "Higher"],
            ],
          },
        },
      ],
    },
  ],
  faqs: [
    {
      question: "What are completion accounts?",
      answer:
        "Accounts drawn up as at the completion date of a sale, used to adjust the purchase price for the actual cash, debt and working capital the buyer received.",
    },
    {
      question: "Who prepares completion accounts?",
      answer:
        "Whoever the SPA says. Usually the buyer, because it controls the company and its records after completion, with the seller given time and access to review them.",
    },
    {
      question: "What is the difference between completion accounts and a locked box?",
      answer:
        "Completion accounts adjust the price after completion to the actual position at completion. A locked box fixes the price at signing by reference to an earlier balance sheet, with protection against leakage instead of a price adjustment.",
    },
    {
      question: "What happens if the parties disagree on the completion accounts?",
      answer:
        "The SPA usually provides for negotiation and then expert determination by an independent accountant, whose decision is final and binding except for fraud or manifest error.",
    },
    {
      question: "What is a working capital peg?",
      answer:
        "The normal level of working capital agreed in the SPA. If working capital at completion is above the peg, the price usually goes up; if below, it goes down, pound for pound.",
    },
  ],
};
