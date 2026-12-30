/**
 * Search-result copy for the English version of the posts (/en/blog/<slug>).
 *
 * Headlines and excerpts are written for the page and often run past what
 * Google shows, so posts whose English title exceeds 60 characters or whose
 * excerpt exceeds 160 get a shorter version here. The H1 and the listing cards
 * keep the original text. A post without an entry uses its own title/excerpt.
 *
 * Limits: title 60 characters, description 160. src/lib/blog-seo-en.test.ts
 * enforces them for every post, so a new long headline needs an entry.
 */
export const BLOG_SEO_EN: Record<string, { title?: string; description?: string }> = {
  "escalar-presupuesto-google-ads": {
    title: "How to Scale a Google Ads Budget Without Raising CPA",
    description: "Doubling the budget rarely doubles customers. How to tell if your account has room to grow, what the last customer really costs and where to add volume first.",
  },
  "equipo-ventas-no-cierra-leads": {
    title: "Sales Team Not Closing Leads? Ads vs. Follow-Up",
    description: "Marketing says the leads are good, sales says they are junk. Four tests that settle it with data, plus what to fix in the ads and what to fix in the process.",
  },
  "dejar-de-depender-de-referidos-b2b": {
    title: "B2B: How to Stop Depending on Referrals",
    description: "Referrals bring good customers but you cannot schedule them. How B2B buyers research now, how to build a website that filters, and how to measure the result.",
  },
  "cuando-invertir-sistema-web-a-medida": {
    title: "When to Replace Spreadsheets With a Custom System",
    description: "Signs your shared spreadsheet is costing you money, how to calculate how much, and when an off-the-shelf tool beats a custom system. What to prepare first.",
  },
  "conseguir-clientes-eeuu-desde-mexico": {
    title: "How to Win US Clients From Mexico: Website and Payments",
    description: "Selling services to the US takes more than a translated website: language structure, how to charge and invoice, the tax form they ask for and trust signals.",
  },
  "como-ser-proveedor-de-una-maquiladora": {
    title: "How to Become a Maquiladora Supplier in Baja California",
    description: "What procurement checks before the first purchase order: REPSE, compliance opinions, certifications, insurance and an audit, and in what order.",
  },
  "hoja-de-capacidades-industrial": {
    title: "Industrial Capabilities Sheet: What to Include",
    description: "Before sending an RFQ, buyers check whether you can make the part. What a capabilities sheet or line card needs, what to leave out and why to publish it.",
  },
  "video-dron-plantas-industriales-b2b": {
    title: "Drone Video for Industrial Plants: A B2B Sales Guide",
    description: "What to film to prove capability, what cannot be filmed, how to coordinate safety and permits, and where to use the footage to shorten a B2B sales cycle.",
  },
  "automatizar-citas-ia-clinicas-laboratorios": {
    title: "How to Automate Appointments at Clinics and Labs",
    description: "In a busy clinic the bottleneck is the front desk. What to automate, what to leave to people, what WhatsApp messages cost and what Mexico's data law requires.",
  },
  "filtrar-pacientes-turismo-medico-alto-ticket": {
    title: "Medical Tourism: How to Filter Price Shoppers",
    description: "Medical tourism in Tijuana changed. How to stop competing on price, prequalify US patients before WhatsApp and build the trust they need to cross the border.",
  },
  "marketing-clinicas-especialidad-cofepris": {
    title: "Clinic Advertising in Mexico: COFEPRIS Rules and Fines",
    description: "What Mexico's General Health Law requires in every clinic ad, when you need a notice and when a permit, what the fines cost and how to grow within the rules.",
  },
  "generar-clientes-contratistas-energia-solar": {
    title: "Commercial Solar Leads: Filter Before the Site Visit",
    description: "The expensive lead is the one that sends an engineer to a visit that never closes. What to ask in the form and how to use the CFE tariff as a filter.",
  },
  "marketing-vinicolas-hoteles-valle-guadalupe": {
    title: "Valle de Guadalupe Winery and Hotel Marketing",
    description: "Fewer visitors, but more spending per person. How wineries, boutique hotels and venues can sell tastings, lodging and events directly to California visitors.",
  },
  "marketing-digital-despachos-corporativos": {
    title: "Digital Marketing for Law and Accounting Firms",
    description: "How corporate law, notary and accounting firms win clients online without looking cheap: what to publish, how to filter inquiries and how to stay confidential.",
  },
  "como-empezar-marketing-negocio-90-dias": {
    title: "How to Start Marketing Your Business: First 90 Days",
    description: "Opening every network and paying for ads on day one burns money. The order that works for a business starting out in 2027, month by month, with costs.",
  },
  "cuanto-cuesta-lanzar-negocio-digital-mexico": {
    title: "Cost to Launch a Digital Business in Mexico in 2027",
    description: "Incorporation, SAT registration, domain, website, card payments and first ads: what is free, what costs money, how much, and the costs most budgets leave out.",
  },
  "donde-invertir-primeros-10-mil-marketing": {
    title: "Where to Spend Your First 10,000 Pesos of Marketing",
    description: "Website, Google Maps or Instagram? How to decide based on how customers look for you, with three budget splits and what to do for free before spending a peso.",
  },
  "dejar-de-vender-solo-por-whatsapp-instagram": {
    title: "How to Stop Selling Only on WhatsApp and Instagram",
    description: "Lost orders, restricted accounts, one phone nobody else can answer. The risks of selling only on platforms you do not own, and how to add your own channel.",
  },
  "como-vender-en-la-cuesta-de-enero": {
    title: "January Sales Slump: How to Sell Without Discounts",
    description: "Customers think twice about every purchase in January. What the sales data says, who still has budget that month, and tactics that protect your margin.",
  },
  "resico-5-millones-mejoras-digitales": {
    title: "RESICO's 5 Million Limit in 2027: What to Organize",
    description: "Mexico's 2027 tax package gives RESICO individuals more room, but the SAT can change your regime. Why monthly numbers matter and which systems help.",
  },
  "como-auditar-tu-agencia-de-marketing": {
    title: "How to Audit Your Marketing Agency in 15 Minutes",
    description: "Who owns your accounts, what gets reported, how ad spend is billed and whether tracking is reliable. A review you can do yourself, plus when to switch.",
  },
  "marketing-enero-gimnasios-clinicas-retencion": {
    title: "January Marketing for Gyms and Clinics: Retention Plan",
    description: "January fills gyms, nutrition practices and aesthetic clinics; February empties them. What research says about resolutions and how to keep them until April.",
  },
  "que-es-geo-aparecer-en-ia": {
    title: "What Is GEO? How to Get AI to Mention Your Business",
    description: "Generative Engine Optimization explained: what the original study found about showing up in ChatGPT and Google answers, how it differs from SEO and what to do.",
  },
  "agentes-ia-whatsapp-costos-reales-mexico": {
    title: "WhatsApp AI Agents in Mexico: Real Costs in 2027",
    description: "An AI agent on WhatsApp has four costs: Meta's messages, the platform, the AI model and human time. How to calculate them and tell whether the agent pays off.",
  },
  "calendario-contenido-negocios-locales": {
    title: "2027 Content Calendar for Local Businesses in Mexico",
    description: "What to post each month without improvising: content pillars, a realistic rhythm, batch production and the 2027 dates that matter in Mexico and Baja California.",
  },
  "automatizacion-para-negocios-pequenos": {
    title: "Small Business Automation: 7 Tasks to Stop Doing",
    description: "Seven repetitive tasks almost any small business can automate without an expensive system: which tool to use, how much effort it takes and where to start.",
  },
  "ritmo-de-ventas-desarrollo-inmobiliario": {
    title: "Real Estate Developments: Keep Selling After Launch",
    description: "The launch sells fast, then sales stall. How to measure absorption, step prices, manage the remaining inventory and reactivate sales mid-project.",
  },
  "presencia-digital-licitaciones-b2b": {
    title: "Tenders in Mexico: Get Your Digital Presence Ready",
    description: "Bid committees look up your company online. What changed under Mexico's new procurement law and what to have ready so your business is not ruled out.",
  },
  "dashboard-rentabilidad-cac-ltv-directores": {
    title: "CAC, LTV and Payback: A Marketing Dashboard for Directors",
    description: "Directors want to know if the money comes back. How to calculate acquisition cost by channel, customer value and payback time, with worked examples.",
  },
  "tap-to-pay-iphone-mexico": {
    title: "Tap to Pay on iPhone in Mexico: Costs and Limits",
    description: "Take card payments in Mexico with just an iPhone. What it costs, which platforms offer it, the transaction ceiling and which customers you still cannot charge.",
  },
  "cuanto-cobra-realmente-una-terminal": {
    description: "The advertised percentage is not what leaves your account. How IVA and fixed charges add up, with the math and the point where the cheapest provider changes.",
  },
  "terminal-fisica-o-cobrar-con-el-celular": {
    description: "Charging with your phone needs no hardware, but it has a ceiling per charge and prints nothing. How to decide, worked through with published prices and limits.",
  },
  "cuando-te-depositan-el-dinero-de-tus-ventas": {
    title: "When Do Card Sales Reach Your Account in Mexico?",
    description: "Payout speed is a priced product. What each provider in Mexico publishes, why one business day can mean five, and how to work out what the wait costs you.",
  },
  "cuanto-cuestan-los-meses-sin-intereses": {
    description: "No interest for the customer, not for you. Published rates run from 8.92% at three months to 30.73% at twenty-four, enough to erase a 30% gross margin.",
  },
  "paquete-fiscal-2027-que-cambia": {
    title: "Mexico's 2027 Tax Package: What Changes for Business",
    description: "RESICO's ceiling rises to five million pesos, rates do not move and the Federal Tax Code was not touched. What Mexico's 2027 reform means for your business.",
  },
  "materialidad-fiscal-cfdi-no-basta": {
    title: "Tax Materiality in Mexico: A CFDI Is Not Enough",
    description: "Article 29-A of Mexico's tax code requires each invoice to cover a real operation and gives you five business days to prove it. The procedure, by deadline.",
  },
  "requisitos-profeco-promociones": {
    title: "Profeco Rules for Promotions in Mexico",
    description: "You do not need a permit to run a promotion in Mexico, but you must state conditions and a duration or volume. The articles, 2026 fines and subscription rule.",
  },
  "requisitos-legales-tienda-en-linea": {
    description: "Three authorities regulate online stores in Mexico, and one changed in 2025. The articles that apply, what must be visible on the page and the deadlines.",
  },
  "google-ads-vs-meta-ads": {
    description: "Google Ads captures existing demand; Meta Ads creates it. How to decide which platform deserves your budget first, based on sales cycle and buyer intent.",
  },
  "guia-google-ads": {
    description: "Google Ads explained: campaign types, budget, measuring with GA4 and the mistakes that burn the most money, with real benchmarks from Baja California.",
  },
  "guia-marketing-medico": {
    description: "Medical and dental marketing in Mexico: local patients, US patient acquisition, reputation, campaigns and compliance, with cases from Baja California.",
  },
  "como-atraer-pacientes-de-estados-unidos": {
    description: "How Tijuana dental and medical clinics attract patients from California and Arizona: trust signals, bilingual content and campaigns that convert.",
  },
  "optimizar-google-business-profile": {
    description: "The exact sequence: verify, complete every field, add real photos weekly, build a review system, post updates and keep your contact details consistent.",
  },
  "cuanto-invertir-en-marketing-digital": {
    title: "Digital Marketing Budget for Small Businesses in Mexico",
  },
  "landing-page-vs-pagina-web": {
    description: "A landing page turns one campaign's traffic into one action; a website represents your whole business. When to use each and why mixing them up costs you.",
  },
  "guia-meta-ads": {
    description: "What Meta Ads needs to work: targeting, creative, Pixel and CAPI, budget logic, and the mistakes that quietly burn spend on Facebook and Instagram.",
  },
  "facebook-ads-o-instagram-ads": {
    title: "Facebook Ads or Instagram Ads: Which Should You Use?",
    description: "Facebook and Instagram share an ad platform, but not the same audience or content style. How to decide where to put your advertising budget first.",
  },
  "que-es-el-pixel-de-meta": {
    title: "Meta Pixel and CAPI: What They Are and Why You Need Both",
    description: "The Meta Pixel and the Conversions API tell the algorithm who actually converted. What each one does and why campaigns measure poorly without them.",
  },
  "guia-video-marketing": {
    description: "How professional video, photography and drone work fit a marketing strategy: what each format is for, what it costs and when it is worth the investment.",
  },
  "cuanto-cuesta-un-video-corporativo": {
    title: "Corporate Video Cost in Mexico: 2026 Prices",
    description: "A single-location corporate video with drone starts around $4,500 MXN; multi-location productions run into the tens of thousands. What moves the price.",
  },
  "regulacion-de-drones-en-mexico": {
    description: "What commercial drone rules in Mexico cover: AFAC oversight, restricted zones near airports, and how to confirm permits before the day of the shoot.",
  },
  "agencia-google-ads-o-hacerlo-yo": {
    description: "Running Google Ads yourself is possible. Whether you should depends less on how complex the platform is and more on what your time is worth elsewhere.",
  },
  "que-es-remarketing": {
    description: "Remarketing shows ads to people who already visited your site. Why it usually costs less per result than cold traffic, and which tags you need to run it.",
  },
  "guia-diseno-web": {
    description: "What a website needs to work as a business asset: which tier fits your stage, real timelines, what drives cost and the mistakes that cost you leads.",
  },
  "errores-de-diseno-web": {
    description: "Five measurable web design mistakes: a CTA that appears once, copy that opens with company history, untested mobile forms, competing CTAs and no tracking.",
  },
  "velocidad-de-carga-pagina-web": {
    description: "Slow pages lose visitors before they see your offer. What Google's research says about load time and bounce rate, and the 2.5-second LCP bar to aim for.",
  },
  "que-es-hosting": {
    description: "Hosting keeps your website online and accessible. What matters when choosing one in Mexico, and what a $50 MXN per month plan usually cannot handle.",
  },
  "como-elegir-un-dominio": {
    description: "A .mx domain runs $200 to $400 MXN a year and a .com about $250 to $450. How to choose a name, and why registering both is cheap protection for your brand.",
  },
  "cuando-redisenar-pagina-web": {
    description: "Eight measurable signs it is time to redesign your website, from a PageSpeed score under 50 to a climbing bounce rate or a site that fails on mobile.",
  },
  "guia-automatizacion-ia": {
    description: "What automation fixes in a small business: capturing every lead, following up on time and letting AI handle varied conversations. Where to start, what to skip.",
  },
  "que-es-un-crm": {
    description: "A CRM records everyone who showed interest and what happens next. What it replaces, when a spreadsheet is still fine and how to pick without overbuying.",
  },
  "whatsapp-business-api": {
    title: "WhatsApp Business API in Mexico: A Practical Guide",
  },
  "que-automatizar-en-mi-negocio": {
    description: "How to decide what deserves automating: how often it repeats, what a mistake costs and whether the process is defined. Plus tasks that are a bad idea.",
  },
  "guia-landing-pages": {
    description: "What a landing page is for, the structure that converts, how to write the copy and how to test changes without fooling yourself. Lower your cost per lead.",
  },
  "como-conseguir-resenas-google-medicos": {
    title: "Google Reviews for Doctors: How to Ask Within the Rules",
  },
  "google-ads-para-medicos-restricciones": {
    title: "Google Ads for Doctors: Restrictions That Stop Clinics",
    description: "Most clinics do not need Google's healthcare certification. The policy that really stops their campaigns, and the Mexican regulation few apply to ad copy.",
  },
  "eeat-contenido-medico": {
    title: "E-E-A-T for Medical Content: What Google Expects",
    description: "Google holds health pages to a stricter standard. The signals that satisfy it overlap almost exactly with what Mexican law already requires you to publish.",
  },
  "whatsapp-para-clinicas": {
    title: "WhatsApp for Clinics: Booking and Patient Data",
  },
  "cuanto-invertir-en-marketing-medico": {
    description: "The percentage-of-revenue rule is guesswork applied to your clinic. The arithmetic that produces a defensible marketing budget from your own figures.",
  },
  "como-evalua-google-a-tu-negocio": {
    title: "How Google Evaluates Your Business in 2026",
    description: "Google compares you with everyone else, search by search. The signals it uses in Maps, regular results and AI Overviews, and a 30-minute check to run today.",
  },
  "como-recomienda-chatgpt-a-tu-negocio": {
    description: "What decides whether ChatGPT names your business, what OpenAI confirms, what nobody can sell you and how to measure whether you are being recommended.",
  },
  "mejor-punto-de-venta-mexico": {
    title: "Best POS System in Mexico in 2026: Top 3 Compared",
    description: "Loyverse, eleventa and Soft Restaurant compared with real 2026 prices for small businesses in Mexico, and when a custom point of sale is the better choice.",
  },
  "negocio-exitoso-necesita-modernizarse": {
    title: "Does a Successful Business Need to Modernize?",
    description: "Your next customers look for you on their phone first. What the data says, what to modernize without breaking what works and why it matters for succession.",
  },
  "menu-qr-para-restaurante": {
    title: "QR Code Menus for Restaurants: How to Sell More",
    description: "Most diners still prefer a printed menu. When a QR menu helps, why a PDF wastes it, and how to use it for ads, live stock and an email list of your guests.",
  },
  "reservas-directas-hotel": {
    title: "Hotel Direct Bookings: Depend Less on Booking and Airbnb",
    description: "Booking and Airbnb fill rooms but charge commission on every stay, even repeat guests. How to use them as a shop window and win the next booking yourself.",
  },
  "reservas-directas-tours": {
    title: "Viator, GetYourGuide or Direct Tour Bookings?",
    description: "Use tour platforms for what they do well, stop losing travelers who write at 10 p.m. and sell more tours from your own website without the commission.",
  },
  "citas-que-no-llegan-salon": {
    title: "How to Reduce No-Shows at Your Salon, Spa or Barbershop",
    description: "Most no-shows come from forgetting and friction, not bad faith. What the evidence says about reminders, when to ask for a deposit and how to run your calendar.",
  },
  "constructora-cotiza-mucho-cierra-poco": {
    title: "Why Your Construction Company Quotes a Lot, Closes Little",
    description: "Many construction quotes are lost to slow replies, unqualified requests, unclear documents and missing follow-up, not price. How to fix each one.",
  },
  "buen-fin-para-negocios": {
    title: "Buen Fin 2026: How to Sell More and Protect Your Margin",
    description: "How to build a Buen Fin offer that leaves a profit, stay on the right side of Profeco and keep customers after the weekend of November 13 to 17, 2026.",
  },
  "apps-de-delivery-comisiones-restaurante": {
    title: "DiDi Food vs Uber Eats vs Rappi: Fees Compared",
    description: "Which delivery app came out cheapest for customers in a real test, what each one charges restaurants in commission and how to sell without paying one.",
  },
  "posadas-y-cenas-de-fin-de-ano-restaurante": {
    title: "Christmas Group Bookings: Fill Your Restaurant in December",
    description: "December is when groups book. How to prepare packages, a page that sells them and a deposit process that reduces cancellations before your competitors do.",
  },
  "cuanto-cuesta-un-branding-en-mexico": {
    title: "How Much Does Branding Cost in Mexico? 2026 Prices",
    description: "From a $1,500 MXN logo to a $120,000 branding project: what each level includes, the trademark registration few budget for and how to compare quotes.",
  },
  "cuanto-cuesta-una-tienda-en-linea-en-mexico": {
    title: "How Much Does an Online Store Cost in Mexico?",
    description: "What Tiendanube, Shopify, WooCommerce and a custom store cost in Mexico, the per-sale fees that grow with you and the costs almost nobody budgets for.",
  },
  "resenas-google-restaurante": {
    title: "How to Get More Google Reviews for Your Restaurant",
    description: "Why reviews weigh so much, what Google prohibits (including a free dessert for a review), how to ask at the right moment and how to answer the bad ones.",
  },
  "marketing-digital-para-broker-inmobiliario": {
    title: "Digital Marketing for Real Estate Agents, in Stages",
    description: "Start with your phone and a microphone, then consistent content, your brand, ads and finally professionals. A staged path for agents that wastes no money.",
  },
  "anuncios-en-chatgpt": {
    title: "ChatGPT Ads in Mexico: Who Should Use Them",
    description: "ChatGPT ads in Mexico only reach users on the free and Go plans. Which businesses can benefit, which should wait and why being recommended is worth more.",
  },
  "tiktok-ads-para-negocios": {
    title: "TikTok Ads: Do They Work for Your Business?",
    description: "TikTok reaches almost every adult in Mexico, but reach is not your market. Which businesses benefit, which should not spend there and what it costs to start.",
  },
  "marketing-industrial-tijuana": {
    title: "Industrial Marketing in Tijuana: What Works",
    description: "Why a technical bilingual website, specific Google searches, LinkedIn and plant video work for maquiladoras, shipyards and manufacturers in Tijuana.",
  },
  "donde-anunciarte-segun-tu-giro": {
    title: "Where to Advertise Your Business, by Industry",
    description: "Google, Meta, TikTok, LinkedIn or ChatGPT? It depends on your ticket and how customers find you. A guide for clinics, restaurants, real estate and industry.",
  },
  "responder-rapido-a-tus-leads": {
    title: "Lead Response Time: How to Reply Within the Hour",
    description: "Businesses pay for ads, then answer the next day. Why the first hour matters and how alerts, automatic replies and a clear owner help you respond fast.",
  },
  "vender-a-compradores-extranjeros-baja-california": {
    title: "Selling Baja Real Estate to US and Canadian Buyers",
    description: "Foreign buyers research from far away and do not understand the bank trust. How to explain it, build a real English website and advertise where they live.",
  },
  "mercado-inmobiliario-baja-california-los-cabos": {
    title: "Baja California and Los Cabos Real Estate: The Data",
    description: "Both Bajas have some of Mexico's most expensive homes, but not everything grows the same way. What the data says and what it means for how you sell property.",
  },
  "como-lanzar-una-preventa-inmobiliaria": {
    description: "A pre-sale is won before sales open: materials ready, a waiting list, a launch week with momentum and construction progress as content. A step-by-step plan.",
  },
  "como-conseguir-propiedades-en-exclusiva": {
    description: "Sellers tend to choose an agent they already know. How to become that agent: work an area, build a page for owners, show a plan and stay close to clients.",
  },
  "empleos-que-la-ia-puede-reemplazar-mexico": {
    title: "Jobs Most Exposed to AI in Mexico Heading Into 2027",
    description: "Which occupations AI can already do part of in Mexico, with charts, why exposure is not the same as losing your job and what to do if you work in one.",
  },
  "estafas-con-ia-clonacion-de-voz": {
    title: "AI Voice Cloning Scams on WhatsApp: How to Spot Them",
    description: "A voice note from your son, a call from your boss, a celebrity video: AI can fake them all. How these scams work and how to protect your family and business.",
  },
  "chatgpt-gemini-o-claude": {
    description: "What the three best-known AI assistants have in common, what sets each apart, the ones already in WhatsApp and Office, and a 30-minute test to choose yours.",
  },
  "es-seguro-usar-chatgpt-con-datos-de-tu-negocio": {
    title: "Is It Safe to Use ChatGPT With Customer Data?",
    description: "What happens to the data your team pastes into AI, what should never go in, what Mexico's new privacy law changes and a one-page policy you can use.",
  },
  "que-estudiar-en-la-era-de-la-ia": {
    title: "What to Study in the Age of AI: Careers and Skills",
    description: "What employers say they will need by 2030, the best-paid careers in Mexico, why trades are less exposed and how to combine any degree with technology.",
  },
  "como-saber-si-una-imagen-es-ia": {
    description: "The visual clues that still help, why context matters more than pixels, the labels some platforms use and why automatic AI detectors are not reliable.",
  },
  "agentes-de-ia-para-negocios": {
    title: "AI Agents for Business: What They Do and Where They Fail",
    description: "What an AI agent really is, how it differs from a chatbot, examples for small businesses, what Gartner predicts and how to start without wasting money.",
  },
  "chatgpt-dots-que-son": {
    title: "ChatGPT Dots: What They Are and What They Cost",
    description: "OpenAI's dots are agents with their own cloud computer. What they can do, which plans include them, how you control them and if they suit a business in Mexico.",
  },
  "claude-duet-que-es": {
    title: "Claude Duet: What Anthropic's Proactive Agent Does",
    description: "Duet reviews your email and calendar, flags what needs attention and keeps working while you are away. How it asks permission, what it costs and its limits.",
  },
  "meta-muse-que-es": {
    title: "Meta Muse: What Meta's AI Agent Does and Costs",
    description: "Muse buys, returns, negotiates bills and books appointments for you. What it costs, what Meta promises on privacy, why Amazon blocked it and what it means.",
  },
  "seo-avanzado-herramientas-y-auditoria": {
    title: "Advanced SEO: Tools and a 60-Minute Site Audit",
    description: "Read Search Console like a professional, understand Core Web Vitals, crawl your site like Google and run a step-by-step SEO audit you can finish today.",
  },
  "meta-ads-avanzado-pruebas-ab-reels-embudo": {
    title: "Advanced Meta Ads: A/B Tests, Reels and Funnels",
    description: "Why Meta campaigns fall apart after a week, how to build a full funnel, run an A/B test that proves something and read results without fooling yourself.",
  },
  "editar-videos-para-redes-como-pro": {
    title: "How to Edit Social Media Videos Like a Pro",
    description: "Which phones record in LOG, what frame rate to use, how to color with LUTs, how to open with a hook, and CapCut vs Premiere Pro vs DaVinci Resolve.",
  },
  "que-es-google-tag-manager": {
    title: "What Is Google Tag Manager and Which Tags Matter",
    description: "How tags, triggers and variables work, the eight tags that matter for a service business and how to set up a thank-you page that measures correctly.",
  },
  "eventos-de-meta-y-etiquetas-de-google": {
    title: "Meta Events vs Google Tags: Measure the Same Actions",
    description: "The 17 standard Meta Pixel events, their equivalents in GA4 and Google Ads, why you need the Conversions API and why the numbers never match exactly.",
  },
  "pinterest-para-negocios": {
    title: "Pinterest for Business in 2026: Which Industries Sell",
    description: "Pinterest works as a visual search engine, not a social network. How many people it reaches in Mexico, which industries it suits and how to start.",
  },
  "whatsapp-cobra-mensajes-de-servicio": {
    title: "WhatsApp Now Charges for Service Replies: Mexico Costs",
    description: "Since October 1, 2026, WhatsApp API replies are no longer free after the first 1,000 a month. Who it affects, what it costs in Mexico and how to control it.",
  },
  "google-ai-max-para-busqueda": {
    title: "Google AI Max for Search: What Changed in 2026",
    description: "Google switched on AI Max in thousands of Search campaigns. What it does, what independent analyses found, the local risks and a checklist for your account.",
  },
  "plan-de-marketing-2027": {
    title: "2027 Marketing Plan: Budget Split and Key Mexico Dates",
    description: "Build a plan that starts from the customers you need, not a budget figure. How to split the money, Mexico's 2027 calendar and five numbers to review monthly.",
  },
  "punto-de-venta-para-restaurantes": {
    title: "Best Restaurant POS in Mexico 2027: How to Choose",
    description: "Real prices of Soft Restaurant, Fudo, Alegra POS, Loyverse and Clip, which one fits a taquería, dining room or dark kitchen, and what to ask before signing.",
  },
  "punto-de-venta-para-tienda-de-abarrotes": {
    title: "Grocery Store POS in Mexico 2027: Options and Prices",
    description: "What eleventa, Pulpos, Alegra POS, Loyverse and Clip cost in the first year, desktop versus cloud, and what a small store in Mexico really needs from a POS.",
  },
  "punto-de-venta-para-cafeterias": {
    title: "Coffee Shop POS in Mexico 2027: Costs and Options",
    description: "What a coffee shop POS needs for the morning rush and cost per cup, what Loyverse, Fudo, Alegra POS and Clip cost, and which fits a cart, café or small chain.",
  },
  "costo-documentar-obra-con-dron": {
    title: "Construction Drone Monitoring Cost in Baja California",
    description: "What one drone visit or periodic tracking costs in Ensenada, Tijuana, Rosarito and Mexicali, what you receive, how often to fly and when you need a permit.",
  },
  "pedidos-por-whatsapp-punto-de-venta-restaurante": {
    title: "How to Connect WhatsApp Orders to Your Restaurant POS",
    description: "Three ways to receive WhatsApp orders, from the free app to a full integration, when an online menu is enough and what connecting them to your POS costs.",
  },
  "auditoria-google-ads-tijuana": {
    title: "Google Ads Audit in Tijuana: What It Includes",
    description: "The seven areas a Google Ads audit reviews, the border problem most templates miss, what you should receive at the end and a mini audit you can do today.",
  },
  "costo-por-cita-meta-ads-whatsapp": {
    title: "Meta Ads to WhatsApp: What a Real Appointment Costs",
    description: "Ads Manager shows cost per conversation, not per attended appointment. A worked example for Tijuana, the lever that lowers it most and how to measure each step.",
  },
  "agenda-en-linea-para-clinicas": {
    title: "Online Booking System for Clinics: What Moves the Quote",
    description: "The calendar is the cheapest part. How rules, reminders, languages, payments and patient data move the quote, and when a custom booking system pays off.",
  },
  "video-con-dron-hoteles-vinicolas-valle-de-guadalupe": {
    title: "Valle de Guadalupe Drone Video for Hotels and Wineries",
    description: "What to film at a hotel or winery, when to film in the Valle's calendar, what it costs and how to turn the footage into direct bookings. Shot list included.",
  },
  "web-bilingue-proveedor-industrial": {
    title: "Bilingual Website for Industrial Suppliers: US Quotes",
    description: "The pages a US technical buyer looks for before sending a drawing, how to write real English, a quote form that works and the trust signals that matter.",
  },
  "google-maps-no-llaman": {
    title: "On Google Maps but Nobody Calls? How to Fix It",
    description: "Showing up is not the problem; what happens before the call is. What customers see on their phone, the leak few measure and how to count your calls.",
  },
  "que-es-mcp-model-context-protocol": {
    title: "What Is MCP (Model Context Protocol)? A Business Guide",
    description: "MCP lets an AI assistant reach your calendar, CRM and inventory without a custom integration each time. What it is, who governs it and why it matters.",
  },
  "mcp-vs-api": {
    description: "An API is the door into your system; MCP tells an AI the door exists and how to open it. Why you do not choose between them, and when you need each one.",
  },
  "conectar-ia-sin-amarrarte-a-un-proveedor": {
    description: "You will change AI assistants. How to build the connection layer so switching vendors costs you a reconnection instead of rebuilding everything.",
  },
  "que-necesitas-para-conectar-ia-a-tus-sistemas": {
    description: "Six things that must be true before an AI assistant can answer with your real data, and why discovering one is missing after signing is so expensive.",
  },
  "cuanto-cuesta-doctoralia": {
    description: "Doctoralia has no current public price list for Mexico and the figures online contradict each other. What to ask before signing and how to tell if it pays.",
  },
  "alternativas-a-doctoralia": {
    description: "Other directories, and channels that are not directories at all. What each is good for, what it costs and the free one that most practices skip.",
  },
};
