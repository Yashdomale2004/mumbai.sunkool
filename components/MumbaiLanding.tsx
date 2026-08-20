import Image from "next/image";
import FilmSelector from "@/components/FilmSelector";
import FaqAccordion from "@/components/FaqAccordion";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import GlowCard from "@/components/GlowCard";
import NanoLayerStack from "@/components/NanoLayerStack";
import StatReveal from "@/components/StatReveal";
import AnimatedNumber from "@/components/AnimatedNumber";
import ProtectionStats from "@/components/ProtectionStats";
import { Icon } from "@/components/LandingIcons";
import {
  Eyebrow,
  SectionHeading,
  SubHeading,
  Paragraph,
  CtaLink,
  IconCard,
} from "@/components/LandingBlocks";

/* ---------- content ---------- */

const films = [
  {
    name: "HD 70",
    vlt: 70,
    tser: 58,
    ir: 95,
    uv: 99,
    tagline:
      "A lighter, high-clarity grade for Mumbai drivers who want strong heat rejection without a heavily tinted look, even on hazy, humid afternoons.",
  },
  {
    name: "SK 70",
    vlt: 70,
    tser: 55,
    ir: 92,
    uv: 99,
    tagline:
      "A dependable everyday grade balancing visibility, heat rejection and UV protection through Mumbai's mix of coastal glare and stop-start traffic.",
  },
];

const performanceBenefits = [
  {
    icon: "thermometer" as const,
    title: "Cooler Cabin",
    description: "Lower interior temperature on humid Mumbai afternoons and long traffic waits.",
  },
  {
    icon: "eye" as const,
    title: "Clear Visibility",
    description: "Reduced glare off the sea and glass towers for more comfortable day and night driving.",
  },
  {
    icon: "shield" as const,
    title: "Better Protection",
    description: "Helps protect you and your car's interiors from Mumbai's year-round UV exposure.",
  },
];

const heatSpecs = [
  {
    title: "TSER",
    description: "Total Solar Energy Rejected — the proportion of solar energy rejected by the glazing system.",
  },
  {
    title: "IR Rejection",
    description: "How effectively the film helps block infrared energy.",
  },
  {
    title: "VLT",
    description: "Visible Light Transmission — how much visible light passes through the glass.",
  },
  {
    title: "UV Rejection",
    description: "The film's ability to reduce ultraviolet transmission.",
  },
];

const filmLayers = [
  {
    title: "Scratch Resistant Layer",
    description: "Durability and easy maintenance",
  },
  {
    title: "UV Protection Layer",
    description: "Blocks harmful UV rays",
  },
  {
    title: "Nano-Ceramic IR Layer",
    description: "High infrared heat rejection",
  },
  {
    title: "Optical Adhesive Layer",
    description: "Ensures clarity and stability",
  },
  {
    title: "Safety Base Film",
    description: "Shatter resistance and strength",
  },
];

const nanoStats = [
  { icon: "hex" as const, value: "Advanced", label: "Nano-Ceramic" },
  { icon: "sun" as const, value: "Upto 95%*", label: "Heat Rejection" },
  { icon: "uv" as const, value: "Upto 99%*", label: "UV Protection" },
  { icon: "eye" as const, value: "Crystal Clear", label: "Visibility" },
  { icon: "signal" as const, value: "Signal-safe", label: "Technology" },
  { icon: "shield" as const, value: "Long Lasting", label: "Durability" },
];

const whySunkoolFeatures = [
  {
    icon: "heat" as const,
    title: "Nano Ceramic Heat Rejection",
    description:
      "Designed to block infrared rays and help prevent excessive solar heat from entering your car.",
  },
  {
    icon: "uv" as const,
    title: "High UV Protection",
    description:
      "Up to 99–100% UV rejection across the SUNKOOL range, helping protect occupants and interiors.",
  },
  {
    icon: "eye" as const,
    title: "Optical Clarity",
    description: "Higher VLT variants let you enjoy heat protection without a heavily tinted look.",
  },
  {
    icon: "signal" as const,
    title: "Signal-safe Technology",
    description:
      "Metal-free nano-ceramic construction stays compatible with GPS, mobile phones and toll-tag systems.",
  },
];

const installSteps = [
  {
    title: "Vehicle Evaluation",
    description:
      "Your car's make, glass configuration and requirements are assessed to recommend a suitable film grade.",
  },
  {
    title: "Film Choice",
    description:
      "The right film is chosen based on heat rejection, clarity, appearance and your VLT requirement.",
  },
  {
    title: "Glass Preparation",
    description: "Every window is thoroughly cleaned and prepared ahead of installation.",
  },
  {
    title: "Film Application",
    description: "The film is precisely cut and applied to the glass by trained installers.",
  },
  {
    title: "Finalization & Inspection",
    description: "The completed installation is checked for edges, bubbles, clarity and final look.",
  },
  {
    title: "Warranty Registration",
    description: "Once installed, you can register the film under the terms of SUNKOOL's warranty policy.",
  },
];

const commuteAreas = [
  "Bandra",
  "Andheri",
  "Powai",
  "Lower Parel",
  "BKC",
  "Goregaon",
  "Malad",
  "Thane",
  "Navi Mumbai",
  "Borivali",
];

const installerLocations = [
  { area: "Bandra", region: "Mumbai West" },
  { area: "Powai", region: "Mumbai East" },
  { area: "Thane", region: "Thane / Mumbai Extended" },
];

const faqs = [
  {
    q: "What is the best window film for cars in Mumbai?",
    a: "This all depends on your priorities. If you are after visibility, you will probably require a film with higher VLT values. In case of solar heat rejection, you can use a film with lower VLT values in accordance with certain conditions.",
  },
  {
    q: "Can ceramic window film make my car cooler in Mumbai?",
    a: "Sure, such films will assist in blocking infrared radiation from penetrating into the car interior through the windows.",
  },
  {
    q: "Does SUNKOOL window film block UV rays?",
    a: "In accordance with the specifications, SUNKOOL will block up to 99–100% of harmful UV radiation with their window films.",
  },
  {
    q: "Will ceramic film affect GPS signal reception?",
    a: "In contrast to other metallic-based films, SUNKOOL ceramic films are produced with non-metallic technology and therefore will not affect signal reception.",
  },
  {
    q: "What VLT do I need in Mumbai?",
    a: "It depends on your own situation. The final VLT of your vehicle's glass is critical, and you have to take this into account.",
  },
  {
    q: "Is car window tint legal in Mumbai?",
    a: "You have to comply with certain glass requirements, including the final visible light transmission.",
  },
  {
    q: "Does dark window film mean better heat rejection?",
    a: "No, sometimes excellent engineering of the window film will help you achieve the highest infrared rejection level without being too dark.",
  },
  {
    q: "How long does SUNKOOL window film last?",
    a: "The warranty period will vary depending on the type of window film. You have to find out the current warranty period of the particular window film.",
  },
];

export { faqs };

export default function MumbaiLanding() {
  return (
    <>
      {/* 1. Hero — nav + hero together fill exactly one viewport (100svh);
          background photo is full-bleed object-fit: cover. */}
      <section className="city-hero bg-black">
        <div className="city-hero-media">
          <Image
            src="/images/mumbai-sedan.png"
            alt="Family driving past Chhatrapati Shivaji Maharaj Terminus (CSMT) with SUNKOOL heat-control window film"
            fill
            priority
            quality={100}
            sizes="100vw"
            className="city-hero-image"
          />
        </div>

        <div className="city-hero-content hero-reveal">
          <h1
            className="hero-headline headline"
            style={{ filter: "drop-shadow(0 2px 24px rgba(0,0,0,0.85))" }}
          >
            <span className="text-gradient-electric">Car Window Film in</span>{" "}
            <span className="text-sun">Mumbai</span>
          </h1>

          <p
            className="hero-subtext font-bold text-white"
            style={{ filter: "drop-shadow(0 2px 12px rgba(0,0,0,0.75))" }}
          >
            Mumbai&rsquo;s coastal heat, humidity and heavy traffic make driving uncomfortable
            fast. SUNKOOL nano-ceramic window film blocks infrared heat and UV rays while
            keeping visibility and signal clarity intact.
          </p>
        </div>
      </section>

      {/* Hero CTA — kept (not deleted), just moved below the fold so the first
          viewport is headline + intro line only, per the hero spec above. */}
      <section className="hero-cta-section relative w-full bg-black">
        <div className="container-lux flex justify-center py-10 sm:py-12">
          <a
            href="/contact"
            className="hero-cta-btn reveal-fade-up inline-flex items-center justify-center rounded-full bg-kool px-8 py-3.5 font-display text-base font-semibold text-black transition-[transform,box-shadow,background-color] duration-300 ease-[var(--ease-lux)] hover:-translate-y-0.5 hover:bg-glow hover:shadow-xl hover:shadow-kool/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-kool/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            Get a Film Recommendation &rarr;
          </a>
        </div>
      </section>


      {/* 2. Why Use Car Window Film in Mumbai? */}
      <section className="relative w-full bg-black">
        <div className="container-lux py-16 sm:py-20 lg:py-28">
          <p className="reveal-fade-up eyebrow text-gradient-sun">Mumbai Heat Protection</p>

          <h2 className="text-gradient-sun headline text-balance mt-4 text-[clamp(42px,4vw,64px)]">
            Why Use Car <span className="text-gradient-electric">Window Film in Mumbai?</span>
          </h2>

          <Paragraph className="mt-6 max-w-[760px]">
            Mumbai motorists have to deal with bright sun, glaring reflections, stop-and-go
            traffic and cars that heat up fast when left outside. Window film can solve several
            of these daily hassles without compromising visibility or connectivity.
          </Paragraph>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <IconCard
              icon="heat"
              color="kool"
              title="Decrease Cabin Heat"
              description="Nano-ceramic tint helps reflect the infrared rays trying to enter the vehicle through the windows, decreasing the heat that reaches the cabin — useful during Mumbai's warmer months."
            />
            <IconCard
              icon="glare"
              color="kool"
              title="Decrease Sun Glare"
              description="Bright sun and reflections off other vehicles and buildings can cause discomfort while driving. The right window film helps reduce sun glare without compromising visibility."
            />
            <IconCard
              icon="uv"
              color="kool"
              title="Protect Against UV Radiation"
              description="SUNKOOL window films offer UV rejection of up to 99–100%, helping decrease the risk of UV exposure inside the vehicle and offering additional protection for the interior."
            />
            <IconCard
              icon="seat"
              color="kool"
              title="Protect Your Car Interior"
              description="Long-term sunlight exposure leads to fading and deterioration of your dashboard, seats and upholstery. Window film adds an extra layer of protection from solar radiation."
            />
            <IconCard
              icon="signal"
              color="kool"
              title="Stay Connected"
              description="SUNKOOL nano-ceramic window tints are signal-safe and don't use metallic constructions, so GPS, mobile and toll-tag signals stay clear."
            />
            <IconCard
              icon="smile"
              color="kool"
              title="Accident Safety Protection"
              description="SUNKOOL window films help hold shattered glass together, reducing the risk of glass fragments flying into the cabin and potentially injuring children during an accident."
            />
          </div>
        </div>
      </section>

      {/* 3. Built for Mumbai Roads & Weather */}
      <section className="mumbai-heat-section relative w-full border-t border-white/10">
        <div className="container-lux relative py-16 sm:py-20 lg:py-28">
          <div className="grid gap-10 lg:grid-cols-[13fr_12fr] lg:gap-16">
            <div className="reveal-fade-up relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/10 lg:order-1 lg:aspect-auto lg:min-h-[420px]">
              <Image
                src="/images/mumbai-skyline-traffic.png"
                alt="Mumbai coastal skyline and expressway traffic near the Bandra-Worli Sea Link under intense midday sun"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            </div>

            <div>
              <Eyebrow color="kool">Built for Mumbai Roads &amp; Weather</Eyebrow>
              <SectionHeading>
                <span className="text-heat">Mumbai</span>{" "}
                <span className="text-heat">Heat?</span>{" "}
                <span className="text-gradient-electric">Control It With</span>{" "}
                <Image
                  src="/images/logo-mark.png"
                  alt="Sunkool"
                  width={613}
                  height={123}
                  className="inline-block h-[0.85em] w-auto align-baseline"
                />
              </SectionHeading>

              <Paragraph className="mt-6">
                Whether you&rsquo;re commuting through Mumbai&rsquo;s busy roads, driving in the
                afternoon or leaving your vehicle parked outdoors, solar heat can quickly make the
                cabin uncomfortable. A good window film addresses heat, glare and UV exposure
                together &mdash; and you don&rsquo;t necessarily need an extremely dark film to
                get meaningful heat rejection.
              </Paragraph>

              <div className="reveal-stagger mt-8 grid grid-cols-2 gap-6">
                {[
                  { icon: "sun" as const, label: "Intense coastal sunlight and humidity through peak daytime hours" },
                  { icon: "road" as const, label: "Long drives along the Western Express Highway & Eastern Express Highway" },
                  { icon: "traffic" as const, label: "Traffic through Andheri, Bandra and Lower Parel" },
                  {
                    icon: "pin" as const,
                    label: "Daily commutes across Powai, BKC, Goregaon & beyond",
                  },
                ].map((item) => (
                  <div key={item.label}>
                    <span className="text-kool">
                      <Icon name={item.icon} />
                    </span>
                    <p className="mt-3 text-[15px] leading-relaxed text-silver-soft sm:text-base">
                      {item.label}
                    </p>
                  </div>
                ))}
              </div>

              <p className="mt-8 text-sm leading-relaxed text-silver-soft">
                SUNKOOL also serves drivers across {commuteAreas.slice(5).join(", ")} and the
                wider Mumbai region.
              </p>

              <p className="mt-6 text-lg font-semibold text-white sm:text-xl">
                Less solar heat. Less glare. More comfortable driving.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Before / After */}
      <section className="comparison-section relative w-full border-t border-white/10">
        <div className="comparison-section__inner container-lux py-16 sm:py-20 lg:py-28">
          <div className="comparison-section__content mx-auto max-w-[720px] text-center">
            <Eyebrow color="white">See The Difference</Eyebrow>
            <SectionHeading>
              <span className="text-sun">Reduced Glare.</span>{" "}
              <span className="text-gradient-electric">Cooler Cabin.</span>
            </SectionHeading>
            <Paragraph className="mx-auto mt-6 max-w-[560px]">
              Drag the slider to see how SUNKOOL nano-ceramic film changes the light coming
              through the glass.
            </Paragraph>
          </div>

          <div className="comparison-section__slider-wrapper mt-10">
            <BeforeAfterSlider
              beforeSrc="/images/windshield-before.jpg"
              afterSrc="/images/windshield-after.jpg"
              beforeAlt="Harsh sunlight and glare through a car windshield without SUNKOOL window film"
              afterAlt="Reduced glare and a cooler cabin through a car windshield with SUNKOOL nano-ceramic window film"
            />
          </div>
        </div>
      </section>

      {/* 5. SUNKOOL Nano-Ceramic Technology */}
      <section className="relative w-full overflow-hidden border-t border-white/10 bg-black">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            background:
              "radial-gradient(120% 70% at 50% -10%, rgba(58,130,195,0.55) 0%, rgba(40,100,160,0.28) 35%, rgba(0,0,0,0) 75%)",
          }}
        />
        <div className="mx-auto w-full max-w-[1400px] px-6 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-28">
          <div className="grid gap-12 lg:grid-cols-[43fr_57fr] lg:gap-16">
            <div>
              <Eyebrow color="white">Why SUNKOOL for Car Window Film in Mumbai?</Eyebrow>
              <SectionHeading>
                <span className="text-sun">More Than Just</span>
                <br />
                <span className="text-gradient-electric">Dark Glass.</span>
              </SectionHeading>

              <Paragraph className="mt-6">
                A darker window doesn&rsquo;t necessarily equal superior heat rejection.
                Standard window tinting usually pays more attention to aesthetics, but darkness
                is not the only specification to consider when selecting a film.
              </Paragraph>
              <Paragraph className="mt-4">
                Nano-ceramic films are developed in a completely different way &mdash; ceramic
                particles are incorporated into the film structure to achieve infrared heat
                rejection while still allowing transparency and signals to pass through. Important
                specifications include heat rejection, infrared rejection, UV rejection, VLT,
                optical clarity, signal compatibility, film durability and installation quality.
              </Paragraph>

              <div className="reveal-stagger mt-10 grid gap-5 sm:grid-cols-2">
                {whySunkoolFeatures.map((feature) => (
                  <GlowCard
                    key={feature.title}
                    cornerGlow
                    className="rounded-2xl border border-white/10 bg-white/[0.03] p-7"
                  >
                    <span className="glow-card-icon text-kool">
                      <Icon name={feature.icon} />
                    </span>
                    <p className="text-gradient-silver mt-4 font-display text-lg font-semibold sm:text-xl">
                      {feature.title}
                    </p>
                    <p className="mt-2 text-[15px] leading-relaxed text-silver-soft sm:text-base sm:line-clamp-2 lg:line-clamp-1">
                      {feature.description}
                    </p>
                  </GlowCard>
                ))}
              </div>
            </div>

            <NanoLayerStack layers={filmLayers} />
          </div>

          <div className="reveal-stagger mt-14 grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/10 pt-12 sm:grid-cols-3 lg:grid-cols-6">
            {nanoStats.map((stat, index) => (
              <div key={stat.label} className="flex items-center gap-4">
                <span className="text-kool">
                  <Icon name={stat.icon} />
                </span>
                <div>
                  <p className="text-gradient-silver font-display text-base font-semibold sm:text-lg">
                    <StatReveal value={stat.value} index={index} />
                  </p>
                  <p className="text-sm text-silver-soft">{stat.label}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 text-xs text-fog">
            *Values vary based on film series and VLT selected.
          </p>

          <CtaLink href="/contact">Explore SUNKOOL Window Films &rarr;</CtaLink>
        </div>
      </section>

      {/* 6. Performance */}
      <section className="relative w-full border-t border-white/10 bg-black">
        <div className="container-lux py-16 sm:py-20 lg:py-28">
          <Eyebrow color="kool">Why Mumbai Car Owners Choose Heat Protection Film</Eyebrow>
          <SectionHeading>
            <span className="text-sun">Performance</span>{" "}
            <span className="text-gradient-electric">By The Numbers</span>
          </SectionHeading>

          <div className="reveal-stagger mt-10 grid gap-8 border-t border-white/10 pt-10 sm:grid-cols-3">
            <div>
              <p
                className="stat-value font-display text-4xl font-extrabold sm:text-5xl"
                aria-label="Up to 95 percent"
              >
                <span className="static-part">Up to&nbsp;</span>
                <AnimatedNumber end={95} />
                <span className="static-part">%</span>
              </p>
              <p className="mt-2 text-sm font-medium uppercase tracking-wide text-fog sm:text-base">
                IR Rejection
              </p>
            </div>

            <div>
              <p
                className="stat-value font-display text-4xl font-extrabold sm:text-5xl"
                aria-label="99 to 100 percent"
              >
                <AnimatedNumber end={99} />
                <span className="static-part">–</span>
                <AnimatedNumber end={100} />
                <span className="static-part">%</span>
              </p>
              <p className="mt-2 text-sm font-medium uppercase tracking-wide text-fog sm:text-base">
                UV Protection
              </p>
            </div>

            <div>
              <p
                className="stat-value font-display text-4xl font-extrabold sm:text-5xl"
                aria-label="100 percent"
              >
                <AnimatedNumber end={100} />
                <span className="static-part">%</span>
              </p>
              <p className="mt-2 text-sm font-medium uppercase tracking-wide text-fog sm:text-base">
                Signal Safe
              </p>
            </div>
          </div>

          <div className="reveal-stagger mt-10 grid gap-6 pt-10 sm:grid-cols-3">
            {performanceBenefits.map((benefit) => (
              <GlowCard
                key={benefit.title}
                cornerGlow
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-center"
              >
                <span className="text-kool mb-3 flex justify-center">
                  <Icon name={benefit.icon} />
                </span>
                <p className="text-gradient-silver font-display text-[15px] font-semibold sm:text-base">
                  {benefit.title}
                </p>
                <p className="mt-1 text-[15px] leading-relaxed text-silver-soft">
                  {benefit.description}
                </p>
              </GlowCard>
            ))}
          </div>

          <div className="reveal-stagger mt-10 grid gap-6 border-t border-white/10 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {heatSpecs.map((spec) => (
              <GlowCard
                key={spec.title}
                cornerGlow
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
              >
                <p className="font-display text-[15px] font-bold text-kool sm:text-base">{spec.title}</p>
                <p className="mt-1 text-[15px] leading-relaxed text-silver-soft">{spec.description}</p>
              </GlowCard>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Choose Your Film */}
      <section className="relative w-full border-t border-white/10 bg-black">
        <div className="container-lux py-16 sm:py-20 lg:py-28">
          <Eyebrow color="kool">Choose Your Film</Eyebrow>
          <SectionHeading>
            <span className="text-gradient-sun">Choose the Right Window</span>{" "}
            <span className="text-gradient-electric">Film for Your Car in Mumbai</span>
          </SectionHeading>

          <Paragraph className="mt-6 max-w-[760px]">
            There isn&rsquo;t one window film that is automatically right for every car. Your
            choice should depend on your vehicle&rsquo;s existing glass, required VLT, driving
            conditions and preferred level of heat rejection &mdash; not darkness alone.
          </Paragraph>

          <FilmSelector films={films} />

          <p className="mt-4 text-sm leading-relaxed text-fog">
            The published specifications are based on SUNKOOL&rsquo;s product information and
            may vary between batches.
          </p>

          <div className="mt-14 sm:mt-16 lg:mt-20">
            <SubHeading>Prefer a lighter appearance?</SubHeading>
            <Paragraph className="mt-3">
              HD 70 or SK 70 may be considered when visibility and a lighter appearance are
              important.
            </Paragraph>
          </div>

          <CtaLink href="/contact">
            Not sure which one is suitable for your car? Get a SUNKOOL recommendation &rarr;
          </CtaLink>

          <div className="reveal-fade-up mt-8 rounded-2xl border border-sun/30 bg-gradient-to-r from-black via-sun/10 to-sun/25 p-6 sm:p-7">
            <p className="text-[15px] leading-loose text-silver-soft sm:text-base sm:leading-loose">
              <span className="font-semibold text-sun">Is Car Window Film Legal in Mumbai?</span>{" "}
              SUNKOOL&rsquo;s regulations information references CMVR Rule 100 and IS 2553
              (Part 2): 2019 (Revision 1) for vehicle glazing and VLT standards. The VLT of your
              vehicle&rsquo;s glass itself is important, and not just the VLT advertised on the
              film packet &mdash; choosing window tint based on the film&rsquo;s VLT alone may be
              incorrect. Vehicle-glass regulations and enforcement requirements can change, so
              confirm the current applicable requirements and the final VLT of your vehicle
              glass before installation.
            </p>
          </div>

          <CtaLink href="/contact">
            Check the latest regulations before installation &rarr;
          </CtaLink>
        </div>
      </section>

      {/* 8. Professional Installation Process */}
      <section className="section-glow-bg relative w-full border-t border-white/10">
        <div className="mx-auto w-full max-w-[1500px] px-6 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
            {/* Text column */}
            <div>
              <p className="reveal-fade-up eyebrow font-bold text-kool">
                Professional Installation Process
              </p>
              <h2 className="reveal-fade-up headline text-gradient-silver text-balance mt-4 text-[clamp(2.5rem,4.5vw,4.25rem)]">
                <span className="text-sun">Professional Car Window</span>
                <br />
                <span className="text-gradient-electric">Film Installation in Mumbai</span>
              </h2>

              <Paragraph className="mt-6 max-w-[680px] lg:max-w-none">
                A good film application relies not only on the film itself but on every step
                around it. The installation affects the look of the film, its optical
                properties and its durability.
              </Paragraph>

              <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full bg-kool px-8 py-3.5 font-display text-base font-semibold text-black transition-[transform,box-shadow,background-color] duration-300 ease-[var(--ease-lux)] hover:-translate-y-0.5 hover:bg-glow hover:shadow-xl hover:shadow-kool/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-kool/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  Book Professional Installation
                </a>
                <a
                  href="/contact"
                  className="inline-flex items-center rounded-sm text-base font-semibold text-kool transition-colors hover:text-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-kool/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                >
                  Talk to SUNKOOL About Installation &rarr;
                </a>
              </div>
            </div>

            {/* Photo column */}
            <div className="installation-photo reveal-fade-up relative aspect-[16/10] w-full">
              <div className="relative h-full w-full overflow-hidden rounded-[22px] border border-white/10">
                <Image
                  src="/images/installation-hero.jpg"
                  alt="Professional technician installing window film on a car."
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/4"
                  style={{
                    background:
                      "linear-gradient(to right, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0) 100%)",
                  }}
                />
              </div>
            </div>
          </div>

          <div className="reveal-stagger mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {installSteps.map((step, index) => (
              <div
                key={step.title}
                className="reveal-card reveal-card-kool rounded-[18px] border border-white/10 bg-white/[0.03] p-7"
              >
                <span className="reveal-card-icon text-gradient-electric font-display text-3xl font-extrabold">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="text-gradient-silver mt-3 font-display text-lg font-semibold">
                  {step.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-silver-soft">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8.5 Find SUNKOOL in Mumbai */}
      <section className="relative w-full border-t border-white/10 bg-black">
        <div className="container-lux py-16 sm:py-20 lg:py-28">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow color="kool">Authorised SUNKOOL Installers</Eyebrow>
              <SectionHeading>
                <span className="text-sun">Authorised</span>{" "}
                <Image
                  src="/images/logo-mark.png"
                  alt="Sunkool"
                  width={613}
                  height={123}
                  className="inline-block h-[0.85em] w-auto align-baseline"
                />{" "}
                <span className="text-gradient-electric">Installers</span>
              </SectionHeading>
            </div>
            <CtaLink href="/contact">Contact for full list &rarr;</CtaLink>
          </div>

          <div className="reveal-stagger mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {installerLocations.map((loc) => (
              <GlowCard
                key={loc.area}
                cornerGlow
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
              >
                <span className="inline-flex items-center rounded-full border border-kool/30 bg-kool/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wide text-kool">
                  SUNKOOL Authorised Installer
                </span>

                <p className="text-gradient-silver mt-4 font-display text-2xl font-bold">
                  {loc.area}
                </p>
                <p className="text-sm text-fog">{loc.region}</p>

                <p className="mt-3 text-[15px] font-medium text-silver-soft">
                  Car Window Film Installation
                </p>

                <div className="mt-6 flex items-center gap-3">
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      `SUNKOOL authorised installer ${loc.area} Mumbai`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-kool bg-black/40 px-4 py-2.5 font-display text-sm font-semibold text-kool transition-colors duration-300 ease-[var(--ease-lux)] hover:bg-kool/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-kool/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                  >
                    <Icon name="gmapPin" className="h-4 w-4" />
                    Directions
                  </a>
                  <a
                    href="/contact"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-kool px-4 py-2.5 font-display text-sm font-semibold text-black transition-[transform,box-shadow,background-color] duration-300 ease-[var(--ease-lux)] hover:-translate-y-0.5 hover:bg-glow hover:shadow-lg hover:shadow-kool/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-kool/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
                  >
                    <Icon name="phone" className="h-4 w-4" />
                    Call
                  </a>
                </div>
              </GlowCard>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Get Car Window Film in Mumbai */}
      <section className="get-started-section relative w-full overflow-hidden border-y border-white/10 bg-black">
        <div className="container-lux relative z-[1] py-16 sm:py-20 lg:py-28">
          <div className="grid gap-12 md:grid-cols-[47fr_45fr] md:items-center md:gap-10 lg:gap-16">
            <div className="reveal-fade-up">
              <Eyebrow color="kool">Get Started</Eyebrow>
              <h2 className="headline mt-3 text-balance text-[clamp(36px,6.5vw,68px)] leading-[1.05] sm:mt-4">
                <span className="text-gradient-sun">Get Car Window</span>
                <br />
                <span className="text-gradient-electric">Film in Mumbai</span>
              </h2>
              <Paragraph className="mt-6 max-w-[620px]">
                Wanting to install car window film in Mumbai? SUNKOOL provides nano-ceramic
                window films tailored to their heat rejection, UV blocking, visibility and signal
                safety properties. Don&rsquo;t just choose a film by judging its darkness &mdash;
                go by its VLT, TSER, IR rejection, UV rejection and vehicle suitability. Tell us
                about your car type, your needs and your preferred visibility level.
              </Paragraph>

              <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
                <a
                  href="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-kool px-8 py-3.5 font-display text-base font-semibold text-black transition-[transform,box-shadow,background-color] duration-300 ease-[var(--ease-lux)] hover:-translate-y-0.5 hover:bg-glow hover:shadow-xl hover:shadow-kool/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-kool/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:w-auto"
                >
                  Get a Film Recommendation &rarr;
                </a>
                <a
                  href="/contact"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-kool bg-black/40 px-8 py-3.5 font-display text-base font-semibold text-kool transition-[transform,box-shadow,background-color] duration-300 ease-[var(--ease-lux)] hover:-translate-y-0.5 hover:bg-kool/10 hover:shadow-lg hover:shadow-kool/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-kool/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:w-auto"
                >
                  Contact SUNKOOL &rarr;
                </a>
              </div>
            </div>

            <ProtectionStats />
          </div>
        </div>
      </section>

      {/* 10. FAQ */}
      <section className="relative w-full border-t border-white/10 bg-black">
        <div className="container-lux py-16 sm:py-20 lg:py-28">
          <div className="mx-auto max-w-[720px] text-center">
            <SectionHeading>FAQ's</SectionHeading>
          </div>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      {/* 11. Final CTA */}
      <section className="relative w-full border-t border-white/10 bg-black">
        <div className="container-lux py-16 sm:py-20 lg:py-28">
          <div className="mx-auto max-w-[760px] text-center">
            <Eyebrow color="kool">Ready When You Are</Eyebrow>
            <SectionHeading>
              <span className="text-gradient-sun">Make Your Mumbai</span>{" "}
              <span className="text-gradient-electric">Drive More Comfortable</span>
            </SectionHeading>
            <Paragraph className="mx-auto mt-6 max-w-[620px]">
              Mumbai&rsquo;s heat and sunlight don&rsquo;t have to make every drive
              uncomfortable. Choose window film based on heat rejection, UV protection,
              visibility, VLT and installation quality &mdash; not just darkness.
            </Paragraph>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
              <a
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-kool px-8 py-3.5 font-display text-base font-semibold text-black transition-[transform,box-shadow,background-color] duration-300 ease-[var(--ease-lux)] hover:-translate-y-0.5 hover:bg-glow hover:shadow-xl hover:shadow-kool/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-kool/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                Find the Right SUNKOOL Film for Your Car
              </a>
              <a
                href="/contact"
                className="inline-flex items-center rounded-sm text-base font-semibold text-kool transition-colors hover:text-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-kool/60 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                Get a Quote &rarr;
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
