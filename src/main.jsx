import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import "./style.css";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Proposal", href: "#proposal" },
  { label: "Impact", href: "#impact" },
  { label: "Irish data", href: "#irish-data" },
  { label: "Science", href: "#science" },
  { label: "Safety", href: "#safety" },
  { label: "Myths", href: "#myths" },
  { label: "Take action", href: "#take-action" },
  { label: "Retailers", href: "#retailers" },
  { label: "Press", href: "#press-policy" },
];

const impactSteps = [
  {
    number: "01",
    title: "EU levels proposed",
    text: "Lower maximum levels are discussed for vitamins and minerals in food supplements.",
  },
  {
    number: "02",
    title: "Products may change",
    text: "Some products may need reformulation if final levels are set too low.",
  },
  {
    number: "03",
    title: "Choice may reduce",
    text: "Consumers could find familiar products weakened, changed or removed from Irish shelves.",
  },
  {
    number: "04",
    title: "Behaviour may shift",
    text: "Some consumers may buy more products, ignore directions, or move to less transparent online sellers.",
  },
];

const comparisonExamples = [
  {
    nutrient: "Magnesium",
    current: 400,
    proposed: 146,
    unit: "mg",
    label: "Common range up to 400 mg/day; proposed adult level approx. 146 mg/day.",
  },
  {
    nutrient: "Calcium",
    current: 1000,
    proposed: 674,
    unit: "mg",
    label: "Common example around 1,000 mg/day; proposed adult level approx. 674 mg/day.",
  },
  {
    nutrient: "Zinc",
    current: 25,
    proposed: 7.4,
    unit: "mg",
    label: "Common example around 25 mg/day; proposed level approx. 7.4 mg/day.",
  },
];

const adultData = [
  { nutrient: "Vitamin D", value: 61 },
  { nutrient: "Vitamin C", value: 41 },
  { nutrient: "Folate", value: 37 },
  { nutrient: "Calcium", value: 32 },
  { nutrient: "Zinc", value: 28 },
  { nutrient: "Vitamin B6", value: 26 },
  { nutrient: "Riboflavin", value: 23 },
  { nutrient: "Vitamin A", value: 16 },
  { nutrient: "Iron, females", value: 14 },
];

const olderAdultData = [
  { nutrient: "Vitamin D", value: 48 },
  { nutrient: "Vitamin C", value: 43 },
  { nutrient: "Folate", value: 36 },
  { nutrient: "Zinc", value: 35 },
  { nutrient: "Calcium", value: 31 },
  { nutrient: "Vitamin B6", value: 29 },
  { nutrient: "Riboflavin", value: 21 },
  { nutrient: "Vitamin A", value: 13 },
  { nutrient: "Iron, females", value: 13 },
];

const lifeStageCards = [
  {
    icon: "🌱",
    title: "Teens and young adults",
    text: "Growth, study, sport and diet patterns can affect nutritional focus.",
  },
  {
    icon: "🏃",
    title: "Adults 20s–40s",
    text: "Work, activity, family life and dietary choices can shape individual needs.",
  },
  {
    icon: "♀",
    title: "Midlife and menopause",
    text: "Nutrition choices may change through life stage. Regulation should allow safe, informed choice.",
  },
  {
    icon: "🌤",
    title: "Older adults",
    text: "Ageing can change dietary priorities and intake patterns. One size rarely fits all.",
  },
];

const safetyCards = [
  {
    icon: "🧪",
    title: "Permitted nutrient forms",
    text: "Specific forms of vitamins and minerals are controlled under supplement rules.",
  },
  {
    icon: "🏷",
    title: "Mandatory labelling",
    text: "Labels must provide key consumer information, including ingredients and amounts.",
  },
  {
    icon: "📏",
    title: "Daily dose instructions",
    text: "Products must state the portion recommended for daily consumption and warn not to exceed it.",
  },
  {
    icon: "🇮🇪",
    title: "FSAI notification",
    text: "Food supplements placed on the Irish market are notified to the Food Safety Authority of Ireland.",
  },
];

const myths = [
  {
    myth: "Food alone is always enough.",
    fact: "Healthy diets matter. Irish dietary data still show inadequate intakes for several nutrients among many adults.",
  },
  {
    myth: "More is always better.",
    fact: "False. Consumers should follow product instructions. This campaign is about preserving safe, informed choice, not promoting excessive intake.",
  },
  {
    myth: "This is just industry lobbying.",
    fact: "The campaign is openly brought by IHTA and focuses on consumer choice, proportionate regulation and evidence. Transparency beats fake grassroots theatre.",
  },
  {
    myth: "Supplements are unregulated.",
    fact: "Food supplements are subject to food safety, labelling and notification rules.",
  },
  {
    myth: "The campaign is anti-regulation.",
    fact: "No. It supports better regulation: proportionate, evidence-based and practical.",
  },
];

const faqs = [
  {
    q: "Are supplements being banned?",
    a: "No. The concern is that proposed EU maximum permitted levels could restrict the strength or availability of some vitamin and mineral supplements if adopted too low. Precision matters; melodrama is for panto.",
  },
  {
    q: "Is this campaign anti-regulation?",
    a: "No. It supports safety and sensible regulation. It asks that new restrictions are proportionate, evidence-based and informed by real consumer use.",
  },
  {
    q: "Are food supplements already regulated?",
    a: "Yes. They are covered by food safety, composition, labelling and notification requirements. This site explains why any additional limits should build on that framework carefully.",
  },
  {
    q: "Does everyone need supplements?",
    a: "No. The campaign does not say everyone needs supplements. It says consumers who choose them responsibly should not lose safe, familiar options without clear evidence.",
  },
  {
    q: "Why does Irish data matter?",
    a: "Nutrient intake patterns vary by country, diet, age and lifestyle. Irish dietary data should be part of any policy that affects Irish consumers.",
  },
  {
    q: "Why not just rely on fortified foods?",
    a: "Fortified foods and supplements are consumed differently. Supplements are measured, labelled and consciously chosen. Assuming a neat split between both may not reflect real life.",
  },
  {
    q: "What does maximum permitted level mean?",
    a: "It means the maximum amount of a vitamin or mineral allowed in a supplement per recommended daily portion.",
  },
  {
    q: "Why mention online sellers?",
    a: "If trusted products are removed or weakened, some consumers may look elsewhere online, including less transparent sources. That is a foreseeable risk, not a scare line.",
  },
  {
    q: "Who is behind the campaign?",
    a: "The campaign is brought to you by the Irish Health Trade Association.",
  },
  {
    q: "What can I do?",
    a: "Sign the pledge, email your representative, get updates and share your concerns without making medical claims.",
  },
];

const emailText = `Dear [Representative],

I am concerned that proposed EU maximum levels for vitamins and minerals in food supplements could restrict safe choices currently available to Irish consumers.

I support sensible safety rules, but restrictions should be based on clear evidence, Irish dietary realities and meaningful consultation with consumers, retailers, practitioners and responsible industry.

Please ask the relevant Irish and EU authorities to pause, reassess the current approach and ensure any future limits are proportionate and evidence-based.

Yours sincerely,
[Name]`;

function Card({ children, className = "" }) {
  return (
    <div className={`rounded-3xl border border-stone-200 bg-white p-6 shadow-sm ${className}`}>
      {children}
    </div>
  );
}

function Pill({ children, tone = "green" }) {
  const tones = {
    green: "border-emerald-200 bg-emerald-50 text-emerald-800",
    amber: "border-amber-200 bg-amber-50 text-amber-800",
    blue: "border-sky-200 bg-sky-50 text-sky-800",
    stone: "border-stone-200 bg-stone-100 text-stone-700",
  };

  return (
    <span className={`inline-flex rounded-full border px-3 py-1 text-xs font-bold ${tones[tone]}`}>
      {children}
    </span>
  );
}

function SectionHeader({ kicker, title, text, align = "centre" }) {
  const alignment = align === "left" ? "mx-0 text-left" : "mx-auto text-center";

  return (
    <div className={`max-w-3xl ${alignment}`}>
      <p className="text-sm font-black uppercase tracking-[0.25em] text-emerald-700">
        {kicker}
      </p>
      <h2 className="mt-3 text-3xl font-black tracking-tight text-stone-950 md:text-5xl">
        {title}
      </h2>
      {text && <p className="mt-5 text-lg leading-8 text-stone-650">{text}</p>}
    </div>
  );
}

function TinyIcon({ children, dark = false }) {
  return (
    <span
      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-xl ${
        dark ? "bg-white/10 text-white" : "bg-emerald-50 text-emerald-800"
      }`}
    >
      {children}
    </span>
  );
}

function Bar({ value, max = 100, label, tone = "green" }) {
  const width = Math.max(2, Math.min(100, (value / max) * 100));
  const barClass =
    tone === "amber" ? "bg-amber-500" : tone === "blue" ? "bg-sky-500" : "bg-emerald-600";

  return (
    <div>
      <div className="mb-2 flex items-center justify-between gap-4 text-sm">
        <span className="font-bold text-stone-800">{label}</span>
        <span className="font-black text-stone-950">{value}%</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-stone-100">
        <div className={`h-full rounded-full ${barClass}`} style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}

function ComparisonBar({ item }) {
  const max = Math.max(item.current, item.proposed);
  const currentWidth = (item.current / max) * 100;
  const proposedWidth = (item.proposed / max) * 100;

  return (
    <Card className="bg-[#fbfaf5]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-2xl font-black text-stone-950">{item.nutrient}</h3>
          <p className="mt-2 text-sm leading-6 text-stone-600">{item.label}</p>
        </div>
        <TinyIcon>↔</TinyIcon>
      </div>

      <div className="mt-6 space-y-4">
        <div>
          <div className="mb-2 flex justify-between text-sm font-bold">
            <span>Current example</span>
            <span>
              {item.current} {item.unit}
            </span>
          </div>
          <div className="h-4 rounded-full bg-stone-200">
            <div className="h-4 rounded-full bg-emerald-600" style={{ width: `${currentWidth}%` }} />
          </div>
        </div>

        <div>
          <div className="mb-2 flex justify-between text-sm font-bold">
            <span>Proposed level</span>
            <span>
              {item.proposed} {item.unit}
            </span>
          </div>
          <div className="h-4 rounded-full bg-stone-200">
            <div className="h-4 rounded-full bg-amber-500" style={{ width: `${proposedWidth}%` }} />
          </div>
        </div>
      </div>
    </Card>
  );
}

function Accordion({ item, open, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full rounded-2xl border border-stone-200 bg-white p-5 text-left shadow-sm transition hover:border-emerald-300"
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-black text-stone-950">{item.q}</h3>
        <span className={`text-xl transition ${open ? "rotate-180" : ""}`}>⌄</span>
      </div>
      {open && <p className="mt-4 leading-7 text-stone-650">{item.a}</p>}
    </button>
  );
}

export default function NutritionChoiceMattersConsumerWebsite() {
  const [pledged, setPledged] = useState(false);
  const [copied, setCopied] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [email, setEmail] = useState("");
  const [signedUp, setSignedUp] = useState(false);

  const copyEmail = async () => {
    try {
      if (navigator && navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(emailText);
      }
    } catch {}

    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <main className="min-h-screen scroll-smooth bg-[#fbfaf4] text-stone-900">
      <header className="sticky top-0 z-50 border-b border-stone-200 bg-[#fbfaf4]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-700 text-xl font-black text-white">
              N
            </div>
            <div>
              <p className="text-sm font-black tracking-tight text-stone-950">
                Nutrition Choice Matters
              </p>
              <p className="text-xs font-semibold text-stone-500">Brought to you by IHTA</p>
            </div>
          </a>

          <nav className="hidden items-center gap-1 xl:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-2 text-sm font-bold text-stone-700 transition hover:bg-white hover:text-emerald-800"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#take-action"
            className="rounded-full bg-stone-950 px-5 py-2.5 text-sm font-black text-white shadow-sm transition hover:bg-emerald-800"
          >
            Sign the pledge
          </a>
        </div>
      </header>

      <section id="home" className="relative overflow-hidden px-5 py-16 md:py-24">
        <div className="absolute left-1/2 top-0 -z-10 h-[650px] w-[650px] -translate-x-1/2 rounded-full bg-emerald-100 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <div className="mb-5 flex flex-wrap gap-2">
              <Pill>Safe choice</Pill>
              <Pill tone="blue">Sound evidence</Pill>
              <Pill tone="amber">Proportionate regulation</Pill>
            </div>

            <h1 className="max-w-5xl text-5xl font-black leading-[1.02] tracking-tight text-stone-950 md:text-7xl">
              Before vitamins and minerals are restricted, ask: where is the evidence?
            </h1>

            <p className="mt-7 max-w-2xl text-xl leading-9 text-stone-700">
              Proposed EU limits could reduce access to some food supplements currently used
              responsibly by Irish consumers. We support safety and sensible regulation — but
              restrictions should be evidence-based, proportionate and informed by real consumer
              needs.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#proposal"
                className="inline-flex items-center justify-center rounded-full bg-emerald-700 px-6 py-3 font-black text-white shadow-sm transition hover:bg-emerald-800"
              >
                Learn what could change <span className="ml-2">→</span>
              </a>
              <a
                href="#take-action"
                className="inline-flex items-center justify-center rounded-full border border-stone-300 bg-white px-6 py-3 font-black text-stone-950 shadow-sm transition hover:border-emerald-400"
              >
                Take action
              </a>
            </div>

            <div className="mt-8 rounded-3xl border border-emerald-200 bg-white/80 p-5 shadow-sm">
              <p className="text-base font-bold leading-7 text-stone-800">
                Food supplements are already regulated. This campaign supports safety. The question
                is whether new restrictions are proportionate.
              </p>
            </div>
          </div>

          <Card className="bg-white/90 p-5 md:p-7">
            <div className="rounded-3xl bg-stone-950 p-7 text-white">
              <p className="text-sm font-black uppercase tracking-[0.25em] text-emerald-300">
                The ask
              </p>
              <h2 className="mt-4 text-4xl font-black tracking-tight">Pause. Reassess. Consult.</h2>
              <p className="mt-5 leading-8 text-stone-200">
                Pause the process, reassess the risk management approach, and engage meaningfully
                with consumers, retailers, practitioners and responsible industry stakeholders
                before setting restrictive maximum permitted levels.
              </p>
            </div>

            <div className="mt-5 grid gap-3 md:grid-cols-3">
              {[
                ["Consumer", "Plain-English explanation and action."],
                ["Retailer", "Compliant in-store tools and talking points."],
                ["Press & policy", "Evidence, briefing notes and contact details."],
              ].map(([title, text]) => (
                <div key={title} className="rounded-2xl bg-stone-50 p-4">
                  <p className="font-black text-stone-950">{title}</p>
                  <p className="mt-2 text-sm leading-6 text-stone-600">{text}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      <section id="proposal" className="px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            kicker="What’s being proposed?"
            title="Lower limits could become a shelf-level issue."
            text="Some EU member states are pushing for lower maximum levels for vitamins and minerals in food supplements. The concern is not the principle of safety controls. The concern is whether the proposed approach is too low, too blunt and insufficiently grounded in Irish consumer reality."
          />

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {impactSteps.map((step) => (
              <Card key={step.number} className="relative overflow-hidden">
                <p className="text-5xl font-black text-emerald-100">{step.number}</p>
                <h3 className="-mt-2 text-xl font-black text-stone-950">{step.title}</h3>
                <p className="mt-3 leading-7 text-stone-650">{step.text}</p>
              </Card>
            ))}
          </div>

          <Card className="mt-8 bg-amber-50">
            <div className="grid gap-5 lg:grid-cols-[0.4fr_1fr]">
              <h3 className="text-2xl font-black text-stone-950">Key concern</h3>
              <p className="text-lg leading-8 text-stone-750">
                The current approach may rely too heavily on precautionary levels and not enough on
                practical risk management, consumer insight, labelled daily doses and the realities
                of how supplements and fortified foods are actually consumed.
              </p>
            </div>
          </Card>
        </div>
      </section>

      <section id="impact" className="bg-white px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            kicker="What could change?"
            title="The consumer impact in plain English."
            text="The issue becomes real when familiar products are reformulated, weakened, removed or made more expensive to use in practice."
          />

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              [
                "Reduced choice",
                "Some familiar vitamin and mineral products could be reformulated, weakened or removed if limits are set too low.",
              ],
              [
                "Higher practical cost",
                "Consumers may need more products or more complicated routines to reach the same intake they currently choose.",
              ],
              [
                "Riskier online behaviour",
                "If consumers cannot find trusted Irish products, some may turn to less transparent non-Irish online sellers.",
              ],
            ].map(([title, text]) => (
              <Card key={title} className="bg-[#fbfaf4]">
                <TinyIcon>!</TinyIcon>
                <h3 className="mt-5 text-2xl font-black text-stone-950">{title}</h3>
                <p className="mt-3 leading-7 text-stone-650">{text}</p>
              </Card>
            ))}
          </div>

          <div className="mt-14">
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.25em] text-emerald-700">
                  Infographic
                </p>
                <h3 className="mt-3 text-3xl font-black tracking-tight text-stone-950">
                  Current examples vs proposed limits
                </h3>
              </div>
              <p className="max-w-xl text-sm leading-6 text-stone-500">
                Campaign examples only. Validate technically and legally before publication. The
                point here is to show potential shelf impact, not to litigate the whole EU file on a
                homepage.
              </p>
            </div>

            <div className="grid gap-5 lg:grid-cols-3">
              {comparisonExamples.map((item) => (
                <ComparisonBar key={item.nutrient} item={item} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="why-it-matters" className="px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            kicker="Why it matters to you"
            title="Nutrition needs aren’t one-size-fits-all — regulation shouldn’t be either."
            text="Some consumers choose supplements to support their diet, lifestyle or life stage. Consumers should follow product instructions and seek professional advice where appropriate."
          />

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {lifeStageCards.map((card) => (
              <Card key={card.title}>
                <TinyIcon>{card.icon}</TinyIcon>
                <h3 className="mt-5 text-xl font-black text-stone-950">{card.title}</h3>
                <p className="mt-3 leading-7 text-stone-650">{card.text}</p>
              </Card>
            ))}
          </div>

          <Card className="mt-10 bg-stone-950 text-white">
            <div className="grid gap-6 md:grid-cols-[0.45fr_1fr]">
              <div>
                <p className="text-sm font-black uppercase tracking-[0.25em] text-emerald-300">
                  Infographic
                </p>
                <h3 className="mt-3 text-3xl font-black">Different lives. Different needs.</h3>
              </div>

              <div className="grid gap-3 md:grid-cols-4">
                {lifeStageCards.map((card) => (
                  <div key={card.title} className="rounded-2xl bg-white/10 p-4">
                    <p className="text-2xl">{card.icon}</p>
                    <p className="mt-2 text-sm font-black">{card.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </section>

      <section id="irish-data" className="bg-white px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            kicker="Irish nutrient intake reality"
            title="Irish data already show inadequate intakes for several nutrients."
            text="That does not mean everyone needs supplements. It does mean that removing consumer choice should require strong evidence and careful risk management."
          />

          <div className="mt-12 grid gap-8 lg:grid-cols-2">
            <Card>
              <h3 className="text-2xl font-black text-stone-950">Adults aged 19–64</h3>
              <p className="mt-2 text-sm text-stone-500">
                Proportion of group affected by inadequate intakes.
              </p>

              <div className="mt-6 space-y-4">
                {adultData.map((item) => (
                  <Bar key={item.nutrient} label={item.nutrient} value={item.value} />
                ))}
              </div>
            </Card>

            <Card>
              <h3 className="text-2xl font-black text-stone-950">Adults aged 65+</h3>
              <p className="mt-2 text-sm text-stone-500">
                Proportion of group affected by inadequate intakes.
              </p>

              <div className="mt-6 space-y-4">
                {olderAdultData.map((item) => (
                  <Bar key={item.nutrient} label={item.nutrient} value={item.value} tone="blue" />
                ))}
              </div>
            </Card>
          </div>

          <p className="mt-5 text-sm leading-6 text-stone-500">
            Source note for live site: Irish Universities Nutrition Alliance, National Adult
            Nutrition Survey II Summary Report, May 2024.
          </p>
        </div>
      </section>

      <section id="science" className="px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            kicker="The science, simply explained"
            title="Risk assessment is not the same as risk management."
            text="This section is short by design. The technical detail belongs in a policy annex, not sprayed across the consumer homepage like regulatory confetti."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <Card>
              <p className="text-sm font-black uppercase tracking-[0.25em] text-emerald-700">
                Infographic
              </p>
              <h3 className="mt-3 text-3xl font-black text-stone-950">
                Risk assessment vs risk management
              </h3>

              <div className="mt-7 grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl bg-emerald-50 p-5">
                  <p className="text-xl font-black text-emerald-900">Risk assessment</p>
                  <p className="mt-3 leading-7 text-stone-700">
                    What level may raise a concern?
                  </p>
                </div>

                <div className="rounded-2xl bg-amber-50 p-5">
                  <p className="text-xl font-black text-amber-900">Risk management</p>
                  <p className="mt-3 leading-7 text-stone-700">
                    How should rules be designed in the real world?
                  </p>
                </div>
              </div>

              <p className="mt-6 leading-7 text-stone-650">
                A proportionate approach should consider safety, dietary intake, different consumer
                groups, product instructions and how consumers actually use supplements.
              </p>
            </Card>

            <Card>
              <p className="text-sm font-black uppercase tracking-[0.25em] text-emerald-700">
                Infographic
              </p>
              <h3 className="mt-3 text-3xl font-black text-stone-950">
                Nutrients are not contaminants
              </h3>

              <div className="mt-7 grid gap-4 md:grid-cols-2">
                <div className="rounded-2xl bg-stone-100 p-5">
                  <p className="text-xl font-black text-stone-950">Contaminants</p>
                  <ul className="mt-3 space-y-2 text-sm leading-6 text-stone-700">
                    <li>• Unintentionally present</li>
                    <li>• Unwanted</li>
                    <li>• Reduced as far as possible</li>
                    <li>• Exposure may be unavoidable</li>
                  </ul>
                </div>

                <div className="rounded-2xl bg-emerald-50 p-5">
                  <p className="text-xl font-black text-emerald-900">
                    Nutrients in supplements
                  </p>
                  <ul className="mt-3 space-y-2 text-sm leading-6 text-stone-700">
                    <li>• Intentionally added</li>
                    <li>• Declared on label</li>
                    <li>• Chosen by consumer</li>
                    <li>• Used in measured daily portions</li>
                  </ul>
                </div>
              </div>

              <p className="mt-6 leading-7 text-stone-650">
                The right approach should assess each nutrient and form carefully. Not all nutrients
                behave the same way.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section id="safety" className="bg-white px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            kicker="Are supplements safe?"
            title="Food supplements are already regulated."
            text="The campaign supports safety. It argues that any new restrictions should build on existing controls rather than undermine safe, informed consumer choice."
          />

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {safetyCards.map((card) => (
              <Card key={card.title} className="bg-[#fbfaf4]">
                <TinyIcon>{card.icon}</TinyIcon>
                <h3 className="mt-5 text-xl font-black text-stone-950">{card.title}</h3>
                <p className="mt-3 leading-7 text-stone-650">{card.text}</p>
              </Card>
            ))}
          </div>

          <Card className="mt-10 bg-emerald-800 text-white">
            <p className="text-sm font-black uppercase tracking-[0.25em] text-emerald-200">
              Infographic
            </p>
            <h3 className="mt-3 text-3xl font-black">How safety is managed today</h3>

            <div className="mt-8 grid gap-3 md:grid-cols-5">
              {[
                "Product formulation",
                "Safety review",
                "Label instructions",
                "FSAI notification",
                "Consumer use according to directions",
              ].map((step, index) => (
                <div key={step} className="rounded-2xl bg-white/10 p-4">
                  <p className="text-2xl font-black text-emerald-200">{index + 1}</p>
                  <p className="mt-2 text-sm font-bold leading-6 text-white">{step}</p>
                </div>
              ))}
            </div>

            <p className="mt-6 leading-7 text-emerald-50">
              Food supplements must carry instructions and warnings, including not exceeding the
              recommended daily dose and not using supplements as a substitute for a varied diet.
            </p>
          </Card>
        </div>
      </section>

      <section id="myths" className="px-5 py-20">
        <div className="mx-auto max-w-5xl">
          <SectionHeader
            kicker="Myths & facts"
            title="Clear claims. Fewer hostages to fortune."
            text="These are the lines that keep the campaign credible with consumers, journalists and regulators."
          />

          <div className="mt-12 grid gap-4">
            {myths.map((item, index) => (
              <Card key={item.myth}>
                <div className="grid gap-4 md:grid-cols-[0.25fr_1fr] md:items-start">
                  <div>
                    <p className="text-sm font-black uppercase tracking-[0.22em] text-amber-700">
                      Myth {index + 1}
                    </p>
                    <h3 className="mt-2 text-xl font-black text-stone-950">{item.myth}</h3>
                  </div>
                  <p className="leading-8 text-stone-700">
                    <strong>Fact:</strong> {item.fact}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="take-action" className="bg-stone-950 px-5 py-20 text-white">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="text-sm font-black uppercase tracking-[0.25em] text-emerald-300">
                What can I do?
              </p>
              <h2 className="mt-4 text-4xl font-black tracking-tight md:text-6xl">
                Support proportionate rules before choices are restricted.
              </h2>
              <p className="mt-6 text-lg leading-8 text-stone-300">
                Sign the pledge, email your MEP or TD, sign up for updates and share your concerns.
                Calm civic action. Less glamorous than outrage, generally more useful.
              </p>
            </div>

            <div className="grid gap-5">
              <Card className="bg-white text-stone-950">
                <h3 className="text-2xl font-black">1. Sign the pledge</h3>
                <p className="mt-3 leading-7 text-stone-650">
                  “I support proportionate, evidence-based supplement regulation that protects
                  safety while preserving informed consumer choice and future innovation.”
                </p>
                <button
                  onClick={() => setPledged(true)}
                  className="mt-5 rounded-full bg-emerald-700 px-5 py-3 font-black text-white transition hover:bg-emerald-800"
                >
                  {pledged ? "Pledge recorded" : "Sign the pledge"}
                </button>
              </Card>

              <Card className="bg-white text-stone-950">
                <h3 className="text-2xl font-black">2. Email your representative</h3>
                <p className="mt-3 leading-7 text-stone-650">
                  Use the draft below as a starting point. Personalised messages work better than
                  copy-and-paste herds.
                </p>
                <pre className="mt-5 max-h-72 overflow-auto whitespace-pre-wrap rounded-2xl bg-stone-100 p-4 font-sans text-sm leading-6 text-stone-700">
                  {emailText}
                </pre>
                <button
                  onClick={copyEmail}
                  className="mt-5 rounded-full border border-stone-300 bg-white px-5 py-3 font-black text-stone-950 transition hover:border-emerald-400"
                >
                  {copied ? "Copied" : "Copy email template"}
                </button>
              </Card>

              <Card className="bg-white text-stone-950">
                <h3 className="text-2xl font-black">3. Get updates</h3>
                <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="min-w-0 flex-1 rounded-full border border-stone-300 px-5 py-3 outline-none focus:border-emerald-600"
                    placeholder="Email address"
                  />
                  <button
                    onClick={() => setSignedUp(true)}
                    className="rounded-full bg-stone-950 px-5 py-3 font-black text-white transition hover:bg-emerald-800"
                  >
                    {signedUp ? "Signed up" : "Get updates"}
                  </button>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section id="retailers" className="px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            kicker="Retailers"
            title="Help customers understand the issue calmly."
            text="Retailers should direct consumers to clear information and avoid overclaiming. The counter is not a courtroom, and it is definitely not a clinic."
          />

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {["Staff briefing", "QR counter card", "Poster download", "Customer conversation guide"].map(
              (item) => (
                <Card key={item}>
                  <TinyIcon>⬇</TinyIcon>
                  <h3 className="mt-5 text-xl font-black text-stone-950">{item}</h3>
                  <p className="mt-3 leading-7 text-stone-650">
                    Download placeholder for campaign launch pack.
                  </p>
                </Card>
              )
            )}
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <Card className="bg-emerald-50">
              <h3 className="text-2xl font-black">Say this</h3>
              <p className="mt-4 leading-8 text-stone-750">
                “Proposed EU limits could restrict some vitamin and mineral supplement choices.
                This campaign is asking for proportionate, evidence-based regulation.”
              </p>
            </Card>

            <Card className="bg-red-50">
              <h3 className="text-2xl font-black">Do not say this</h3>
              <ul className="mt-4 space-y-2 leading-7 text-stone-750">
                <li>• “The EU is banning supplements.”</li>
                <li>• “You need this product.”</li>
                <li>• “Buy now before it disappears.”</li>
                <li>• “This product prevents illness.”</li>
              </ul>
            </Card>
          </div>
        </div>
      </section>

      <section id="press-policy" className="bg-white px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            kicker="Press & policy"
            title="A briefing hub for people who need the short version first."
            text="Journalists, policymakers and advisers should be able to understand the campaign position in under 60 seconds, then access the technical annex if they hate themselves enough."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
            <Card className="bg-stone-950 text-white">
              <h3 className="text-3xl font-black">Campaign position</h3>
              <p className="mt-5 text-lg leading-8 text-stone-200">
                This is not a campaign against regulation. It is a campaign for proportionate,
                evidence-based regulation that protects safety while preserving informed consumer
                choice.
              </p>
              <p className="mt-6 text-sm font-black uppercase tracking-[0.25em] text-emerald-300">
                Media contact
              </p>
              <p className="mt-2 text-lg font-bold">sg@ihta.org</p>
            </Card>

            <div className="grid gap-4">
              {[
                "One-page briefing",
                "Technical annex",
                "Irish nutrient intake summary",
                "Campaign position",
                "Retailer impact note",
                "Media Q&A",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-between rounded-2xl border border-stone-200 bg-[#fbfaf4] p-5"
                >
                  <span className="font-black text-stone-950">{item}</span>
                  <span className="text-stone-400">↗</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="share-story" className="px-5 py-20">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.25em] text-emerald-700">
              Share your story
            </p>
            <h2 className="mt-4 text-4xl font-black tracking-tight text-stone-950 md:text-5xl">
              Tell us why informed choice matters to you.
            </h2>
            <p className="mt-6 text-lg leading-8 text-stone-650">
              Please do not include personal medical details or claims that a supplement treats,
              prevents or cures disease.
            </p>
          </div>

          <Card>
            <form className="grid gap-4">
              <div className="grid gap-4 md:grid-cols-2">
                <input
                  className="rounded-2xl border border-stone-300 bg-white px-4 py-3 outline-none focus:border-emerald-600"
                  placeholder="Name"
                />
                <input
                  className="rounded-2xl border border-stone-300 bg-white px-4 py-3 outline-none focus:border-emerald-600"
                  placeholder="Email"
                />
              </div>
              <input
                className="rounded-2xl border border-stone-300 bg-white px-4 py-3 outline-none focus:border-emerald-600"
                placeholder="County"
              />
              <textarea
                className="min-h-32 rounded-2xl border border-stone-300 bg-white px-4 py-3 outline-none focus:border-emerald-600"
                placeholder="What concerns you about possible restrictions?"
              />
              <label className="flex items-start gap-3 text-sm leading-6 text-stone-650">
                <input type="checkbox" className="mt-1" />I agree that IHTA may contact me. I
                understand this form is not for medical advice or disease-treatment claims.
              </label>
              <button
                type="button"
                className="rounded-full bg-stone-950 px-6 py-3 font-black text-white transition hover:bg-emerald-800"
              >
                Submit story
              </button>
            </form>
          </Card>
        </div>
      </section>

      <section id="faq" className="bg-stone-100 px-5 py-20">
        <div className="mx-auto max-w-4xl">
          <SectionHeader kicker="FAQ" title="Short answers to obvious questions." />

          <div className="mt-10 grid gap-3">
            {faqs.map((item, index) => (
              <Accordion
                key={item.q}
                item={item}
                open={openFaq === index}
                onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
              />
            ))}
          </div>
        </div>
      </section>

      <footer className="bg-stone-950 px-5 py-12 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-600 text-xl font-black text-white">
                N
              </div>
              <div>
                <p className="font-black">Nutrition Choice Matters</p>
                <p className="text-sm text-stone-400">
                  Brought to you by the Irish Health Trade Association
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-xl leading-7 text-stone-300">
              A consumer-facing campaign for safe, informed supplement choice and proportionate,
              evidence-based regulation.
            </p>
            <p className="mt-3 text-sm font-bold text-emerald-300">Media contact: sg@ihta.org</p>
          </div>

          <div className="md:text-right">
            <p className="text-sm font-black uppercase tracking-[0.25em] text-emerald-300">
              Compliance note
            </p>
            <p className="mt-3 leading-7 text-stone-300">
              This website provides public information only. It does not provide medical advice and
              does not claim that food supplements treat, prevent or cure disease.
            </p>
          </div>
        </div>
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <NutritionChoiceMattersConsumerWebsite />
  </React.StrictMode>
);