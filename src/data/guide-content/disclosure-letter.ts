import type { Guide } from "../guides";

export const disclosureLetter: Guide = {
  slug: "disclosure-letter-m-and-a",
  title: "The Disclosure Letter in M&A",
  h1: "The Disclosure Letter in M&A: What It Is and How It Decides Warranty Claims",
  description:
    "What a disclosure letter is in a share purchase, how general and specific disclosures qualify the warranties, and why disclosure is the first question in any warranty claim.",
  metaTitle: "Disclosure Letter in M&A | Meaning, Contents & Claims",
  metaDescription:
    "What a disclosure letter is in a UK share purchase agreement, its structure, general vs specific disclosure, the 'fairly disclosed' standard and its effect on warranty claims.",
  intro:
    "In a UK share or business sale, the disclosure letter is where the seller tells the buyer about exceptions to the warranties. What it says, and how clearly, often decides whether a later warranty claim can succeed.",
  published: "2026-12-17",
  sections: [
    {
      heading: "What is a disclosure letter?",
      content: [
        "A disclosure letter is a letter from the seller to the buyer, delivered when the share purchase agreement (SPA) is signed, that sets out matters which are exceptions to the warranties. Anything properly disclosed qualifies the warranties, so the buyer generally cannot bring a warranty claim about it.",
        "For the seller, disclosure is the main way to limit warranty liability. For the buyer, it is information: it shows what problems exist before it is committed, so it can renegotiate the price, ask for a specific [indemnity](/guides/warranty-vs-indemnity) or walk away.",
      ],
    },
    {
      heading: "What does a disclosure letter contain?",
      content: [
        "Most disclosure letters follow the same structure:",
        {
          ol: [
            "**Introduction and terms:** how the letter is to be read and the standard of disclosure, usually mirroring the SPA.",
            "**General disclosures:** categories of information treated as disclosed against all warranties, such as the contents of the data room, public registers (for example Companies House) and the audited accounts.",
            "**Specific disclosures:** numbered paragraphs that match the warranty numbers and describe particular exceptions, for example a dispute with a customer, a lease that expires soon or an HMRC enquiry.",
            "**Disclosure bundle:** the documents referred to, often an index of the virtual data room.",
          ],
        },
      ],
    },
    {
      heading: "General vs specific disclosure",
      content: [
        "Sellers want broad general disclosures, because they treat a large amount of information as disclosed against every warranty. Buyers resist them, or limit them to information that is readily identifiable, such as entries on public registers and documents in an indexed data room.",
        "Specific disclosures are tied to particular warranties and describe the matter itself. A buyer is in a much weaker position to argue that a specific, clearly described matter was not disclosed.",
        { h3: "The 'fairly disclosed' standard" },
        "SPAs usually say that a matter is only disclosed if it is 'fairly disclosed', often defined as disclosed with enough detail for a reasonable buyer to identify the nature and scope of the matter. Courts apply the standard in the SPA, so its precise wording matters. A passing reference buried in a large data room may not meet it; a clear description of the problem and its likely effect usually will.",
      ],
    },
    {
      heading: "Disclosure and the buyer's knowledge",
      content: [
        "Disclosure is closely linked to the buyer's own knowledge. SPAs often say that only matters in the disclosure letter qualify the warranties, and that the buyer's other knowledge does not affect its claims. Sellers sometimes ask for the opposite: that anything the buyer or its advisers knew counts as disclosed.",
        "The wording matters in practice. In Infiniteland Ltd v Artisan Contracting Ltd [2005] EWCA Civ 758, a buyer's warranty claim failed in light of information made available to its accountants during due diligence, because of how the SPA dealt with disclosure and knowledge.",
        "If the deal has warranty and indemnity insurance, the policy will also exclude matters disclosed and matters within the actual knowledge of the buyer's deal team. See our [W&I insurance guide](/guides/wi-insurance-warranty-claims).",
      ],
    },
    {
      heading: "Disclosure at completion",
      content: [
        "Where there is a gap between signing and completion and the warranties are repeated at completion, the seller may want to deliver a supplementary disclosure letter covering matters that arose in between. Buyers usually resist this or require that new disclosures give them a right to terminate or a claim, because otherwise the risk of events between signing and completion moves to the buyer.",
      ],
    },
    {
      heading: "Why disclosure is the first question in a warranty claim",
      content: [
        "When a buyer finds a problem after completion, the first questions are which warranty it breaches and whether it was disclosed. If the matter was fairly disclosed, the warranty claim usually fails, however large the loss.",
        "Disclosure can also be partial. A seller may have disclosed that a customer contract was under negotiation, but not that the customer had already given notice. In that case, part of the problem was disclosed and part was not, and the quantification has to separate the two.",
        "This is where forensic accounting evidence helps: identifying exactly what the accounts and disclosure letter showed at signing, what they did not, and what the undisclosed part of the problem did to the value of the shares. Our [accounts warranty dispute](/case-types/accounts-warranty-dispute) and [breach of warranty](/dispute-types/breach-of-warranty) pages explain the expert's role.",
      ],
    },
    {
      heading: "Practical points for buyers and sellers",
      content: [
        {
          ul: [
            "**Sellers:** disclose specifically and in detail. A clear description of a known problem is better protection than a general disclosure of the whole data room.",
            "**Buyers:** review the disclosure letter as carefully as the SPA. Push back on wide general disclosures and ask for specific indemnities for serious disclosed risks.",
            "**Both:** keep a fixed copy of the data room and disclosure bundle as at signing. In a later dispute, what was disclosed has to be proved.",
          ],
        },
      ],
    },
  ],
  faqs: [
    {
      question: "What is a disclosure letter in M&A?",
      answer:
        "A letter from the seller to the buyer, delivered at signing, setting out exceptions to the warranties in the share purchase agreement. Matters fairly disclosed in it generally cannot found a warranty claim.",
    },
    {
      question: "What is the difference between general and specific disclosure?",
      answer:
        "General disclosures treat whole categories of information, such as the data room or public registers, as disclosed against every warranty. Specific disclosures describe particular matters against particular warranties.",
    },
    {
      question: "What does 'fairly disclosed' mean?",
      answer:
        "It is the standard set by the SPA, often requiring that a matter be disclosed with enough detail for a reasonable buyer to identify its nature and scope. The precise wording in the agreement decides what it means in each case.",
    },
    {
      question: "Does disclosure affect indemnities?",
      answer:
        "Usually not. Indemnities are generally given for identified risks and are not qualified by the disclosure letter, though the SPA wording decides.",
    },
    {
      question: "Is a disclosure letter the same as a disclosure request letter in litigation?",
      answer:
        "No. In M&A, the disclosure letter qualifies the warranties in a sale agreement. In litigation, 'disclosure' means the process by which parties provide relevant documents to each other.",
    },
  ],
};
