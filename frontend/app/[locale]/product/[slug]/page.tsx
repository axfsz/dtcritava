import { notFound } from "next/navigation";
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

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: productName,
    description: productDescription,
    image: resolvedProduct.image,
    offers: [
      {
        "@type": "Offer",
        priceCurrency: "MYR",
        price: resolvedProduct.priceMYR
      },
      {
        "@type": "Offer",
        priceCurrency: "SGD",
        price: resolvedProduct.priceSGD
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
            <span className="badge">New Arrival</span>
            <h1>{productName}</h1>
            <p className="muted" style={{ fontSize: '1.2rem', marginBottom: '24px' }}>{productDescription}</p>
            
            <div className="card stack" style={{ border: '1px solid var(--color-gold-dim)', background: 'transparent' }}>
              <div className="price-card" style={{ marginBottom: '16px' }}>
                 <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="muted">Malaysia Price</span>
                    <span className="price" style={{ color: 'var(--color-gold)' }}>MYR {resolvedProduct.priceMYR}</span>
                 </div>
                 <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span className="muted">Singapore Price</span>
                    <span className="price" style={{ color: 'var(--color-gold)' }}>SGD {resolvedProduct.priceSGD}</span>
                 </div>
              </div>
              <div className="cta-row" style={{ flexDirection: 'column' }}>
                <CheckoutButton
                  label="Buy Once"
                  mode="payment"
                  priceId={process.env.NEXT_PUBLIC_PRICE_ID_MYR_ONE_TIME || ""}
                  locale={locale}
                />
                 <CheckoutButton
                  label="Subscribe & Save 15%"
                  mode="subscription"
                  priceId={process.env.NEXT_PUBLIC_PRICE_ID_MYR_SUBSCRIPTION || ""}
                  locale={locale}
                />
              </div>
            </div>

            <div style={{ marginTop: '32px' }}>
              <h3>Clean Formulation</h3>
              <ul className="list" style={{ color: '#ccc', lineHeight: '2' }}>
                <li>✨ Marine Collagen Peptides</li>
                <li>💧 Hyaluronic Acid</li>
                <li>🍊 Vitamin C Boost</li>
                <li>🍓 Natural Strawberry Extract</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="container section">
        <h2 className="section-title">The RITAVA Difference</h2>
        <div className="grid">
          <div className="card benefit-card">
            <span className="benefit-icon">🧬</span>
            <h3>Bio-Available</h3>
            <p className="muted">Optimized for maximum absorption.</p>
          </div>
          <div className="card benefit-card">
            <span className="benefit-icon">🚫</span>
            <h3>No Fillers</h3>
            <p className="muted">Zero sugar, zero artificial additives.</p>
          </div>
          <div className="card benefit-card">
            <span className="benefit-icon">🌏</span>
            <h3>Sustainably Sourced</h3>
            <p className="muted">Responsibly harvested marine collagen.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
