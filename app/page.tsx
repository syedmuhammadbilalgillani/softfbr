import { disclaimer, faqs, features, planIncludes, plans, rupees, steps } from "@/lib/content";
import { SITE } from "@/lib/site";
import Image from "next/image";

const primary = "inline-block rounded-md bg-white px-6 py-3 text-center font-bold text-navy hover:bg-sky-100";
const eyebrow = "text-sm font-bold uppercase tracking-[0.2em] text-brand";
const heading = "mt-4 text-3xl font-extrabold leading-tight tracking-tight md:text-4xl";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE.companyUrl}/#organization`,
      name: SITE.company,
      url: SITE.companyUrl,
      email: SITE.email,
      telephone: SITE.phone,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      name: SITE.name,
      url: SITE.url,
      publisher: { "@id": `${SITE.companyUrl}/#organization` },
    },
    {
      "@type": "SoftwareApplication",
      name: SITE.name,
      description: SITE.description,
      url: SITE.url,
      sameAs: Object.values(SITE.social),
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      publisher: { "@id": `${SITE.companyUrl}/#organization` },
      featureList: features.map((f) => f.title),
      offers: plans.map((plan) => ({
        "@type": "Offer",
        name: plan.name,
        price: plan.price,
        priceCurrency: "PKR",
        description: `${plan.invoices} FBR invoices per month, plus 5% service tax`,
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map(({ q, a }) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    },
  ],
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />

      <section className="bg-navy px-4 text-white">
        <div className="mx-auto grid max-w-7xl gap-12 py-16 md:grid-cols-2 md:items-center md:py-24">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-300">For businesses in Pakistan</p>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight lg:text-6xl">{SITE.title}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
              {SITE.name} is a web application to create sales tax invoices, send them to FBR Digital Invoicing with
              your own token, and print them with the FBR invoice number and QR code.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href={SITE.portalUrl} className={primary}>Create account / Log in</a>
              <a href={SITE.demoUrl} target="_blank" rel="noopener noreferrer" className="font-bold underline decoration-sky-400 underline-offset-4">Request a demo</a>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/15">
            <Image
              src="/fbr-digital-invoicing-office.webp"
              alt="Finance professional preparing an FBR digital invoice beside a receipt printer (illustration)"
              fill
              preload
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </section>

      <section id="features" className="mx-auto max-w-7xl px-4 py-16 md:py-24">
        <p className={eyebrow}>Features</p>
        <h2 className={heading}>What does our FBR digital invoicing software do?</h2>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <li key={feature.title} className="rounded-2xl border border-slate-200 p-6">
              <h3 className="text-xl font-bold">{feature.title}</h3>
              <p className="mt-3 leading-relaxed text-slate-600">{feature.text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="how-it-works" className="bg-slate-50 px-4 py-16 md:py-24">
        <div className="mx-auto max-w-4xl">
          <p className={eyebrow}>Setup</p>
          <h2 className={heading}>How do you start FBR digital invoicing?</h2>
          <ol className="mt-10 border-t border-slate-300">
            {steps.map((step, index) => (
              <li key={step} className="flex gap-6 border-b border-slate-300 py-6 text-lg">
                <span className="font-extrabold text-brand">{index + 1}</span>
                {step}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="pricing" className="bg-navy px-4 py-16 text-white md:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-sky-300">Pricing</p>
          <h2 className={heading}>How much does FBR digital invoicing software cost?</h2>
          <p className="mt-4 text-slate-300">Plans depend on how many FBR invoices you submit each month. A 5% service tax is added.</p>
          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {plans.map((plan) => (
              <article key={plan.name} className={`flex flex-col rounded-2xl border p-7 ${plan.popular ? "border-sky-400 bg-[#123763]" : "border-white/20 bg-white/5"}`}>
                <h3 className="text-2xl font-extrabold">
                  {plan.name}
                  {plan.popular && <span className="ml-2 rounded bg-sky-400 px-2 py-0.5 align-middle text-xs text-navy">Most popular</span>}
                </h3>
                <p className="mt-2 text-sm text-slate-300">{plan.invoices} invoices / month</p>
                <p className="mt-6 text-3xl font-extrabold">{rupees(plan.price)}<span className="text-base font-normal text-slate-300"> / month</span></p>
                <ul className="mt-6 flex-1 space-y-2 border-t border-white/20 pt-5 text-sm text-slate-200">
                  {planIncludes.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <a href={SITE.portalUrl} className={`mt-7 ${primary}`}>Get started</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-4xl px-4 py-16 md:py-24">
        <p className={eyebrow}>FAQ</p>
        <h2 className={heading}>FBR digital invoicing FAQs</h2>
        <div className="mt-8 border-t border-slate-200">
          {faqs.map(({ q, a }) => (
            <details key={q} className="border-b border-slate-200 py-5">
              <summary className="cursor-pointer text-lg font-bold">{q}</summary>
              <p className="mt-3 leading-relaxed text-slate-600">{a}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-sm text-slate-500">{disclaimer}</p>
      </section>

      <section className="bg-brand px-4 py-16 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <h2 className="text-3xl font-extrabold md:text-4xl">See FBR digital invoicing in action.</h2>
          <div className="flex flex-wrap items-center gap-4">
            <a href={SITE.portalUrl} className={primary}>Create account / Log in</a>
            <a href={SITE.demoUrl} target="_blank" rel="noopener noreferrer" className="rounded-md border border-white px-6 py-3 font-bold hover:bg-white/10">Request a demo</a>
          </div>
        </div>
      </section>
    </main>
  );
}
