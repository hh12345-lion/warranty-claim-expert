import type { Guide } from "../guides";

export const lockedBoxGuide: Guide = {
  slug: "locked-box-leakage-guide",
  title: "Locked Box Mechanism",
  h1: "Locked Box Mechanism Explained: Leakage, Permitted Leakage and Disputes",
  description:
    "How the locked box mechanism fixes the price in a share purchase, what counts as leakage and permitted leakage, and how leakage claims are investigated.",
  metaTitle: "Locked Box Mechanism | Leakage & Permitted Leakage",
  metaDescription:
    "What the locked box mechanism is in UK M&A, how it compares with completion accounts, what leakage and permitted leakage mean, and how leakage claims work.",
  intro:
    "A locked box fixes the price of a business at signing, by reference to a balance sheet drawn up before the deal. The buyer's protection is the promise that no value has 'leaked' to the seller since then.",
  published: "2026-12-17",
  sections: [
    {
      heading: "What is a locked box mechanism?",
      content: [
        "In a locked box deal, the price is agreed by reference to a balance sheet at a date before signing: the locked box date. There is no adjustment to the price after completion. Instead, the seller promises that no value has left the business to the seller or its connected parties since the locked box date, except as expressly permitted.",
        "Economic risk and reward pass to the buyer from the locked box date, not from completion: profits made after that date belong to the buyer. To compensate the seller for this, some deals include a daily amount added to the price between the locked box date and completion, often called a 'ticker', calculated on an agreed basis such as expected cash generation.",
        "Because the balance sheet is fixed in advance, the buyer does its due diligence on it before signing. The locked box accounts are usually audited or reviewed accounts, or specially prepared accounts covered by warranties.",
      ],
    },
    {
      heading: "Locked box vs completion accounts",
      content: [
        "The main alternative is [completion accounts](/guides/completion-accounts-guide), which adjust the price after completion to the actual position at completion.",
        {
          table: {
            head: ["", "Locked box", "Completion accounts"],
            rows: [
              ["Price fixed", "At signing", "After completion"],
              ["Economic risk passes", "At the locked box date", "At completion"],
              ["Post-completion process", "None, unless leakage is found", "Preparation, review and agreement of accounts"],
              ["Main buyer protection", "Leakage undertaking and indemnity", "The price adjustment itself"],
              ["Typical dispute", "Whether a payment was leakage", "What the completion balance sheet should show"],
            ],
          },
        },
        "Sellers usually prefer a locked box for its price certainty and simplicity. Buyers accept it where they are comfortable with the quality of the locked box accounts and the period to completion is not too long.",
      ],
    },
    {
      heading: "What is leakage?",
      content: [
        "Leakage is value passing from the target to the seller or its connected parties after the locked box date. The SPA defines it, usually with a long list, which typically includes:",
        {
          ul: [
            "dividends and other distributions to the seller;",
            "payments to the seller or connected parties, such as management or monitoring fees;",
            "bonuses or other payments to the seller's people outside the normal course;",
            "transfers of assets, or waivers of debts owed by the seller;",
            "the target paying deal costs, such as the seller's advisers' fees or transaction bonuses;",
            "tax arising on any of the above.",
          ],
        },
        "The seller's promise is usually an undertaking, backed by an indemnity: the seller repays any leakage pound for pound. It is not usually framed as a warranty, so the buyer does not have to prove a loss in the value of the shares.",
      ],
    },
    {
      heading: "What is permitted leakage?",
      content: [
        "Permitted leakage is value that may pass to the seller without breaching the undertaking, because it was agreed and reflected in the price. Common examples are salaries and pension contributions to seller-connected employees at agreed normal levels, payments under existing arm's length contracts, and specific items listed and quantified in the SPA.",
        "Permitted leakage should be listed specifically, with amounts or caps where possible. Vague categories, such as anything in the ordinary course of business, are a common source of later disputes.",
      ],
    },
    {
      heading: "How leakage claims work",
      content: [
        "Leakage claims usually have a short time limit, commonly a matter of months after completion, so buyers should review the locked box period promptly. The claim is normally against the seller who received the leakage, for the amount received.",
        "Investigating leakage means tracing money and value. A forensic accountant typically reviews:",
        {
          ul: [
            "bank statements and payment runs for the locked box period;",
            "the ledgers for payments to the seller, its group and connected parties;",
            "board minutes and resolutions, for distributions and approvals;",
            "payroll, for bonuses and pay outside normal levels;",
            "intercompany balances, recharges and any assets transferred or debts waived.",
          ],
        },
        "Each item is tested against the SPA's definitions of leakage and permitted leakage, and the recoverable total quantified. See [locked box disputes](/dispute-types/locked-box-disputes) and [locked box leakage analysis](/services/locked-box-leakage-analysis).",
      ],
    },
    {
      heading: "Common locked box disputes",
      content: [
        {
          ul: [
            "**Ordinary course:** whether a payment was a normal business transaction or disguised leakage.",
            "**Connected parties:** whether the recipient was connected to the seller under the SPA definition.",
            "**Arm's length terms:** whether a payment under a contract with a connected party exceeded market terms, and by how much.",
            "**Locked box accounts:** whether the accounts themselves were misstated. This is usually a warranty claim rather than a leakage claim, with a different measure of loss; see [warranty vs indemnity](/guides/warranty-vs-indemnity).",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      question: "What is a locked box mechanism in M&A?",
      answer:
        "A way of setting the price by reference to a balance sheet at a date before signing. The price is fixed, there is no adjustment after completion, and the seller promises no value has leaked to it since the locked box date.",
    },
    {
      question: "What is locked box leakage?",
      answer:
        "Value passing from the target to the seller or its connected parties after the locked box date that is not permitted by the SPA, such as dividends, fees, unusual bonuses or asset transfers.",
    },
    {
      question: "What is permitted leakage?",
      answer:
        "Payments to the seller or connected parties that the SPA expressly allows, usually because they were taken into account in the price, such as agreed salaries or specific listed items.",
    },
    {
      question: "How is leakage recovered?",
      answer:
        "Usually pound for pound from the seller under an indemnity in the SPA, provided the claim is notified within the time limit, which is often short.",
    },
    {
      question: "What is a locked box ticker?",
      answer:
        "An optional daily amount added to the price between the locked box date and completion, to compensate the seller for profits the business generates for the buyer during that period.",
    },
  ],
};
