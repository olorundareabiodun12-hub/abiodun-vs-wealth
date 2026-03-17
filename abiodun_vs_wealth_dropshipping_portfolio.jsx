export default function AbiodunVsWealthPortfolio() {
  const portfolioItems = [
    {
      title: "Shopify Fashion Store Setup",
      text: "Clean product layout, strong homepage structure, and mobile-friendly design for a clothing brand.",
    },
    {
      title: "Winning Product Store",
      text: "Dropshipping store focused on product research, clear offer presentation, and simple conversion flow.",
    },
    {
      title: "POD Brand Launch",
      text: "Print-on-demand storefront built for branding, trust, and easy order experience.",
    },
  ];

  const testimonials = [
    {
      name: "Ecommerce Client",
      text: "Very professional and easy to work with. My store looked cleaner, more trustworthy, and ready for customers.",
    },
    {
      name: "Startup Brand Owner",
      text: "The guidance was simple to understand and helped me move from confusion to a clear store setup plan.",
    },
    {
      name: "Shopify Seller",
      text: "Great support, clean design, and helpful strategy. I now understand what my store needed to improve.",
    },
  ];

  const pricing = [
    {
      title: "Starter",
      price: "$100",
      features: ["Basic store setup", "Homepage design", "Essential pages", "Beginner-friendly guidance"],
    },
    {
      title: "Growth",
      price: "$250",
      features: ["Professional store design", "Product page setup", "Store optimization", "Branding direction"],
    },
    {
      title: "Premium",
      price: "$500",
      features: ["Advanced Shopify setup", "Winning product research", "Conversion improvements", "Growth support"],
    },
  ];
  const services = [
    "Shopify dropshipping store setup",
    "Product research and winning product selection",
    "Print-on-demand store design",
    "Store redesign and optimization",
    "Product page improvement",
    "Mentorship for beginners in ecommerce",
  ];

  const highlights = [
    { label: "Business Focus", value: "Dropshipping & Ecommerce" },
    { label: "Brand Name", value: "Abiodun vs Wealth" },
    { label: "Goal", value: "Build profitable online stores" },
    { label: "Support", value: "Strategy, setup, and growth" },
  ];

  const steps = [
    {
      title: "Store Setup",
      text: "Build a clean Shopify store that looks professional and is ready to attract buyers.",
    },
    {
      title: "Product Research",
      text: "Find products with real selling potential and position them for the right audience.",
    },
    {
      title: "Marketing Direction",
      text: "Create a strong foundation for promotion through content, ads, and branding.",
    },
    {
      title: "Growth Support",
      text: "Improve the store over time with better design, stronger offers, and conversion strategy.",
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-cyan-500/10" />
        <div className="relative mx-auto max-w-6xl px-6 py-20 md:px-10 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <div className="mb-4 inline-flex rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1 text-sm text-emerald-300">
                Dropshipping Portfolio Website
              </div>
              <h1 className="max-w-xl text-4xl font-bold leading-tight md:text-6xl">
                Abiodun <span className="text-emerald-400">vs</span> Wealth
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-neutral-300 md:text-lg">
                I help entrepreneurs start and grow profitable dropshipping and ecommerce businesses with clean Shopify stores, smart product research, and practical growth strategy.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="https://wa.me/2340000000000"
                  className="rounded-2xl border border-emerald-400/30 bg-emerald-400/10 px-6 py-3 font-semibold text-emerald-300 transition hover:bg-emerald-400/15"
                >
                  WhatsApp Me
                </a>
                <a
                  href="#services"
                  className="rounded-2xl bg-emerald-400 px-6 py-3 font-semibold text-neutral-950 shadow-lg shadow-emerald-500/20 transition hover:scale-[1.02]"
                >
                  View Services
                </a>
                <a
                  href="#contact"
                  className="rounded-2xl border border-white/15 px-6 py-3 font-semibold text-white transition hover:bg-white/5"
                >
                  Contact Me
                </a>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {highlights.map((item) => (
                <div
                  key={item.label}
                  className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur"
                >
                  <p className="text-sm text-neutral-400">{item.label}</p>
                  <p className="mt-2 text-lg font-semibold text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-6 py-16 md:px-10 lg:px-12">
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-8">
            <p className="text-sm uppercase tracking-[0.2em] text-emerald-300">About</p>
            <h2 className="mt-3 text-3xl font-bold">Helping brands move from idea to income</h2>
            <p className="mt-5 text-neutral-300 leading-7">
              Abiodun vs Wealth is focused on helping new and growing ecommerce brands build stores that look trustworthy, attract attention, and convert visitors into paying customers. From setup to strategy, the goal is to make online business easier, clearer, and more profitable.
            </p>
          </div>

          <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/8 to-white/3 p-8">
            <p className="text-sm uppercase tracking-[0.2em] text-emerald-300">Why work with me</p>
            <ul className="mt-5 space-y-4 text-neutral-300">
              <li>• Clean and modern Shopify store design</li>
              <li>• Beginner-friendly ecommerce guidance</li>
              <li>• Focus on profitable products and strong offers</li>
              <li>• Simple strategy that is easy to understand</li>
            </ul>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-6xl px-6 py-10 md:px-10 lg:px-12">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.2em] text-emerald-300">Services</p>
          <h2 className="mt-3 text-3xl font-bold">What I offer</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <div
              key={service}
              className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:bg-white/8"
            >
              <div className="mb-4 h-2 w-14 rounded-full bg-emerald-400" />
              <p className="text-lg font-semibold">{service}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:px-10 lg:px-12">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.2em] text-emerald-300">Process</p>
          <h2 className="mt-3 text-3xl font-bold">How the work flows</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, index) => (
            <div key={step.title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-400 font-bold text-neutral-950">
                {index + 1}
              </div>
              <h3 className="text-xl font-semibold">{step.title}</h3>
              <p className="mt-3 leading-7 text-neutral-300">{step.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16 md:px-10 lg:px-12">
        <div className="rounded-[2rem] border border-emerald-400/20 bg-gradient-to-r from-emerald-500/15 to-cyan-500/10 p-8 md:p-10">
          <p className="text-sm uppercase tracking-[0.2em] text-emerald-300">Results mindset</p>
          <h2 className="mt-3 text-3xl font-bold">Built for trust, growth, and long-term value</h2>
          <p className="mt-4 max-w-3xl leading-7 text-neutral-200">
            A strong dropshipping business needs more than just a store. It needs the right structure, products, design, and customer journey. This portfolio website presents Abiodun vs Wealth as a reliable partner for people who want to start smart and grow with direction.
          </p>
        </div>
      </section>

      <section id="portfolio" className="mx-auto max-w-6xl px-6 py-16 md:px-10 lg:px-12">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.2em] text-emerald-300">Portfolio</p>
          <h2 className="mt-3 text-3xl font-bold">Sample project direction</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {portfolioItems.map((item) => (
            <div key={item.title} className="rounded-3xl border border-white/10 bg-white/5 p-6 transition hover:-translate-y-1 hover:bg-white/8">
              <div className="mb-4 h-40 rounded-2xl border border-white/10 bg-gradient-to-br from-emerald-500/20 to-cyan-500/10" />
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-3 leading-7 text-neutral-300">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:px-10 lg:px-12">
        <div className="mb-8">
          <p className="text-sm uppercase tracking-[0.2em] text-emerald-300">Testimonials</p>
          <h2 className="mt-3 text-3xl font-bold">What clients say</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((item) => (
            <div key={item.name} className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <p className="leading-7 text-neutral-300">“{item.text}”</p>
              <p className="mt-5 text-sm font-semibold text-emerald-300">{item.name}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-6xl px-6 py-16 md:px-10 lg:px-12">
        <div className="mb-8 text-center">
          <p className="text-sm uppercase tracking-[0.2em] text-emerald-300">Pricing</p>
          <h2 className="mt-3 text-3xl font-bold">Simple packages</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {pricing.map((item) => (
            <div key={item.title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <h3 className="text-2xl font-bold">{item.title}</h3>
              <p className="mt-3 text-4xl font-bold text-emerald-400">{item.price}</p>
              <ul className="mt-6 space-y-3 text-neutral-300">
                {item.features.map((feature) => (
                  <li key={feature}>• {feature}</li>
                ))}
              </ul>
              <button className="mt-8 w-full rounded-2xl bg-white px-5 py-3 font-semibold text-neutral-950 transition hover:scale-[1.01]">
                Choose Plan
              </button>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="border-t border-white/10 bg-black/30">
        <div className="mx-auto max-w-6xl px-6 py-14 md:px-10 lg:px-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-emerald-300">Contact</p>
              <h2 className="mt-3 text-3xl font-bold">Let’s build your ecommerce success</h2>
              <p className="mt-4 max-w-2xl leading-7 text-neutral-300">
                Ready to launch or improve your Shopify dropshipping store? Work with Abiodun vs Wealth to create a store that looks professional and is designed for growth.
              </p>
            </div>
            <a
              href="mailto:+234 000 000 0000 / hello@abiodunvswealth.com"
              className="rounded-2xl bg-white px-6 py-3 font-semibold text-neutral-950 transition hover:scale-[1.02]"
            >
              +234 000 000 0000 / hello@abiodunvswealth.com
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
