import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  products,
  categories,
  getProductBySlug,
  getProductsByCategory,
} from "@/data/products";
import AddToCartButton from "@/components/AddToCartButton";
import ProductGrid from "@/components/ProductGrid";
import { BRAND } from "@/lib/brand";

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Arrangement Not Found" };
  return {
    title: `${product.name} | ${BRAND.name}`,
    description: product.description,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) notFound();

  const categoryLabel =
    categories.find((c) => c.slug === product.category)?.name || "Collection";

  const related = getProductsByCategory(product.category)
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="max-w-[1440px] mx-auto px-5 lg:px-10 py-10 lg:py-14">
      {/* Breadcrumb */}
      <nav className="mb-8">
        <ol className="flex flex-wrap items-center gap-2 text-[11px] tracking-[0.14em] uppercase text-sage">
          <li>
            <Link href="/" className="hover:text-pine transition-colors">
              Home
            </Link>
          </li>
          <li className="text-hairline">/</li>
          <li>
            <Link href="/shop" className="hover:text-pine transition-colors">
              Shop
            </Link>
          </li>
          <li className="text-hairline">/</li>
          <li>
            <Link
              href={`/shop?category=${product.category}`}
              className="hover:text-pine transition-colors"
            >
              {categoryLabel}
            </Link>
          </li>
          <li className="text-hairline">/</li>
          <li className="text-pine">{product.name}</li>
        </ol>
      </nav>

      {/* Architectural 2-Column Product Frame */}
      <div className="grid grid-cols-1 lg:grid-cols-12 border border-hairline bg-chalk">
        {/* Product Image Plinth with Smooth Hover Zoom */}
        <div className="lg:col-span-6 p-6 sm:p-8 lg:p-10 bg-mist/50 border-b lg:border-b-0 lg:border-r border-hairline">
          <div className="zoom-frame relative aspect-square w-full bg-chalk">
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="zoom-img object-cover"
            />
          </div>
        </div>

        {/* Product Details & Botanical Breakdown */}
        <div className="lg:col-span-6 p-6 sm:p-10 lg:p-12 flex flex-col justify-between">
          <div>
            <p className="text-[10px] tracking-[0.26em] uppercase text-sage mb-2">
              {categoryLabel}
            </p>
            <div className="flex flex-wrap items-baseline justify-between gap-4 pb-6 border-b border-hairline">
              <h1 className="font-display text-3xl sm:text-4xl font-normal text-pine tracking-tight">
                {product.name}
              </h1>
              <p className="text-2xl font-normal text-pine tabular-nums">
                ${product.price}.00{" "}
                <span className="text-[11px] tracking-[0.18em] uppercase text-sage">
                  CAD
                </span>
              </p>
            </div>

            <p className="mt-6 text-[13.5px] text-sage leading-[1.9]">
              {product.details}
            </p>

            {/* Verified Stems & Foliage Included */}
            <div className="mt-7 border border-hairline bg-mist/45 p-5">
              <h2 className="text-[10px] tracking-[0.24em] uppercase text-pine font-medium mb-3">
                Included Stems &amp; Foliage
              </h2>
              <ul className="space-y-1.5 text-[12.5px] text-pine">
                {product.stems.map((stem) => (
                  <li key={stem} className="flex items-start gap-2.5">
                    <span className="text-sage mt-0.5">—</span>
                    <span>{stem}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 pt-3.5 border-t border-hairline text-[12px]">
                <span className="text-[10px] tracking-[0.2em] uppercase text-sage block mb-1">
                  Vessel &amp; Presentation
                </span>
                <span className="text-pine">{product.vessel}</span>
              </div>
            </div>

            <div className="mt-7">
              <AddToCartButton product={product} />
            </div>

            {/* Fulfillment Summary */}
            <div className="mt-8 pt-6 border-t border-hairline grid grid-cols-1 sm:grid-cols-2 gap-4 text-[12px]">
              <div className="border border-hairline p-4 bg-chalk">
                <h3 className="text-[10px] tracking-[0.2em] uppercase text-pine font-medium mb-1.5">
                  Calgary Delivery
                </h3>
                <p className="text-sage leading-relaxed">
                  Same-day delivery before 2:00 PM during open hours. Free over $
                  {BRAND.commerce.freeDeliveryThreshold} (otherwise $
                  {BRAND.commerce.deliveryFee}).
                </p>
              </div>
              <div className="border border-hairline p-4 bg-chalk">
                <h3 className="text-[10px] tracking-[0.2em] uppercase text-pine font-medium mb-1.5">
                  Studio Pickup (Free)
                </h3>
                <p className="text-sage leading-relaxed">
                  {BRAND.hours.weekdayLabel}
                  <br />
                  {BRAND.hours.sundayLabel}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Arrangements */}
      {related.length > 0 && (
        <section className="mt-20 pt-10 border-t border-hairline">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-[10px] tracking-[0.26em] uppercase text-sage mb-1.5">
                From the Same Collection
              </p>
              <h2 className="font-display text-2xl font-normal text-pine">
                You May Also Like
              </h2>
            </div>
            <Link
              href={`/shop?category=${product.category}`}
              className="text-[11px] tracking-[0.18em] uppercase text-sage hover:text-pine"
            >
              View All →
            </Link>
          </div>
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  );
}
