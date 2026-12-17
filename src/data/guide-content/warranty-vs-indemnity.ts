import type { Guide } from "../guides";

export const warrantyVsIndemnity: Guide = {
  slug: "warranty-vs-indemnity",
  title: "Warranty vs Indemnity",
  h1: "Warranty vs Indemnity in an SPA: The Difference and Why It Matters in a Claim",
  description:
    "How warranties and indemnities differ in a share purchase agreement, how loss is measured under each, and what that means when a claim is made.",
  metaTitle: "Warranty vs Indemnity in an SPA | Differences & Claims",
  metaDescription:
    "Warranty vs indemnity in UK M&A: what each is, how damages differ (diminution in value vs pound-for-pound), disclosure, limitations and how claims are made.",
  intro:
    "Warranties and indemnities both protect a buyer in a share or business purchase, but they work very differently when something goes wrong. The difference decides what the buyer has to prove and how much it can recover.",
  published: "2026-12-17",
  sections: [
    {
      heading: "The short answer",
      content: [
        "A **warranty** is a contractual statement of fact about the target business, such as that its accounts give a true and fair view. If it turns out to be untrue, the buyer can claim damages for breach of contract, but it must prove the breach and the loss it caused.",
        "An **indemnity** is a promise by the seller to reimburse a specific kind of loss if it arises, usually pound for pound. It is normally used for risks the buyer already knows about, such as a pending dispute or a tax exposure.",
        "In short: a warranty allocates the risk of the unknown and compensates for the effect on value; an indemnity allocates the cost of a known risk directly to the seller.",
      ],
    },
    {
      heading: "Warranty vs indemnity at a glance",
      content: [
        {
          table: {
            head: ["", "Warranty", "Indemnity"],
            rows: [
              ["What it is", "A statement of fact about the target at signing (and sometimes completion)", "A promise to reimburse a specified loss if it arises"],
              ["Typical use", "General protection against unknown problems", "Known or identified risks, such as litigation, tax or environmental issues"],
              ["What the buyer must prove", "That the statement was untrue, and the loss caused", "That the specified event happened and the amount paid or lost"],
              ["Measure of recovery", "Damages for breach of contract, usually the reduction in the value of the shares", "Usually the amount of the loss itself, pound for pound"],
              ["Qualified by disclosure?", "Yes, matters fairly disclosed in the disclosure letter usually cannot found a claim", "Usually not; indemnities are often given precisely because the matter is known"],
              ["Duty to mitigate", "The buyer must take reasonable steps to limit its loss", "May not apply in the same way, so SPAs often add an express obligation"],
            ],
          },
        },
      ],
    },
    {
      heading: "What is a warranty in an SPA?",
      content: [
        "Warranties are statements by the seller about the business, set out in a schedule to the share purchase agreement (SPA). They typically cover the accounts, management accounts, assets, contracts, employees, litigation, compliance, IT and tax.",
        "Warranties do two jobs. Before signing, they make the seller disclose problems, because anything it does not disclose against a warranty may lead to a claim. After completion, they give the buyer a remedy if a statement proves untrue.",
        { h3: "Reps and warranties" },
        "In US-style agreements you will see 'representations and warranties'. In English law, a representation that induces a contract can give rise to a claim in misrepresentation, with different remedies, including rescission in some cases. Most UK SPAs therefore state that the seller gives warranties only, not representations, and include an entire agreement clause.",
      ],
    },
    {
      heading: "What is an indemnity?",
      content: [
        "An indemnity is a promise by the seller to make good a particular loss if it occurs. Common examples include a pending or threatened claim, a known regulatory investigation, a specific tax exposure and environmental clean-up costs.",
        "Pre-completion tax liabilities are usually dealt with by a tax covenant (sometimes a separate tax deed), which works in a similar way to an indemnity: the seller pays the tax that relates to the period before completion, pound for pound.",
        "Because indemnities are agreed for identified risks, they are usually not qualified by the disclosure letter. Their scope depends entirely on the wording, so the triggering event and the losses covered should be drafted precisely.",
      ],
    },
    {
      heading: "How loss is measured: diminution in value vs pound for pound",
      content: [
        "This is the most important practical difference, and the one where forensic accounting evidence matters most.",
        "For a **breach of warranty**, damages aim to put the buyer in the position it would have been in had the warranty been true. In a share purchase, that is usually measured as the difference between the value of the shares as warranted and their actual value at the date of the breach. It is not automatically the price paid, and it is not automatically the amount of the problem found.",
        "For an **indemnity**, the buyer usually recovers the loss itself: if the indemnified claim costs £250,000 to settle, the seller pays £250,000, subject to any limits in the SPA.",
        { h3: "An illustration" },
        "A buyer pays for a company on a multiple of its earnings. The accounts warranty turns out to be untrue: earnings were overstated by £200,000 a year because of an accounting error. Under a warranty claim, the question is how much less the shares were worth than they would have been had the accounts been correct. If buyers in that market would have valued the business on a multiple of its maintainable earnings, the loss in value could be several times the £200,000. Under an indemnity covering a specific £200,000 liability, the recovery would simply be £200,000.",
        "The figures are illustrative. Whether a multiple applies, and which one, is a matter for evidence: courts look at what the shares were actually worth, and the price paid and the buyer's valuation model are evidence of that, not a formula. Our guide to [breach of warranty loss quantification](/services/breach-of-warranty-loss-quantification) explains how experts approach it.",
      ],
    },
    {
      heading: "Disclosure and the buyer's knowledge",
      content: [
        "Warranties are qualified by the [disclosure letter](/guides/disclosure-letter-m-and-a). If the seller fairly discloses a matter against the warranties, the buyer usually cannot later claim for it. The SPA normally sets the standard of disclosure, often requiring enough detail for a buyer to identify the nature and scope of the matter.",
        "SPAs also deal with what happens if the buyer knew about a problem before signing. Many say the buyer's knowledge does not affect its claims, but the wording matters: in Infiniteland Ltd v Artisan Contracting Ltd [2005] EWCA Civ 758, the buyer's claim failed in light of information made available to its accountants during due diligence, because of how the SPA dealt with disclosure and knowledge.",
        "This is one reason buyers ask for indemnities for known problems: an indemnity is not normally defeated by disclosure.",
      ],
    },
    {
      heading: "Limitations on claims",
      content: [
        "SPAs almost always limit the seller's liability. The usual limitations include:",
        {
          ul: [
            "**De minimis:** individual claims below a set amount are ignored.",
            "**Basket or threshold:** claims can only be brought once their total exceeds a set amount, either for the excess or from the first pound.",
            "**Cap:** a maximum total liability, often lower for general warranties than for title or tax.",
            "**Time limits:** claims must be notified within a set period after completion, commonly longer for tax than for general warranties.",
          ],
        },
        "Indemnities may sit inside or outside these limits; it depends on the drafting. Notice requirements are applied strictly: in Dodika Ltd v United Luck Group Holdings Ltd [2021] EWCA Civ 638, the Court of Appeal considered whether a claim notice gave the detail the SPA required. Buyers should notify early and follow the clause exactly.",
      ],
    },
    {
      heading: "Warranties, indemnities and W&I insurance",
      content: [
        "Where the buyer has warranty and indemnity insurance, it usually claims against the insurer rather than the seller for breaches of warranty and under the tax indemnity. Policies generally do not cover matters the buyer knew about, so specific indemnities for known risks normally remain with the seller. Our [W&I insurance guide](/guides/wi-insurance-warranty-claims) explains how these policies work.",
      ],
    },
    {
      heading: "What this means when you bring or defend a claim",
      content: [
        "Before quantifying anything, check which promise applies: a warranty, an indemnity, or both. The same facts can support both, with very different recoveries. Then check disclosure, the limitations and the notice clause.",
        "For a warranty claim, the forensic accounting questions are usually whether the warranted statement was untrue in accounting terms, and what the shares would have been worth had it been true. For an indemnity claim, they are usually whether the indemnified loss has been incurred, and how much it is. See [how warranty claims work](/how-warranty-claims-work) and our [breach of warranty](/dispute-types/breach-of-warranty) page for the expert's role.",
      ],
    },
  ],
  faqs: [
    {
      question: "What is the difference between a warranty and an indemnity?",
      answer:
        "A warranty is a statement of fact about the business; if untrue, the buyer can claim damages, usually for the reduction in the value of the shares. An indemnity is a promise to reimburse a specific loss, usually pound for pound, and is normally used for known risks.",
    },
    {
      question: "Is an indemnity better than a warranty for the buyer?",
      answer:
        "Usually, for a specific known risk: the buyer does not have to prove a reduction in value, and disclosure does not normally defeat it. But warranties cover a much wider range of unknown problems, so buyers rely on both.",
    },
    {
      question: "Can you claim under a warranty for something that was disclosed?",
      answer:
        "Usually not. Matters fairly disclosed in the disclosure letter qualify the warranties. The SPA sets the standard of disclosure, so the wording of both documents matters.",
    },
    {
      question: "How are damages for breach of warranty calculated?",
      answer:
        "In a share purchase, usually as the difference between the value of the shares as warranted and their actual value, assessed with expert valuation and accounting evidence, subject to the limitations in the SPA.",
    },
    {
      question: "What does 'reps and warranties vs indemnity' mean?",
      answer:
        "'Reps and warranties' is the US term for the seller's statements about the business. Under English law, UK SPAs usually give warranties only, not representations, to avoid misrepresentation claims. The contrast with an indemnity is the same: statements of fact versus a promise to pay a specific loss.",
    },
    {
      question: "Do the SPA limitations apply to indemnities?",
      answer:
        "Only if the SPA says so. Some indemnities are subject to the same cap and time limits as warranties; others have their own limits or none. Check the limitation schedule carefully.",
    },
  ],
};
