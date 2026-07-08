import { ArrowDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ComparisonTable } from "@/components/ComparisonTable";
import { EmailSignup } from "@/components/email-signup";
import { PricingCards } from "@/components/PricingCards";
import { MaterialTicker, Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { featuredProduct, productFeatures } from "@/lib/products";

export default function HomePage() {
  return (
    <>
      <section className="page-container relative grid min-h-[calc(100svh-104px)] gap-8 pb-10 pt-5 sm:pt-8 lg:grid-cols-[0.82fr_1fr] lg:items-stretch lg:gap-12">
        <div className="order-2 flex flex-col justify-center pb-5 lg:order-1 lg:pb-20">
          <Reveal>
            <div className="mb-10 flex items-center gap-5">
              <p className="eyebrow">Signature Fit / Core Tee</p>
              <span className="h-px w-12 bg-[#b8b2aa]" />
              <p className="eyebrow">London</p>
            </div>
            <h1 className="display-heading">The T-Shirt<br />You&apos;ll Wear Most.</h1>
            <p className="mt-9 max-w-sm text-base leading-8 text-muted">
              Premium plain T-shirts designed for everyday life. Refined fit, substantial cotton, no visible logo.
            </p>
            <div className="mt-11 flex flex-wrap items-center gap-8">
              <Button asChild><Link href="/product/core-tee">Shop Core Tee</Link></Button>
              <Link href="#compare" className="fine-link">Compare Tees</Link>
            </div>
          </Reveal>
        </div>
        <Reveal image className="media-frame relative order-1 min-h-[62svh] overflow-hidden bg-mist lg:order-2 lg:min-h-0">
          <Image src={featuredProduct.images[0].src} alt={featuredProduct.images[0].alt} fill priority sizes="(max-width: 1024px) 100vw, 54vw" className="object-cover" />
          <div className="absolute inset-x-0 bottom-0 flex justify-between bg-gradient-to-t from-black/25 to-transparent px-6 pb-6 pt-20 text-[10px] uppercase tracking-[0.24em] text-white">
            <span>Core / White / 186 GSM</span><span>Signature Fit</span>
          </div>
        </Reveal>
        <div className="absolute bottom-10 left-12 hidden items-center gap-4 text-[10px] uppercase tracking-[0.24em] text-muted lg:flex">
          <ArrowDown className="scroll-mark size-4" />Scroll to explore
        </div>
      </section>

      <MaterialTicker />

      <section className="page-container py-20 sm:py-28">
        <Reveal className="mb-12 grid gap-5 lg:grid-cols-[0.8fr_1fr]">
          <p className="eyebrow">The Collection</p>
          <div>
            <h2 className="font-serif text-4xl leading-[1.12] tracking-[-0.04em] sm:text-5xl">Start with Core.</h2>
            <p className="mt-6 max-w-lg text-sm leading-7 text-muted">
              The Core Tee is the flagship: organic cotton, a balanced midweight feel, and the cleanest everyday fit.
            </p>
          </div>
        </Reveal>
        <PricingCards />
      </section>

      <section className="border-y border-mist py-20 sm:py-28">
        <div className="page-container">
          <Reveal className="mb-12 grid gap-5 border-b border-mist pb-12 lg:grid-cols-[0.8fr_1fr]">
            <p className="eyebrow">Why It Works</p>
            <h2 className="max-w-2xl font-serif text-4xl leading-[1.12] tracking-[-0.04em] sm:text-5xl">
              Weight, cut and finish.<br />Nothing left to disguise.
            </h2>
          </Reveal>
          <div className="grid grid-cols-2 gap-x-7 gap-y-11 md:grid-cols-4">
            {productFeatures.map((feature, index) => (
              <Reveal key={feature} delay={index * 45}>
                <div className="group min-h-28 border-l border-mist pl-4 transition-colors duration-500 hover:border-ink">
                  <p className="mb-8 text-[10px] tracking-[0.22em] text-muted">0{index + 1}</p>
                  <h3 className="text-sm leading-6">{feature}</h3>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="compare" className="page-container scroll-mt-28 py-20 sm:py-28">
        <Reveal>
          <p className="eyebrow mb-7">Compare</p>
          <h2 className="mb-12 font-serif text-5xl tracking-[-0.045em]">Three tees. One uniform.</h2>
          <ComparisonTable />
        </Reveal>
      </section>

      <section className="page-container grid gap-5 pb-20 sm:pb-28 lg:grid-cols-[1.12fr_0.88fr]">
        <Reveal image className="media-frame relative aspect-square overflow-hidden bg-mist">
          <Image src={featuredProduct.images[1].src} alt={featuredProduct.images[1].alt} fill loading="lazy" sizes="(max-width: 1024px) 100vw, 58vw" className="object-cover" />
          <span className="absolute bottom-6 left-6 text-[10px] uppercase tracking-[0.22em] text-muted">Detail / Collar construction</span>
        </Reveal>
        <div className="flex flex-col gap-5 lg:pt-28">
          <Reveal image className="media-frame relative aspect-[4/5] overflow-hidden bg-[#e3e1dd]" delay={100}>
            <Image src={featuredProduct.images[2].src} alt={featuredProduct.images[2].alt} fill loading="lazy" sizes="(max-width: 1024px) 100vw, 42vw" className="object-cover" />
          </Reveal>
          <Reveal delay={170}>
            <p className="max-w-sm pt-5 text-sm leading-7 text-muted">
              A collar with substance. A shoulder with shape. Branding kept internally at the neckline, invisible when worn.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-mist bg-[#f6f4f0] py-20 sm:py-28">
        <div className="page-container grid gap-12 lg:grid-cols-[0.8fr_1fr]">
          <Reveal>
            <p className="eyebrow mb-7">The Blank</p>
            <h2 className="font-serif text-5xl leading-[1.08] tracking-[-0.045em]">Why We Chose<br />These Blanks</h2>
          </Reveal>
          <Reveal delay={100} className="grid gap-x-10 gap-y-8 sm:grid-cols-2">
            {[
              ["Better launch control", "Every product is stored locally in a clean TypeScript config for a simple MVP."],
              ["Clear tiering", "A soft entry tee, an organic cotton core tee and a heavier cotton option."],
              ["No excess stock", "Produced after purchase instead of held as speculative inventory."],
              ["Hidden finish", "Internal neck branding only, subject to print-file approval and physical sampling."],
            ].map(([title, copy]) => (
              <article key={title} className="border-t border-[#dedad3] pt-6">
                <h3 className="text-sm">{title}</h3>
                <p className="mt-4 text-sm leading-7 text-muted">{copy}</p>
              </article>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="page-container py-20 sm:py-32">
        <Reveal className="grid gap-14 lg:grid-cols-[1fr_0.9fr] lg:items-end">
          <div>
            <p className="eyebrow mb-7">Made On Demand</p>
            <h2 className="font-serif text-5xl leading-[1.08] tracking-[-0.045em] sm:text-6xl">Considered pieces.<br />No excess stock.</h2>
          </div>
          <div className="max-w-lg">
            <p className="text-sm leading-7 text-muted">Two colours, three weights, one recommended Core fit at £45. Simple now, ready for payment later.</p>
            <Button asChild variant="outline" className="mt-9"><Link href="/product/core-tee">Shop Core Tee</Link></Button>
          </div>
        </Reveal>
      </section>

      <section className="bg-ink py-24 text-canvas sm:py-32">
        <div className="page-container">
          <Reveal>
            <p className="mb-7 text-[11px] uppercase tracking-editorial text-[#a8a39c]">Private Access</p>
            <h2 className="font-serif text-5xl tracking-[-0.045em] sm:text-6xl">First drop coming soon.</h2>
            <p className="mt-6 text-sm leading-7 text-[#aaa59d]">Join for first access to the opening collection.</p>
            <EmailSignup dark />
          </Reveal>
        </div>
      </section>
    </>
  );
}
