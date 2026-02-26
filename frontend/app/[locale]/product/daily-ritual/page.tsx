import Image from "next/image";
import Link from "next/link";
import { headers } from "next/headers";
import { type Locale } from "../../../../lib/i18n";
import DragLogs from "../../../../components/DragLogs";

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
      bundleCta: "选择套餐",
      logs: ["LOG 01 · 每日仪式已启动", "LOG 02 · 配方已加载", "LOG 03 · 状态稳定"]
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
      bundleCta: "Select Bundle",
      logs: ["LOG 01 · Daily ritual initiated", "LOG 02 · Formula loaded", "LOG 03 · Status stable"]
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
      bundleCta: "Pilih Pakej",
      logs: ["LOG 01 · Ritual bermula", "LOG 02 · Formula dimuat", "LOG 03 · Status stabil"]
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
    categoryEN: "Entry",
    categoryBM: "Permulaan",
    nameCN: "胶原咖啡（新客爆款）",
    nameEN: "Collagen Coffee (Entry)",
    nameBM: "Kopi Kolagen (Permulaan)",
    priceMYR: 188,
    priceSGD: 56,
    role: "拉新 / 低门槛",
    roleEN: "Entry / Low barrier",
    roleBM: "Permulaan / Mudah cuba",
    heroCopy: "Your coffee—upgraded. Energy with a beauty ritual mindset.",
    heroCopyCN: "咖啡升级，让能量也变成仪式。",
    heroCopyBM: "Kopi dinaik taraf, tenaga jadi ritual kecantikan.",
    highlights: ["咖啡因提神", "胶原支持", "便携小袋"],
    highlightsEN: ["Caffeine boost", "Collagen support", "Portable sachets"],
    highlightsBM: ["Tenaga kafein", "Sokongan kolagen", "Pek mudah bawa"],
    ingredientsCN: "咖啡粉、胶原蛋白肽",
    ingredientsEN: "Coffee powder, collagen peptides",
    ingredientsBM: "Serbuk kopi, peptida kolagen",
    howToCN: "1条+150–200ml热水，搅拌即饮。",
    howToEN: "Mix 1 sachet with 150–200ml hot water.",
    howToBM: "Campur 1 paket dengan 150–200ml air panas.",
    forWhoCN: "上班族、咖啡爱好者、想把“习惯”做成仪式的人。",
    forWhoEN: "Office workers, coffee lovers, daily ritual seekers.",
    forWhoBM: "Pekerja pejabat, pencinta kopi, pembina ritual harian.",
    image: "/images/RITAVA_Ad_3.png",
  },
  {
    sku: "PB04",
    slug: "probiotics",
    category: "引流款",
    categoryEN: "Entry",
    categoryBM: "Permulaan",
    nameCN: "益生菌（肠道入门）",
    nameEN: "Probiotics (Gut Balance)",
    nameBM: "Probiotik (Imbangan Usus)",
    priceMYR: 178,
    priceSGD: 53,
    role: "入门 / 日常轻管理",
    roleEN: "Entry / Daily balance",
    roleBM: "Permulaan / Imbangan harian",
    heroCopy: "A balanced gut supports a better day—simple, clean, daily.",
    heroCopyCN: "肠道平衡让每一天更稳定。",
    heroCopyBM: "Usus seimbang menyokong hari lebih baik.",
    highlights: ["益生菌支持", "轻便携带", "适合长期坚持"],
    highlightsEN: ["Probiotic support", "Easy to carry", "Built for consistency"],
    highlightsBM: ["Sokongan probiotik", "Mudah dibawa", "Sesuai untuk konsisten"],
    ingredientsCN: "益生菌复合菌株、益生元",
    ingredientsEN: "Probiotic blend, prebiotics",
    ingredientsBM: "Campuran probiotik, prebiotik",
    howToCN: "每日1次，饭后或睡前均可。",
    howToEN: "Once daily after meals or before bed.",
    howToBM: "Sekali sehari selepas makan atau sebelum tidur.",
    forWhoCN: "饮食不规律、希望日常维持肠道状态人群。",
    forWhoEN: "For irregular diets or maintaining gut balance.",
    forWhoBM: "Untuk diet tidak teratur atau kekalkan kesihatan usus.",
    image: "/images/RITAVA_Ad_4.png",
  },
  {
    sku: "SG05",
    slug: "superfood-powder",
    category: "现金流",
    categoryEN: "Subscription",
    categoryBM: "Langganan",
    nameCN: "超级食物粉（订阅主力）",
    nameEN: "Super Greens (Subscription Core)",
    nameBM: "Super Greens (Teras Langganan)",
    priceMYR: 218,
    priceSGD: 65,
    role: "订阅 / 稳定现金流",
    roleEN: "Subscription / Core",
    roleBM: "Langganan / Teras",
    heroCopy: "Daily greens, simplified—built for modern city rhythm.",
    heroCopyCN: "每天一杯绿粉，简单又高效。",
    heroCopyBM: "Hijau harian dipermudah untuk ritma bandar.",
    highlights: ["植物营养支持", "日常能量管理", "适合订阅补充"],
    highlightsEN: ["Plant nutrients", "Daily energy support", "Subscription friendly"],
    highlightsBM: ["Nutrien tumbuhan", "Sokongan tenaga harian", "Sesuai langganan"],
    ingredientsCN: "综合超级食物粉（如小麦草/螺旋藻/辣木等）",
    ingredientsEN: "Superfood blend (wheatgrass, spirulina, moringa, etc.)",
    ingredientsBM: "Campuran superfood (wheatgrass, spirulina, moringa, dll.)",
    howToCN: "每日1次，1勺+水/奶/酸奶，早餐或运动后更佳。",
    howToEN: "Once daily. Mix 1 scoop with water/milk/yogurt.",
    howToBM: "Sekali sehari. Campur 1 sudu dengan air/susu/yogurt.",
    forWhoCN: "忙碌、少吃蔬菜、想提升日常状态的人群。",
    forWhoEN: "For busy lifestyles or low veggie intake.",
    forWhoBM: "Untuk gaya hidup sibuk atau kurang sayur.",
    image: "/images/RITAVA_Ad_5.png",
  },
  {
    sku: "TE06",
    slug: "tea-set",
    category: "现金流",
    categoryEN: "Repeat Buy",
    categoryBM: "Ulangan",
    nameCN: "早晚茶组合（复购款）",
    nameEN: "AM–PM Tea Set (Repeat Buy)",
    nameBM: "Set Teh Pagi–Malam",
    priceMYR: 168,
    priceSGD: 49,
    role: "复购 / 日常节律",
    roleEN: "Repeat / Daily rhythm",
    roleBM: "Ulangan / Ritma harian",
    heroCopy: "Morning cleanse. Evening balance. A rhythm you can keep.",
    heroCopyCN: "晨间轻盈，夜晚平衡。",
    heroCopyBM: "Pagi menyegar, malam seimbang.",
    highlights: ["草本配方", "日常节律支持", "轻松坚持"],
    highlightsEN: ["Herbal blend", "Daily rhythm support", "Easy to maintain"],
    highlightsBM: ["Campuran herba", "Sokongan ritma harian", "Mudah konsisten"],
    ingredientsCN: "草本茶复配",
    ingredientsEN: "Herbal tea blend",
    ingredientsBM: "Campuran teh herba",
    howToCN: "早茶：早餐后；晚茶：晚餐后或睡前2小时。",
    howToEN: "Morning tea after breakfast; evening tea after dinner or 2h before bed.",
    howToBM: "Teh pagi selepas sarapan; teh malam selepas makan malam atau 2 jam sebelum tidur.",
    forWhoCN: "希望建立规律作息与轻盈感的人群。",
    forWhoEN: "For those building a steady daily rhythm.",
    forWhoBM: "Untuk yang mahu rutin harian lebih teratur.",
    image: "/images/RITAVA_Ad_6.png",
  },
];

const BUNDLES = [
  {
    nameCN: "Glow Ritual 套餐",
    nameEN: "Glow Ritual Bundle",
    nameBM: "Pakej Glow Ritual",
    includes: ["海洋胶原蛋白", "胶原咖啡"],
    includesEN: ["Marine Collagen+", "Ritual Coffee"],
    includesBM: ["Kolagen Marin+", "Kopi Ritual"],
    copy: "一个是核心补充，一个是低门槛习惯，让“坚持”更容易发生。",
    copyEN: "A core supplement plus an easy daily habit to stay consistent.",
    copyBM: "Suplemen teras + tabiat harian yang mudah untuk konsisten.",
    tag: "利润最大化",
    tagEN: "Best Margin",
    tagBM: "Margin Terbaik",
  },
  {
    nameCN: "Gut Balance 套餐",
    nameEN: "Gut Balance Bundle",
    nameBM: "Pakej Gut Balance",
    includes: ["益生菌", "超级食物粉"],
    includesEN: ["Daily Balance", "Superfood Greens"],
    includesBM: ["Keseimbangan Harian", "Superfood Greens"],
    copy: "日常饮食不规律？从轻量的日常支持开始。",
    copyEN: "For irregular routines, start with light daily support.",
    copyBM: "Untuk rutin tidak teratur, mula dengan sokongan ringan.",
    tag: "订阅友好",
    tagEN: "Subscription Friendly",
    tagBM: "Mesra Langganan",
  },
  {
    nameCN: "Daily Rhythm 套餐",
    nameEN: "Daily Rhythm Bundle",
    nameBM: "Pakej Daily Rhythm",
    includes: ["早晚茶组合", "益生菌"],
    includesEN: ["AM–PM Tea Set", "Daily Balance"],
    includesBM: ["Set Teh Pagi–Malam", "Keseimbangan Harian"],
    copy: "早晚节律 + 日常维持，适合做长期计划。",
    copyEN: "Morning + evening rhythm for long-term consistency.",
    copyBM: "Ritma pagi + malam untuk konsisten jangka panjang.",
    tag: "复购提升",
    tagEN: "Repeat Boost",
    tagBM: "Ulangan Tinggi",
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
  const requestHeaders = headers();
  const headerCountry =
    requestHeaders.get("x-country") ||
    requestHeaders.get("cf-ipcountry") ||
    requestHeaders.get("x-vercel-ip-country");
  const currency = headerCountry?.toUpperCase() === "SG" ? "SGD" : "MYR";

  const isCn = lang === "cn";
  const isBm = lang === "bm";

  return (
    <div style={{ padding: "40px 0" }}>
      <section
        className="hero-section"
        style={{
          backgroundImage: "linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.55)), url(/images/RITAVA_Ad_6.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
          borderRadius: "24px"
        }}
      >
        <div style={{ maxWidth: "780px", margin: "0 auto", textAlign: "center" }}>
          <h1>{t.heroH1}</h1>
          <p className="muted" style={{ fontSize: "1.2rem", marginBottom: "32px" }}>
            {t.heroSub}
          </p>
          <div style={{ display: "flex", justifyContent: "center", gap: "16px", flexWrap: "wrap" }}>
            <Link href={`/${locale}/product/marine-collagen`} className="button">
              {t.ctaShop}
            </Link>
            <Link href={`/${locale}/subscription`} className="button secondary">
              {t.ctaSubscribe}
            </Link>
          </div>
          <DragLogs lines={t.labels.logs} />
          <p className="muted" style={{ fontSize: "0.8rem", marginTop: "24px" }}>
            {t.sections.compliance}
          </p>
        </div>
      </section>

      {/* PRODUCTS GRID */}
      <section id="lineup" className="section">
        <h2 className="section-title">{t.sections.lineup}</h2>
        <div style={{ display: "grid", gap: "28px", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))" }}>
          {PRODUCTS.map((p) => {
            const name = isCn ? p.nameCN : isBm ? p.nameBM : p.nameEN;
            const heroCopy = isCn ? p.heroCopyCN : isBm ? p.heroCopyBM : p.heroCopy;
            const highlights = isCn ? p.highlights : isBm ? p.highlightsBM : p.highlightsEN;
            const ingredients = isCn ? p.ingredientsCN : isBm ? p.ingredientsBM : p.ingredientsEN;
            const howTo = isCn ? p.howToCN : isBm ? p.howToBM : p.howToEN;
            const forWho = isCn ? p.forWhoCN : isBm ? p.forWhoBM : p.forWhoEN;
            const price = currency === "SGD" ? p.priceSGD : p.priceMYR;

            return (
              <article key={p.sku} className="card">
                <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                  <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
                    <div style={{ position: "relative", width: "96px", height: "96px", borderRadius: "12px", overflow: "hidden", background: "#111", border: "1px solid #222", flexShrink: 0 }}>
                      <Image
                        src={p.image}
                        alt={name}
                        fill
                        style={{ objectFit: "cover" }}
                      />
                    </div>
                    <div style={{ flex: 1 }}>
                      <h3 style={{ margin: "6px 0 0" }}>{name}</h3>
                      <p className="muted" style={{ marginTop: "6px" }}>
                        {heroCopy}
                      </p>
                    </div>
                  </div>

                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    {highlights.map((h) => (
                      <span key={h} style={{ fontSize: "12px", border: "1px solid #2a2a2a", padding: "4px 10px", borderRadius: "999px" }}>
                        {h}
                      </span>
                    ))}
                  </div>

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderTop: "1px solid #222", paddingTop: "12px" }}>
                    <div style={{ fontSize: "14px" }}>
                      <span>{currency} {price}</span>
                    </div>
                    <div style={{ display: "flex", gap: "8px" }}>
                      <Link href={`/${locale}/product/${p.slug}`} className="button secondary" style={{ padding: "8px 16px", fontSize: "12px" }}>
                        {t.labels.details}
                      </Link>
                      <Link href={`/${locale}/product/${p.slug}`} className="button" style={{ padding: "8px 16px", fontSize: "12px" }}>
                        {t.labels.buy}
                      </Link>
                    </div>
                  </div>
                </div>

                <div style={{ display: "grid", gap: "12px", marginTop: "16px", borderTop: "1px solid #222", paddingTop: "16px", fontSize: "13px", color: "#bdbdbd" }}>
                  <div>
                    <strong style={{ color: "#f5f5f5", display: "block", marginBottom: "4px" }}>{t.labels.ingredients}</strong>
                    {ingredients}
                  </div>
                  <div>
                    <strong style={{ color: "#f5f5f5", display: "block", marginBottom: "4px" }}>{t.labels.howTo}</strong>
                    {howTo}
                  </div>
                  <div>
                    <strong style={{ color: "#f5f5f5", display: "block", marginBottom: "4px" }}>{t.labels.bestFor}</strong>
                    {forWho}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* BUNDLES */}
      <section id="bundles" className="section">
        <h2 className="section-title">{t.sections.bundles}</h2>
        <div style={{ display: "grid", gap: "24px", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
          {BUNDLES.map((b) => {
            const name = isCn ? b.nameCN : isBm ? b.nameBM : b.nameEN;
            const copy = isCn ? b.copy : isBm ? b.copyBM : b.copyEN;
            const tag = isCn ? b.tag : isBm ? b.tagBM : b.tagEN;
            const includes = isCn ? b.includes : isBm ? b.includesBM : b.includesEN;

            return (
              <div key={name} className="card">
                <div style={{ fontSize: "11px", color: "#0a0a0a", background: "var(--color-gold)", display: "inline-block", padding: "4px 8px", marginBottom: "12px", fontWeight: 700 }}>
                  {tag}
                </div>
                <h3 style={{ marginTop: 0 }}>{name}</h3>
                <p className="muted" style={{ marginBottom: "16px" }}>
                  {copy}
                </p>
                <ul style={{ listStyle: "none", padding: 0, margin: "0 0 20px", borderTop: "1px solid #222", paddingTop: "12px" }}>
                  {includes.map((item) => (
                    <li key={item} style={{ marginBottom: "6px" }}>
                      <span style={{ color: "var(--color-gold)", marginRight: "6px" }}>✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link href={`/${locale}/subscription`} className="button" style={{ width: "100%", justifyContent: "center" }}>
                  {t.labels.bundleCta}
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQ */}
      <section className="section" style={{ maxWidth: "860px", margin: "0 auto" }}>
        <h2 className="section-title">{t.sections.faq}</h2>
        <div style={{ display: "grid", gap: "16px" }}>
          {(lang === "cn"
            ? [
                ["多久能感受到变化？", "多数用户在持续使用 4-8 周后感到状态改善。"],
                ["可以和咖啡一起喝吗？", "大多数配方可与日常饮品搭配。"],
                ["孕期/哺乳期可以用吗？", "建议先咨询专业人士，并按标签说明使用。"],
                ["订阅如何取消？", "订阅支持随时暂停或取消。"]
              ]
            : lang === "bm"
              ? [
                  ["Berapa lama untuk nampak hasil?", "Kebanyakan pelanggan merasai perubahan selepas 4-8 minggu penggunaan konsisten."],
                  ["Boleh bancuh dengan kopi?", "Kebanyakan formulasi sesuai dengan minuman harian."],
                  ["Selamat untuk hamil/menyusu?", "Sila rujuk profesional dan ikut label."],
                  ["Bagaimana batalkan langganan?", "Langganan boleh dijeda atau dibatalkan bila-bila masa."]
                ]
              : [
                  ["How long until results?", "Most customers feel improvements within 4-8 weeks of consistent use."],
                  ["Can I mix it with coffee?", "Most formulas pair well with everyday beverages."],
                  ["Is it safe during pregnancy?", "Please consult a professional and follow the label guidance."],
                  ["How do I cancel a subscription?", "You can pause or cancel anytime."]
                ]
          ).map(([q, a], i) => (
            <div key={i} className="card">
              <h4 style={{ marginTop: 0 }}>{q}</h4>
              <p className="muted">{a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
