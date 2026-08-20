import { Eyebrow, Paragraph } from "@/components/LandingBlocks";

export default function Journal() {
  return (
    <section
      className="relative w-full overflow-hidden"
      style={{
        backgroundColor: "#000000",
        backgroundImage:
          "radial-gradient(ellipse 55% 100% at 50% 10%, rgba(14, 55, 82, 0.62) 0%, rgba(8, 34, 53, 0.42) 35%, rgba(3, 15, 24, 0.18) 58%, rgba(0, 0, 0, 0) 78%)",
        backgroundRepeat: "no-repeat",
        backgroundSize: "100% 100%",
      }}
    >
      <div className="container-lux relative py-20 sm:py-24 lg:py-28">
        <Eyebrow color="white">The Journal</Eyebrow>
        <h1 className="headline text-balance mt-4 text-[clamp(38px,6vw,72px)]">
          <span className="text-gradient-silver">Stories from the</span>
          <br />
          <span className="text-gradient-electric">cutting edge.</span>
        </h1>
        <Paragraph className="mt-6 max-w-2xl">
          Materials science, ownership guides and industry perspective &mdash; written by the
          people who engineer the film.
        </Paragraph>
      </div>
    </section>
  );
}
