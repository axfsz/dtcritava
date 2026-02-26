import Image from "next/image";
import Link from "next/link";
import { type Locale } from "../../../../lib/i18n";

type Lang = "cn" | "en" | "bm";

const COPY: Record<Lang, any> = {
  cn: {
    heroH1: "让健康成为每日仪式",
    heroSub: "生活应健康而美好 · Consistency over miracle",
    ctaShop: "立即选购",
    ctaSubscribe: "订阅立省",
    labels: {
      details: "详情",
      buy: "购买",
      ingredients: "配料",
      howTo: "饮用方法",
      bestFor: "适合人群",
      bundleCta: "选择套餐"
    },
    sections: {
      lineup: "六大产品矩阵",
      bundles: "热门套餐（更划算）",
      faq: "常见问题",
      compliance: "温馨提示：本页面为营养食品信息展示，不作医疗诊断或治疗用途。"
    },
  },
  en: {
    heroH1: "Make It Your Daily Ritual.",
    heroSub: "Life Should Be Healthy & Beautiful · Consistency over miracle",
    ctaShop: "Shop Now",
    ctaSubscribe: "Subscribe & Save",
    labels: {
      details: "Details",
      buy: "Buy",
      ingredients: "Ingredients",
      howTo: "How to Use",
      bestFor: "Best For",
      bundleCta: "Select Bundle"
    },
    sections: {
      lineup: "The 6-Product Lineup",
      bundles: "Bundles (Best Value)",
      faq: "FAQ",
      compliance: "Note: Food supplement information only. Not intended to diagnose, treat, cure, or prevent any disease."
    },
  },
  bm: {
    heroH1: "Jadikan Ia Ritual Harian Anda",
    heroSub: "Hidup Harus Sihat dan Indah · Konsisten mengatasi ‘keajaiban’",
    ctaShop: "Beli Sekarang",
    ctaSubscribe: "Langgan & Jimat",
    labels: {
      details: "Butiran",
      buy: "Beli",
      ingredients: "Ramuan",
      howTo: "Cara Guna",
      bestFor: "Sesuai Untuk",
      bundleCta: "Pilih Pakej"
    },
    sections: {
      lineup: "Barisan 6 Produk",
      bundles: "Pakej (Nilai Terbaik)",
      faq: "Soalan Lazim",
      compliance: "Nota: Maklumat suplemen makanan sahaja, bukan untuk diagnosis/ rawatan."
    },
  },
};

const PRODUCTS = [
  {
    sku: "MC01",
    slug: "marine-collagen",
    category: "利润款",
    categoryEN: "Core Margin",
    categoryBM: "Margin Utama",
    nameCN: "海洋胶原蛋白（品牌核心）",
    nameEN: "Marine Collagen+ (Core)",
    nameBM: "Kolagen Marin+ (Teras)",
    priceMYR: 198,
    priceSGD: 59,
    role: "品牌核心 / 高毛利",
    roleEN: "Brand core / High margin",
    roleBM: "Teras jenama / Margin tinggi",
    heroCopy: "Glow is not a miracle. It’s a daily ritual.",
    heroCopyCN: "光采不是奇迹，而是每天的仪式。",
    heroCopyBM: "Seri bukan keajaiban, ia ritual harian.",
    highlights: ["胶原蛋白肽", "透明质酸", "维生素C"],
    highlightsEN: ["Collagen peptides", "Hyaluronic acid", "Vitamin C"],
    highlightsBM: ["Peptida kolagen", "Asid hialuronik", "Vitamin C"],
    ingredientsCN: "海洋胶原蛋白肽、透明质酸、维生素C",
    ingredientsEN: "Marine collagen peptides, hyaluronic acid, vitamin C",
    ingredientsBM: "Peptida kolagen marin, asid hialuronik, vitamin C",
    howToCN: "每日1次，每次1勺（约10g），温水/冷水/咖啡皆可。",
    howToEN: "Once daily, 1 scoop (~10g). Mix with warm/cold water or coffee.",
    howToBM: "Sekali sehari, 1 sudu (~10g). Bancuh dengan air suam/sejuk atau kopi.",
    forWhoCN: "25+ 日常护肤人群、作息不规律、希望提升肌肤状态者。",
    forWhoEN: "For 25+ skincare routines, irregular schedules, or skin vitality goals.",
    forWhoBM: "Untuk rutin kulit 25+, jadual tidak teratur, atau mahu tingkatkan seri.",
    image: "/images/RITAVA_Ad_1.png",
  },
  {
    sku: "PC02",
    slug: "pomegranate-collagen",
    category: "利润款",
    categoryEN: "Margin",
    categoryBM: "Margin",
    nameCN: "石榴胶原蛋白（女性升级）",
    nameEN: "Pomegranate Collagen (Upgrade)",
    nameBM: "Kolagen Delima (Naik Taraf)",
    priceMYR: 208,
    priceSGD: 62,
    role: "女性升级 / 抗氧化定位",
    roleEN: "Women’s upgrade / Antioxidant focus",
    roleBM: "Naik taraf wanita / Fokus antioksidan",
    heroCopy: "Radiance starts from within—clean and consistent.",
    heroCopyCN: "光彩源于内在，坚持更重要。",
    heroCopyBM: "Seri bermula dari dalam—bersih dan konsisten.",
    highlights: ["胶原蛋白肽", "石榴抗氧化", "维C支持"],
    highlightsEN: ["Collagen peptides", "Pomegranate antioxidants", "Vitamin C support"],
    highlightsBM: ["Peptida kolagen", "Antioksidan delima", "Sokongan vitamin C"],
    ingredientsCN: "海洋胶原蛋白肽、石榴提取物、维生素C",
    ingredientsEN: "Marine collagen peptides, pomegranate extract, vitamin C",
    ingredientsBM: "Peptida kolagen marin, ekstrak delima, vitamin C",
    howToCN: "每日1次，搭配早餐或午后饮用。",
    howToEN: "Once daily with breakfast or mid-afternoon.",
    howToBM: "Sekali sehari bersama sarapan atau petang.",
    forWhoCN: "关注气色与抗氧化的女性人群。",
    forWhoEN: "For those focused on glow and antioxidant support.",
    forWhoBM: "Untuk yang fokus pada seri dan antioksidan.",
    image: "/images/RITAVA_Ad_2.png",
  },
  {
    sku: "CC03",
    slug: "collagen-coffee",
    category: "引流款",
    nameCN: "胶原咖啡（新客爆款）",
    nameEN: "Collagen Coffee (Entry)",
    priceMYR: 188,
    priceSGD: 56,
    role: "拉新 / 低门槛",
    heroCopy: "Your coffee—upgraded. Energy with a beauty ritual mindset.",
    highlights: ["咖啡因提神", "胶原支持", "便携小袋"],
    ingredientsCN: "咖啡粉、胶原蛋白肽",
    howToCN: "1条+150–200ml热水，搅拌即饮。",
    forWhoCN: "上班族、咖啡爱好者、想把“习惯”做成仪式的人。",
    image: "/images/RITAVA_Ad_3.png",
  },
  {
    sku: "PB04",
    slug: "probiotics",
    category: "引流款",
    nameCN: "益生菌（肠道入门）",
    nameEN: "Probiotics (Gut Balance)",
    priceMYR: 178,
    priceSGD: 53,
    role: "入门 / 日常轻管理",
    heroCopy: "A balanced gut supports a better day—simple, clean, daily.",
    highlights: ["益生菌支持", "轻便携带", "适合长期坚持"],
    ingredientsCN: "益生菌复合菌株、益生元",
    howToCN: "每日1次，饭后或睡前均可。",
    forWhoCN: "饮食不规律、希望日常维持肠道状态人群。",
    image: "/images/RITAVA_Ad_4.png",
  },
  {
    sku: "SG05",
    slug: "superfood-powder",
    category: "现金流",
    nameCN: "超级食物粉（订阅主力）",
    nameEN: "Super Greens (Subscription Core)",
    priceMYR: 218,
    priceSGD: 65,
    role: "订阅 / 稳定现金流",
    heroCopy: "Daily greens, simplified—built for modern city rhythm.",
    highlights: ["植物营养支持", "日常能量管理", "适合订阅补充"],
    ingredientsCN: "综合超级食物粉（如小麦草/螺旋藻/辣木等）",
    howToCN: "每日1次，1勺+水/奶/酸奶，早餐或运动后更佳。",
    forWhoCN: "忙碌、少吃蔬菜、想提升日常状态的人群。",
    image: "/images/RITAVA_Ad_5.png",
  },
  {
    sku: "TE06",
    slug: "tea-set",
    category: "现金流",
    nameCN: "早晚茶组合（复购款）",
    nameEN: "AM–PM Tea Set (Repeat Buy)",
    priceMYR: 168,
    priceSGD: 49,
    role: "复购 / 日常节律",
    heroCopy: "Morning cleanse. Evening balance. A rhythm you can keep.",
    highlights: ["草本配方", "日常节律支持", "轻松坚持"],
    ingredientsCN: "草本茶复配",
    howToCN: "早茶：早餐后；晚茶：晚餐后或睡前2小时。",
    forWhoCN: "希望建立规律作息与轻盈感的人群。",
    image: "/images/RITAVA_Ad_6.png",
  },
];

const BUNDLES = [
  {
    nameCN: "Glow Ritual 套餐",
    nameEN: "Glow Ritual Bundle",
    includes: ["Marine Collagen+", "Ritual Coffee"],
    copy: "一个是核心补充，一个是低门槛习惯，让“坚持”更容易发生。",
    tag: "利润最大化",
  },
  {
    nameCN: "Gut Balance 套餐",
    nameEN: "Gut Balance Bundle",
    includes: ["Daily Balance", "Superfood Greens"],
    copy: "日常饮食不规律？从轻量的日常支持开始。",
    tag: "订阅友好",
  },
  {
    nameCN: "Daily Rhythm 套餐",
    nameEN: "Daily Rhythm Bundle",
    includes: ["AM–PM Tea Set", "Daily Balance"],
    copy: "早晚节律 + 日常维持，适合做长期计划。",
    tag: "复购提升",
  },
];

export default async function DailyRitualPage({
  params
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const lang = (["cn", "en", "bm"].includes(locale) ? locale : "cn") as Lang;
  const t = COPY[lang] || COPY.cn;

  return (
    <div className="container py-12">
      {/* HERO SECTION */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/RITAVA_Ad_6.png"
            alt="Daily Ritual Background"
            fill
            className="object-cover opacity-60"
            priority
          />
          <div className="absolute inset-0 bg-black/40" /> {/* Dark overlay */}
        </div>

        {/* Content */}
        <div className="container relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-light leading-tight mb-6 drop-shadow-lg">
            {t.heroH1}
          </h1>
          <p className="text-xl md:text-2xl opacity-90 max-w-2xl mx-auto mb-10 drop-shadow-md">
            {t.heroSub}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link 
              href={`/${locale}/product/marine-collagen`} 
              className="button bg-white text-black hover:bg-gray-200 border-none px-8 py-3 text-lg"
            >
              {t.ctaShop}
            </Link>
            <Link 
              href={`/${locale}/subscription`} 
              className="button bg-transparent border border-white text-white hover:bg-white/10 px-8 py-3 text-lg"
            >
              {t.ctaSubscribe}
            </Link>
          </div>
          <p className="mt-8 text-xs opacity-70">
            {t.sections.compliance}
          </p>
        </div>
      </section>

      {/* PRODUCTS GRID */}
      <section id="lineup" className="py-12">
        <h2 className="section-title text-center mb-12">{t.sections.lineup}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PRODUCTS.map((p) => (
            <article key={p.sku} className="card hover:border-[var(--color-gold-dim)] transition-colors duration-300">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="relative w-full md:w-40 aspect-square shrink-0 rounded-xl overflow-hidden bg-secondary">
                  <Image 
                    src={p.image} 
                    alt={p.nameEN} 
                    fill 
                    className="object-cover"
                  />
                </div>

                <div className="flex-1 space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-xs font-mono text-[var(--color-gold)] uppercase tracking-wider mb-1 block">
                        {p.category}
                      </span>
                      <h3 className="text-xl font-medium">
                        {lang === "cn" ? p.nameCN : p.nameEN}
                      </h3>
                    </div>
                  </div>
                  
                  <p className="text-sm text-muted-foreground italic">
                    "{p.heroCopy}"
                  </p>

                  <div className="flex flex-wrap gap-2 py-2">
                    {p.highlights.map((h) => (
                      <span key={h} className="text-xs px-2 py-1 rounded-full bg-secondary border border-border">
                        {h}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                    <div className="text-sm">
                      <span className="font-medium">MYR {p.priceMYR}</span>
                      <span className="text-muted-foreground mx-2">/</span>
                      <span className="font-medium">SGD {p.priceSGD}</span>
                    </div>
                    <div className="flex gap-2">
                      <Link 
                        href={`/${locale}/product/${p.slug}`}
                        className="button secondary text-xs px-3 py-1.5 h-auto"
                      >
                        Details
                      </Link>
                      <Link 
                        href={`/${locale}/product/${p.slug}`}
                        className="button text-xs px-3 py-1.5 h-auto"
                      >
                        Buy
                      </Link>
                    </div>
                  </div>
                </div>
              </div>

              {/* Product Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6 pt-6 border-t border-border text-xs text-muted-foreground">
                <div>
                  <strong className="block text-foreground mb-1">Ingredients</strong>
                  {p.ingredientsCN}
                </div>
                <div>
                  <strong className="block text-foreground mb-1">How to Use</strong>
                  {p.howToCN}
                </div>
                <div>
                  <strong className="block text-foreground mb-1">Best For</strong>
                  {p.forWhoCN}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* BUNDLES */}
      <section id="bundles" className="py-12 bg-secondary/30 rounded-3xl px-6 md:px-12 my-12">
        <h2 className="section-title text-center mb-8">{t.sections.bundles}</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {BUNDLES.map((b) => (
            <div key={b.nameEN} className="card bg-background border-border hover:shadow-lg transition-shadow">
              <span className="inline-block px-2 py-1 rounded text-[10px] bg-[var(--color-gold)] text-black font-bold mb-3">
                {b.tag}
              </span>
              <h3 className="text-lg font-medium mb-2">
                {lang === "cn" ? b.nameCN : b.nameEN}
              </h3>
              <p className="text-sm text-muted-foreground mb-4 min-h-[40px]">
                {b.copy}
              </p>
              <ul className="text-sm space-y-1 mb-6 border-t border-border pt-4">
                {b.includes.map(item => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="text-[var(--color-gold)]">✓</span> {item}
                  </li>
                ))}
              </ul>
              <Link href={`/${locale}/subscription`} className="button w-full text-center block">
                Select Bundle
              </Link>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 max-w-3xl mx-auto">
        <h2 className="section-title text-center mb-8">{t.sections.faq}</h2>
        <div className="space-y-4">
          {[
            ["多久能感受到变化？", "RITAVA 强调“坚持大于奇迹”。多数用户会在持续使用数周后更容易感受日常状态的稳定与细微变化。"],
            ["可以和咖啡一起喝吗？", "大多数配方可以与日常饮品搭配，但建议按标签建议使用。若对成分敏感请先从小剂量开始。"],
            ["孕期/哺乳期可以用吗？", "建议先咨询专业人士，并严格按照标签说明使用。"],
            ["订阅如何取消？", "订阅支持随时取消/暂停（上线订阅中心后可自助操作）。"],
          ].map(([q, a], i) => (
            <div key={i} className="card py-4">
              <h4 className="font-medium mb-2">{q}</h4>
              <p className="text-sm text-muted-foreground">{a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
