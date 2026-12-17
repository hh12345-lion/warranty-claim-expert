import { photos, type Photo } from "./photos";

/** Which photograph leads each page, keyed by route path. */
const BY_PATH: Record<string, Photo> = {
  "/services": photos.accountantsHall,
  "/dispute-types": photos.royalCourts,
  "/case-types": photos.bankJunction,
  "/guides": photos.leadenhall,
  "/blog": photos.calculators,
  "/contact": photos.royalExchange,
  "/experts": photos.accountantsHall,
  "/faq": photos.leadenhall,
  "/fees": photos.addingMachine,
  "/glossary": photos.stockExchangeFloor,
  "/how-to-instruct": photos.royalCourts,
  "/how-warranty-claims-work": photos.paternoster,
  "/qualifications": photos.accountantsHall,
  "/what-is-a-warranty-claim-expert": photos.ladyJustice,
  "/wi-insurance": photos.lloydsAtrium,
  "/thank-you": photos.royalExchange,
  "/not-found": photos.canaryWharf,

  "/dispute-types/breach-of-warranty": photos.ladyJustice,
  "/dispute-types/completion-accounts": photos.addingMachine,
  "/dispute-types/earn-out-disputes": photos.creweWorks,
  "/dispute-types/locked-box-disputes": photos.vaultDoor,

  "/services/breach-of-warranty-loss-quantification": photos.royalCourts,
  "/services/completion-accounts-review": photos.calculators,
  "/services/earn-out-dispute-analysis": photos.assemblyLine,
  "/services/locked-box-leakage-analysis": photos.vaultDoor,
  "/services/wi-insurance-claim-support": photos.lloydsBuilding,
  "/services/accounting-standards-opinion": photos.accountantsHall,
  "/services/business-valuation": photos.stockExchangeFloor,
  "/services/spa-expert-determination": photos.royalExchange,

  "/case-types/financial-warranty-breach": photos.bankJunction,
  "/case-types/accounts-warranty-dispute": photos.addingMachine,
  "/case-types/tax-warranty-claim": photos.royalExchange,
  "/case-types/completion-accounts-expert": photos.calculators,
  "/case-types/earn-out-accounting-dispute": photos.printingWorks,
  "/case-types/locked-box-leakage": photos.vaultDoor,
  "/case-types/wi-insurance-claim": photos.lloydsAtrium,
  "/case-types/business-sale-fraud": photos.stockExchangeFloor,

  "/guides/warranty-vs-indemnity": photos.ladyJustice,
  "/guides/disclosure-letter-m-and-a": photos.royalExchange,
  "/guides/inspired-education-crombie-2025": photos.royalCourts,
  "/guides/completion-accounts-guide": photos.addingMachine,
  "/guides/earn-out-dispute-guide": photos.assemblyLine,
  "/guides/locked-box-leakage-guide": photos.vaultDoor,
  "/guides/wi-insurance-warranty-claims": photos.lloydsBuilding,
  "/guides/instructing-warranty-expert": photos.paternoster,
};

export const fallbackPhoto: Photo = photos.canaryWharf;

export function photoFor(path: string): Photo {
  return BY_PATH[path] ?? fallbackPhoto;
}

/** The photograph for a path when one is assigned, without a fallback. */
export function assignedPhoto(path: string): Photo | undefined {
  return BY_PATH[path];
}
