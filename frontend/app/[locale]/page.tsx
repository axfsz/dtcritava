import Link from "next/link";
import Image from "next/image";
import { headers } from "next/headers";
import { getDictionary, type Locale } from "../../lib/i18n";
import { products } from "../../lib/products";

export default async function HomePage({
  params
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dict = await getDictionary(locale);
  const dictProducts = dict.products as Record<string, { name: string; description: string }> | undefined;
  const localizedProducts = products.map((productItem) => ({
    ...productItem,
    name: dictProducts?.[productItem.slug]?.name || productItem.name,
    description: dictProducts?.[productItem.slug]?.description || productItem.description
  }));
  const heroProduct = localizedProducts[0];
  const requestHeaders = headers();
  const headerCountry =
    requestHeaders.get("x-country") ||
    requestHeaders.get("cf-ipcountry") ||
    requestHeaders.get("x-vercel-ip-country");
  const currency = headerCountry?.toUpperCase() === "SG" ? "SGD" : "MYR";

  const ingredients = [
    { name: dict.ingredients.collagen, image: "/images/collagen.jpg" },
    { name: dict.ingredients.hyaluronic, image: "/images/hyaluronic.jpg" },
    { name: dict.ingredients.vitaminC, image: "/images/vitamin-c.jpg" },
    { name: dict.ingredients.strawberry, image: "/images/strawberry.jpg" },
  ];

  const benefits = [
    { title: dict.benefits.brighten, icon: "✨" },
    { title: dict.benefits.antioxidant, icon: "🛡️" },
    { title: dict.benefits.elasticity, icon: "⤴️" },
    { title: dict.benefits.lines, icon: "😌" },
  ];
  const home = dict.home as typeof dict.home & {
    viewCta: string;
    lifestyleTitle: string;
    lifestyleSubtitle: string;
    lifestyleCta: string;
  };

  return (
    <main>
      <section className="container hero-section">
        <div className="hero-grid">
          <div className="stack">
            <span className="badge">{dict.tagline}</span>
            <h1>{dict.hero.title}</h1>
            <p className="muted" style={{ fontSize: '1.2rem' }}>{dict.hero.subtitle}</p>
            <div className="cta-row">
              <Link className="button" href={`/${locale}/product/${heroProduct.slug}`}>
                {dict.hero.cta}
              </Link>
            </div>
          </div>
          <div style={{ position: 'relative', height: '500px', background: '#111', borderRadius: '20px', overflow: 'hidden' }}>
             <Image 
               src={heroProduct.image}
               alt={heroProduct.name}
               fill
               style={{ objectFit: 'contain', padding: '40px' }}
               priority
             />
          </div>
        </div>
      </section>

      <section className="container section">
        <h2 className="section-title">{dict.ingredients.title}</h2>
        <div className="ingredients-grid">
          {ingredients.map((item, i) => (
            <div key={i} className="ingredient-item">
              <div style={{
                width: '120px',
                height: '120px',
                borderRadius: '50%',
                background: '#1a1a1a',
                border: '2px solid var(--color-gold-dim)',
                margin: '0 auto 20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <span style={{ fontSize: '24px' }}>🌿</span>
              </div>
              <h3 style={{ fontSize: '1.1rem', color: 'var(--color-gold-light)' }}>{item.name}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="container section">
        <h2 className="section-title">{dict.benefits.title}</h2>
        <div className="benefits-grid">
          {benefits.map((item, i) => (
            <div key={i} className="benefit-card">
              <span className="benefit-icon">{item.icon}</span>
              <h3 style={{ marginBottom: 0 }}>{item.title}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="container section">
        <h2 className="section-title">{dict.home.collectionTitle}</h2>
        <p className="section-subtitle" style={{ textAlign: 'center' }}>{dict.home.collectionSubtitle}</p>
        <div className="grid">
          {localizedProducts.map((p) => (
            <div key={p.slug} className="card product-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <div style={{
                 width: '100%',
                 aspectRatio: '1/1',
                 background: '#222',
                 borderRadius: '12px',
                 marginBottom: '16px',
                 position: 'relative',
                 overflow: 'hidden'
              }}>
                <Image 
                  src={p.image}
                  alt={p.name}
                  fill
                  style={{ objectFit: 'contain', padding: '20px' }}
                />
              </div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '8px', color: 'var(--color-gold-light)' }}>{p.name}</h3>
              <p className="muted" style={{ fontSize: '0.9rem', marginBottom: '16px', height: '40px', overflow: 'hidden' }}>
                {p.description}
              </p>
              <div style={{ marginTop: 'auto', display: 'flex', gap: '12px', alignItems: 'center' }}>
                <span className="price" style={{ fontSize: '1.1rem' }}>
                  {currency} {currency === "SGD" ? p.priceSGD : p.priceMYR}
                </span>
                <Link className="button secondary" href={`/${locale}/product/${p.slug}`} style={{ padding: '8px 16px', fontSize: '0.9rem' }}>
                  {home.viewCta}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="lifestyle-section" style={{ backgroundImage: 'linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url(/images/lifestyle.jpg)' }}>
        <div className="lifestyle-overlay">
          <h2 className="section-title" style={{ marginBottom: '24px' }}>{home.lifestyleTitle}</h2>
          <p style={{ fontSize: '1.2rem', marginBottom: '32px', color: '#ddd' }}>
            {home.lifestyleSubtitle}
          </p>
          <Link className="button" href={`/${locale}/product/${heroProduct.slug}`}>
            {home.lifestyleCta}
          </Link>
        </div>
      </div>
    </main>
  );
}
