import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AuditWorkbookForm } from "@/components/audit/AuditWorkbookForm";
import { Reveal } from "@/components/motion/Reveal";
import { Logo } from "@/components/site/Logo";
import { Button } from "@/components/ui/Button";
import { Tag } from "@/components/ui/Tag";
import { auditWorkbook } from "@/content/audit-workbook";
import { seo } from "@/lib/seo";

export const metadata: Metadata = seo({
  title: "The Audit Workbook: A Year-End Review Worksheet",
  description:
    "A 28-page workbook for looking at the year you lived, in four phases, before you set one goal for the next. Sent to your inbox as a PDF to print.",
  path: "/audit-workbook",
  image: "/images/og/audit-workbook.jpg",
  keywords: [
    "year-end review worksheet",
    "annual review workbook",
    "year in review template",
    "life audit worksheet",
    "personal annual review",
    "end of year reflection questions",
    "year-end review and planning",
    "WAIT Audit",
    "audit your year",
    "alternative to New Year resolutions",
    "why good plans fail in February",
  ],
});

/** Small uppercase label used for eyebrows across the page. */
const Eyebrow = ({ children }: { children: string }) => (
  <p className="font-heading text-body-s tracking-[0.2em] text-slate uppercase">{children}</p>
);

/** A hand-drawn illustration in a rounded card. */
const Sketch = ({ src, alt, className = "" }: { src: string; alt: string; className?: string }) => (
  <div className={`overflow-hidden rounded-card ${className}`}>
    <Image
      src={src}
      alt={alt}
      width={1200}
      height={1500}
      sizes="(max-width: 1023px) 100vw, 40vw"
      className="aspect-[4/5] w-full object-cover max-lg:aspect-[4/3]"
    />
  </div>
);

/**
 * /audit-workbook — the Audit workbook, given in return for a name and an
 * email. One job, so the page carries no site menu: the logo leads home
 * and every button leads to the form. Copy lives in content/audit-workbook.
 */
const AuditWorkbookPage = () => {
  const { hero, quote, why, inside, not, time, how, who, next, host } = auditWorkbook;

  return (
    <main className="bg-paper">
      {/* Hero — ivory inset band: the promise on the left, the form on the right */}
      <section className="m-2 rounded-card bg-paper-2 pb-16 max-md:pb-10">
        <div className="container-site">
          <header className="flex items-center justify-between gap-6 py-6">
            <Link href="/" aria-label="The Autonomy Code, home">
              <Logo className="h-14 max-md:h-11" />
            </Link>
            <p className="text-right font-heading text-body-xs tracking-[0.2em] text-slate uppercase max-md:tracking-[0.12em]">
              {auditWorkbook.label}
            </p>
          </header>

          <div className="grid grid-cols-[1.15fr_0.85fr] items-start gap-14 pt-10 max-lg:grid-cols-1 max-lg:gap-10 max-md:pt-4">
            <Reveal className="flex flex-col gap-7 max-md:gap-5">
              <Tag>{hero.eyebrow}</Tag>
              <h1 className="text-h2">{hero.title}</h1>
              <p className="max-w-[620px] text-body-xl text-slate">{hero.lead}</p>
              <p className="text-body-l text-ink">
                {hero.line.plain} <strong className="font-medium">{hero.line.strong}</strong>
              </p>
              <ul className="flex flex-wrap gap-2.5">
                {hero.chips.map((chip) => (
                  <li
                    key={chip}
                    className="rounded-pill border border-ink/20 px-4 py-1.5 font-heading text-body-s text-ink"
                  >
                    {chip}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1}>
              <div
                id="get"
                className="scroll-mt-6 rounded-card bg-white p-8 shadow-xl shadow-ink/5 max-md:p-6"
              >
                <AuditWorkbookForm />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* The line the workbook opens with, on the page's one black surface */}
      <section className="section-pad">
        <div className="container-site">
          <Reveal className="rounded-card-lg bg-ink px-10 py-20 text-center text-paper max-md:px-6 max-md:py-14">
            <p className="mx-auto max-w-[820px] font-heading text-h3">
              “{quote.before} <span className="text-brand-soft">{quote.word}</span>.”
            </p>
          </Reveal>
        </div>
      </section>

      {/* Why look back first */}
      <section className="pb-20 max-lg:pb-14 max-md:pb-10">
        <div className="container-site grid grid-cols-[1.1fr_0.9fr] items-center gap-16 max-lg:grid-cols-1 max-lg:gap-10">
          <Reveal className="flex flex-col gap-6">
            <h2 className="text-h2">{why.title}</h2>
            {why.body.map((paragraph) => (
              <p key={paragraph} className="max-w-[640px] text-body-l text-slate">
                {paragraph}
              </p>
            ))}
            <p className="max-w-[640px] text-body-l text-ink">
              <strong className="font-medium">{why.close.strong}</strong> {why.close.plain}
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <Sketch src={why.image.src} alt={why.image.alt} />
          </Reveal>
        </div>
      </section>

      {/* What is inside — the four phases */}
      <section className="bg-white section-pad">
        <div className="container-site">
          <Reveal className="max-w-[720px]">
            <Eyebrow>The workbook</Eyebrow>
            <h2 className="mt-5 text-h2">{inside.title}</h2>
            <p className="mt-5 text-body-l text-slate">{inside.lead}</p>
          </Reveal>
          <ol className="mt-12 grid grid-cols-4 gap-5 max-lg:grid-cols-2 max-md:mt-8 max-md:grid-cols-1">
            {inside.phases.map((phase, i) => (
              <li key={phase.label} className="h-full">
                <Reveal delay={i * 0.08} className="h-full">
                  <article className="flex h-full flex-col rounded-card bg-paper p-7 max-md:p-6">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-heading text-h3 leading-none text-brand-hot" aria-hidden>
                        0{i + 1}
                      </span>
                      <span className="font-heading text-body-xs tracking-[0.2em] text-slate uppercase">
                        {phase.label}
                      </span>
                    </div>
                    <h3 className="mt-8 text-h5">{phase.title}</h3>
                    <p className="mt-3 text-body-m text-slate">{phase.body}</p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* What it is not, and how long it takes */}
      <section className="section-pad">
        <div className="container-site grid grid-cols-2 gap-16 max-lg:grid-cols-1 max-lg:gap-12">
          <Reveal>
            <h2 className="text-h3">{not.title}</h2>
            <ul className="mt-6 flex flex-col">
              {not.items.map((item) => (
                <li key={item.lead} className="border-t border-line py-4 text-body-l text-slate last:border-b">
                  <strong className="font-medium text-ink">{item.lead}</strong> {item.text}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="text-h3">{time.title}</h2>
            <div className="mt-6 flex flex-col gap-4">
              {time.body.map((paragraph) => (
                <p key={paragraph.text} className="text-body-l text-slate">
                  {paragraph.lead && <strong className="font-medium text-ink">{paragraph.lead} </strong>}
                  {paragraph.text}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* How it works — four steps */}
      <section className="bg-white section-pad">
        <div className="container-site">
          <Reveal>
            <h2 className="text-h2">{how.title}</h2>
          </Reveal>
          <ol className="mt-12 grid grid-cols-4 gap-8 max-lg:grid-cols-2 max-md:mt-8 max-md:grid-cols-1">
            {how.steps.map((step, i) => (
              <li key={step.title}>
                <Reveal delay={i * 0.08} className="border-t border-ink pt-5">
                  <span className="font-heading text-h4 leading-none text-brand-hot" aria-hidden>
                    {i + 1}
                  </span>
                  <h3 className="mt-4 text-h6">{step.title}</h3>
                  <p className="mt-2 text-body-m text-slate">{step.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Who it is for */}
      <section className="section-pad">
        <div className="container-site grid grid-cols-[0.9fr_1.1fr] items-center gap-16 max-lg:grid-cols-1 max-lg:gap-10">
          <Reveal className="max-lg:order-2">
            <Sketch src={who.image.src} alt={who.image.alt} />
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col gap-6">
            <h2 className="text-h2">{who.title}</h2>
            {who.body.map((paragraph) => (
              <p key={paragraph} className="max-w-[640px] text-body-l text-slate">
                {paragraph}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Next in the Annual Reset — the page's one breath of blue */}
      <section className="pb-20 max-lg:pb-14 max-md:pb-10">
        <div className="container-site">
          <Reveal className="flex flex-wrap items-center justify-between gap-8 rounded-card-lg bg-breath-tint p-12 max-md:p-7">
            <div className="max-w-[720px]">
              <Eyebrow>{next.eyebrow}</Eyebrow>
              <h2 className="mt-4 text-h3">{next.title}</h2>
              <p className="mt-4 text-body-l text-slate">{next.body}</p>
            </div>
            <Button href="#get" variant="dark">
              {next.cta}
            </Button>
          </Reveal>
        </div>
      </section>

      {/* From DK Jonah */}
      <section className="border-t border-line/70 section-pad">
        <div className="container-site flex items-center gap-8 max-md:flex-col max-md:items-start max-md:gap-6">
          <Reveal className="shrink-0">
            <Image
              src={host.image.src}
              alt={host.image.alt}
              width={480}
              height={600}
              sizes="140px"
              className="size-32 rounded-full object-cover object-top max-md:size-24"
            />
          </Reveal>
          <Reveal delay={0.08} className="max-w-[720px]">
            <h2 className="text-h4">{host.title}</h2>
            <p className="mt-3 text-body-l text-slate">{host.body}</p>
          </Reveal>
        </div>
      </section>
    </main>
  );
};

export default AuditWorkbookPage;
