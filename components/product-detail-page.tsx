import Image from "next/image";
import { ProductSelector } from "@/components/ProductSelector";
import { Reveal } from "@/components/reveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import type { Product } from "@/lib/products";
import { formatPrice } from "@/lib/utils";

export function ProductDetailPage({ product }: { product: Product }) {
  const details = [
    ["Fit", `${product.fit}. Designed as a clean, modern unisex silhouette in ${product.sizes[0]} to ${product.sizes[product.sizes.length - 1]}.`],
    ["Fabric", `${product.blank}, ${product.gsm}. ${product.feel}.`],
    ["Care", "Wash at 30 degrees with similar colours. Reshape while damp and air dry. Do not tumble dry. Iron on reverse."],
    ["Shipping", "Complimentary UK standard shipping over £90. Delivery timings will be confirmed before launch."],
    ["Returns", "Returns are accepted in accordance with our Shipping & Returns policy and your statutory rights."],
  ];

  return (
    <div className="page-container pb-20 pt-7 sm:pb-28 sm:pt-11">
      <div className="mb-9 flex items-center gap-4 text-[10px] uppercase tracking-[0.22em] text-muted">
        <span>Shop</span><span className="h-px w-9 bg-[#beb8af]" /><span>{product.name}</span>
      </div>
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.76fr] lg:gap-16">
        <div className="grid gap-4 sm:grid-cols-2">
          {product.images.map((image, index) => (
            <Reveal image delay={index * 80} className={`media-frame relative overflow-hidden bg-mist ${index === 0 ? "aspect-[4/5] sm:col-span-2" : "aspect-square"}`} key={image.src}>
              <Image src={image.src} alt={image.alt} fill priority={index === 0} sizes={index === 0 ? "(max-width: 1024px) 100vw, 60vw" : "(max-width: 640px) 100vw, 30vw"} className="object-cover" />
              {index === 0 && (
                <div className="absolute inset-x-0 bottom-0 flex justify-between bg-gradient-to-t from-black/25 to-transparent px-6 pb-6 pt-16 text-[10px] uppercase tracking-[0.22em] text-white">
                  <span>{product.recommended ? "Signature Fit" : product.name}</span><span>{product.gsm}</span>
                </div>
              )}
            </Reveal>
          ))}
        </div>
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <div className="flex items-center justify-between">
              <p className="eyebrow">{product.blank}</p>
              {product.recommended && <p className="text-[10px] uppercase tracking-[0.18em] text-muted">Recommended</p>}
            </div>
            <h1 className="mt-7 font-serif text-5xl tracking-[-0.05em] sm:text-6xl">{product.name}</h1>
            <div className="mt-6 flex items-baseline justify-between border-b border-mist pb-6">
              <p className="text-lg">{formatPrice(product.price)}</p>
              <p className="text-[11px] uppercase tracking-[0.15em] text-muted">Free delivery over £90</p>
            </div>
            <p className="mt-7 text-sm leading-7 text-muted">{product.description}</p>
            <div className="mt-8 grid grid-cols-3 border-y border-mist py-5 text-center">
              <div><p className="text-sm">{product.gsm.replace(" GSM", "")}</p><p className="mt-2 text-[10px] uppercase tracking-[0.16em] text-muted">GSM</p></div>
              <div className="border-x border-mist"><p className="text-sm">2</p><p className="mt-2 text-[10px] uppercase tracking-[0.16em] text-muted">Colours</p></div>
              <div><p className="text-sm">{product.sizes.length}</p><p className="mt-2 text-[10px] uppercase tracking-[0.16em] text-muted">Sizes</p></div>
            </div>
            <ProductSelector product={product} />
            <Accordion type="single" collapsible className="mt-10 border-t border-mist">
              {details.map(([title, text]) => (
                <AccordionItem key={title} value={title}><AccordionTrigger>{title}</AccordionTrigger><AccordionContent>{text}</AccordionContent></AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
