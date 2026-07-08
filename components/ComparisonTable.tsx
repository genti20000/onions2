import { collectionProducts } from "@/lib/products";
import { formatPrice } from "@/lib/utils";

const rows = [
  { label: "Blank used", value: (product: (typeof collectionProducts)[number]) => product.blank },
  { label: "GSM", value: (product: (typeof collectionProducts)[number]) => product.gsm },
  { label: "Fit", value: (product: (typeof collectionProducts)[number]) => product.fit },
  { label: "Structure", value: (product: (typeof collectionProducts)[number]) => product.structure },
  { label: "Weight", value: (product: (typeof collectionProducts)[number]) => product.weight },
  { label: "Feel", value: (product: (typeof collectionProducts)[number]) => product.feel },
  { label: "Best for", value: (product: (typeof collectionProducts)[number]) => product.bestFor },
  { label: "Price", value: (product: (typeof collectionProducts)[number]) => formatPrice(product.price) },
];

export function ComparisonTable() {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-[760px] w-full text-left text-sm">
        <thead>
          <tr className="border-b border-ink">
            <th className="py-6 pr-8 text-[10px] font-normal uppercase tracking-[0.2em] text-muted">Compare</th>
            {collectionProducts.map((product) => (
              <th key={product.id} className="px-5 py-6 font-normal">
                <span className="block font-serif text-2xl tracking-[-0.03em]">{product.name}</span>
                {product.recommended && <span className="mt-3 block text-[10px] uppercase tracking-[0.18em] text-muted">Recommended</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-b border-mist">
              <th className="py-5 pr-8 text-[10px] font-normal uppercase tracking-[0.18em] text-muted">{row.label}</th>
              {collectionProducts.map((product) => (
                <td key={product.id} className={`px-5 py-5 ${product.recommended ? "font-medium text-ink" : "text-muted"}`}>
                  {row.value(product)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
