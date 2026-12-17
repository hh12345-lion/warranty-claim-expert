import type { Guide } from "../guides";

export const wiInsuranceGuide: Guide = {
  slug: "wi-insurance-warranty-claims",
  title: "W&I Insurance Explained",
  h1: "W&I Insurance Explained: How Warranty and Indemnity Insurance Works and How Claims Are Made",
  description:
    "What warranty and indemnity (W&I) insurance is, buy-side and sell-side policies, what is covered and excluded, and how a W&I claim works.",
  metaTitle: "W&I Insurance Explained | How It Works & How to Claim",
  metaDescription:
    "Warranty and indemnity (W&I) insurance explained: buy-side vs sell-side, cover and common exclusions, retention, subrogation, and how W&I claims are made and quantified.",
  intro:
    "Warranty and indemnity (W&I) insurance moves the risk of a breach of warranty from the seller to an insurer. It is now widely used in UK M&A, and it changes who a buyer claims against when something goes wrong.",
  published: "2026-12-17",
  sections: [
    {
      heading: "What is W&I insurance?",
      content: [
        "W&I insurance is an insurance policy that covers loss from breaches of the warranties, and usually the tax covenant or tax indemnity, in a share or business purchase agreement. Instead of claiming against the seller, the insured claims against the insurer.",
        "It lets sellers make a 'clean exit' with little or no continuing liability, which matters to private equity sellers who need to return funds to investors, and to management sellers who will work for the buyer. It lets buyers rely on a creditworthy insurer instead of chasing a seller after completion.",
      ],
    },
    {
      heading: "Buy-side vs sell-side W&I",
      content: [
        "A **buy-side** policy is taken out by the buyer, which claims directly against the insurer. This is the most common form in the UK. The seller's liability under the SPA is often reduced to a nominal amount, so the buyer's recovery comes from the policy.",
        "A **sell-side** policy is taken out by the seller to protect itself against warranty claims brought by the buyer. The buyer still claims against the seller, and the seller then recovers from its insurer.",
      ],
    },
    {
      heading: "What W&I insurance covers, and what it excludes",
      content: [
        "W&I policies are designed to cover **unknown** breaches: problems nobody knew about at signing. They usually cover the general warranties, the title and capacity warranties, and the tax covenant, up to the policy limit.",
        "Common exclusions include:",
        {
          ul: [
            "matters disclosed in the disclosure letter, or within the actual knowledge of the buyer's deal team;",
            "forward-looking warranties and forecasts;",
            "price adjustments, such as completion accounts adjustments or leakage;",
            "fines and penalties that cannot lawfully be insured;",
            "specific risks the insurer excludes for the deal, often areas where due diligence was limited or a known issue exists.",
          ],
        },
        "Because known matters are excluded, buyers who need protection for a specific known risk usually negotiate a separate [indemnity](/guides/warranty-vs-indemnity) from the seller or a separate contingent risk policy.",
      ],
    },
    {
      heading: "Key terms of a W&I policy",
      content: [
        {
          ul: [
            "**Limit of liability:** the maximum the insurer will pay, chosen by the buyer and usually a proportion of the deal value.",
            "**Retention:** the excess the insured bears before the policy responds, which may be shared with the seller.",
            "**Policy period:** the time within which claims must be notified, commonly longer for tax than for general warranties.",
            "**De minimis:** claims below a set amount are excluded.",
            "**Subrogation:** the insurer's right to pursue the seller after paying a claim. Buy-side policies usually waive this except where the seller has committed fraud.",
          ],
        },
        "The policy is underwritten on the basis of the buyer's due diligence reports, which the insurer reviews before agreeing cover and exclusions.",
      ],
    },
    {
      heading: "How a W&I claim works",
      content: [
        "A claim under a W&I policy follows the policy's terms, which sit alongside the SPA:",
        {
          ol: [
            "**Notify promptly:** give notice to the insurer as the policy requires, within the policy period. Late or incomplete notice can prejudice the claim.",
            "**Establish the breach:** show that a warranty was untrue, by reference to the SPA wording, the disclosure letter and the evidence.",
            "**Quantify the loss:** usually the reduction in the value of the shares caused by the breach, subject to the retention and limit.",
            "**Respond to the insurer's review:** insurers often appoint lawyers and forensic accountants to test the breach and the quantum.",
            "**Resolve disputes:** if agreement cannot be reached, disputes go to the forum set by the policy, often arbitration or the courts.",
          ],
        },
        "The measure of loss under a W&I claim is usually the same as for a warranty claim against the seller, so the same valuation and accounting questions arise. See [breach of warranty](/dispute-types/breach-of-warranty) and [W&I claim support](/services/wi-insurance-claim-support).",
      ],
    },
    {
      heading: "How W&I has changed warranty disputes",
      content: [
        "W&I has not removed warranty disputes; it has changed who takes part. The buyer's opponent is now usually an insurer with its own claims team and advisers, rather than a seller with a commercial relationship to protect.",
        "Insurers scrutinise both the breach and the loss in detail. Claims that rely on a simple multiple of an earnings shortfall, without evidence of how the shares were actually valued, are often challenged. Independent, well-reasoned expert evidence on quantum is therefore central to most significant W&I claims. Our [W&I insurance page](/wi-insurance) explains how we support insureds and insurers.",
      ],
    },
  ],
  faqs: [
    {
      question: "What is W&I insurance?",
      answer:
        "Warranty and indemnity insurance covers loss from breaches of the warranties, and usually the tax covenant, in a share or business purchase, so the buyer can claim against an insurer instead of the seller.",
    },
    {
      question: "What is the difference between buy-side and sell-side W&I?",
      answer:
        "A buy-side policy is taken out by the buyer, which claims directly against the insurer. A sell-side policy protects the seller against claims the buyer brings against it.",
    },
    {
      question: "What does W&I insurance not cover?",
      answer:
        "Typically matters disclosed or known to the buyer, forward-looking statements, price adjustments, uninsurable fines and any deal-specific exclusions agreed with the insurer.",
    },
    {
      question: "What is the retention in a W&I policy?",
      answer:
        "The excess the insured must bear before the policy pays, sometimes shared with the seller.",
    },
    {
      question: "Can a W&I insurer sue the seller?",
      answer:
        "Usually only if the seller committed fraud. Buy-side policies generally waive the insurer's right of subrogation against the seller in other cases.",
    },
    {
      question: "How are W&I claims quantified?",
      answer:
        "Usually on the same basis as a breach of warranty claim: the reduction in the value of the shares caused by the breach, supported by forensic accounting and valuation evidence, subject to the retention and policy limit.",
    },
  ],
};
