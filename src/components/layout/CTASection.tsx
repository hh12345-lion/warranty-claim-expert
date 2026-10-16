import Image from "next/image";
import Link from "next/link";
import { photos } from "@/lib/photos";

type CTASectionProps = {
  title?: string;
  description?: string;
};

export function CTASection({
  title = "Instruct a warranty claim expert witness",
  description = "Connect with qualified forensic accountants specialising in UK M&A disputes. Tell us about the transaction, the claim and the questions the expert must answer.",
}: CTASectionProps) {
  return (
    <section className="bg-surface py-14 md:py-16">
      <div className="page-wrap">
        <div className="relative grid overflow-hidden rounded-t-[3rem] bg-primary lg:grid-cols-12">
          <div className="relative p-8 sm:p-12 lg:col-span-7">
            <span aria-hidden="true" className="lock-tab mb-6 block h-8 w-8" />
            <h2 className="font-heading text-2xl font-semibold text-white sm:text-3xl">{title}</h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-cream/85">{description}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="font-ui inline-flex min-h-[46px] items-center justify-center rounded-t-full rounded-b-md bg-accent px-7 text-sm font-semibold text-white transition hover:bg-accent-hover"
              >
                Submit enquiry
              </Link>
              <Link
                href="/how-to-instruct"
                className="font-ui inline-flex min-h-[46px] items-center justify-center rounded-md border border-cream/40 px-7 text-sm font-medium text-cream transition hover:bg-white/10"
              >
                How to instruct
              </Link>
            </div>
          </div>
          <div className="relative hidden min-h-[18rem] lg:col-span-5 lg:block">
            <Image src={photos.royalExchange.src} alt="" fill sizes="40vw" className="object-cover" />
            <span aria-hidden="true" className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-primary to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
