import { notFound } from "next/navigation";
import { headers } from "next/headers";
import Image from "next/image";
import { getDictionary, type Locale } from "../../../../lib/i18n";
import { getProduct } from "../../../../lib/products";
import AddToCartButton from "../../../../components/AddToCartButton";
import CheckoutButton from "../../../../components/CheckoutButton";

export default async function ProductPage({
  params
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  const product = getProduct(slug);
  if (!product) {
    notFound();
  }
  const resolvedProduct = product!;
  const dict = await getDictionary(locale);
  // @ts-ignore
  const localizedProduct = dict.products?.[slug] || {};

  const productName = localizedProduct.name || resolvedProduct.name;
  const productDescription = localizedProduct.description || resolvedProduct.description;

  type ProductPageLabels = {
    badgeNew: string;
    priceMYR: string;
    priceSGD: string;
    buyOnce: string;
    subscribeSave: string;
    cleanTitle: string;
    cleanItems: string[];
    differenceTitle: string;
    differenceCards: { title: string; description: string }[];
  };

  const defaultLabels: ProductPageLabels = {
    badgeNew: "New Arrival",
    priceMYR: "Malaysia Price",
    priceSGD: "Singapore Price",
    buyOnce: "Buy Once",
    subscribeSave: "Subscribe & Save 15%",
    cleanTitle: "Clean Formulation",
    cleanItems: [
      "✨ Marine Collagen Peptides",
      "💧 Hyaluronic Acid",
      "🍊 Vitamin C Boost",
      "🍓 Natural Strawberry Extract"
    ],
    differenceTitle: "The RITAVA Difference",
    differenceCards: [
      { title: "Bio-Available", description: "Optimized for maximum absorption." },
      { title: "No Fillers", description: "Zero sugar, zero artificial additives." },
      { title: "Sustainably Sourced", description: "Responsibly harvested marine collagen." }
    ]
  };

  const dictLabels = (dict as { productPage?: Partial<ProductPageLabels> }).productPage;
  const labels: ProductPageLabels = {
    ...defaultLabels,
    ...dictLabels,
    cleanItems: dictLabels?.cleanItems || defaultLabels.cleanItems,
    differenceCards: dictLabels?.differenceCards || defaultLabels.differenceCards
  };

  const requestHeaders = headers();
  const headerCountry =
    requestHeaders.get("x-country") ||
    requestHeaders.get("cf-ipcountry") ||
    requestHeaders.get("x-vercel-ip-country");
  const currency = headerCountry?.toUpperCase() === "SG" ? "SGD" : "MYR";
  const price = currency === "SGD" ? resolvedProduct.priceSGD : resolvedProduct.priceMYR;
  const priceLabel = currency === "SGD" ? labels.priceSGD : labels.priceMYR;
  const priceIdOneTime =
    currency === "SGD"
      ? process.env.NEXT_PUBLIC_PRICE_ID_SGD_ONE_TIME || ""
      : process.env.NEXT_PUBLIC_PRICE_ID_MYR_ONE_TIME || "";
  const priceIdSubscription =
    currency === "SGD"
      ? process.env.NEXT_PUBLIC_PRICE_ID_SGD_SUBSCRIPTION || ""
      : process.env.NEXT_PUBLIC_PRICE_ID_MYR_SUBSCRIPTION || "";

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: productName,
    description: productDescription,
    image: resolvedProduct.image,
    offers: [
      {
        "@type": "Offer",
        priceCurrency: currency,
        price
      }
    ]
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <section className="container hero-section">
        <div className="hero-grid">
           {/* Product Image Placeholder */}
           <div style={{ position: 'relative', height: '600px', background: '#111', borderRadius: '20px', overflow: 'hidden' }}>
              <Image
                src={resolvedProduct.image}
                alt={productName}
                fill
                style={{ objectFit: 'contain', padding: '40px' }}
                priority
              />
           </div>

           <div className="stack">
            <span className="badge">{labels.badgeNew}</span>
            <h1>{productName}</h1>
            <p className="muted" style={{ fontSize: '1.2rem', marginBottom: '24px' }}>{productDescription}</p>
            
            <div className="card stack" style={{ border: '1px solid var(--color-gold-dim)', background: 'transparent' }}>
              <div className="price-card" style={{ marginBottom: '16px' }}>
                 <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="muted">{priceLabel}</span>
                    <span className="price" style={{ color: 'var(--color-gold)' }}>{currency} {price}</span>
                 </div>
              </div>
              <div className="cta-row" style={{ flexDirection: 'column' }}>
                <CheckoutButton
                  label={labels.buyOnce}
                  mode="payment"
                  priceId={priceIdOneTime}
                  locale={locale}
                />
                 <CheckoutButton
                  label={labels.subscribeSave}
                  mode="subscription"
                  priceId={priceIdSubscription}
                  locale={locale}
                />
              </div>
            </div>

            <div style={{ marginTop: '32px' }}>
              <h3>{labels.cleanTitle}</h3>
              <ul className="list" style={{ color: '#ccc', lineHeight: '2' }}>
                {labels.cleanItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="container section">
        <h2 className="section-title">{labels.differenceTitle}</h2>
        <div className="grid">
          {labels.differenceCards.map((card) => (
            <div key={card.title} className="card benefit-card">
              <span className="benefit-icon">✨</span>
              <h3>{card.title}</h3>
              <p className="muted">{card.description}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
