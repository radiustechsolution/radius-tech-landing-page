"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";

import { GlowButton } from "@/components/ui/GlowButton";
import { DESKTOP_QUERY, useMediaQuery } from "@/lib/useMedia";
import { cn } from "@/lib/utils";
import { client } from "./data";
import {
  BrowserFrame,
  BusinessHome,
  G,
  MerchantDashboard,
  PhoneFrame,
  UpayHome,
} from "./Mocks";

const ease = [0.22, 1, 0.36, 1] as const;

const titleLines: { text: string; className?: string }[][] = [
  [{ text: "The Uduka" }],
  [
    {
      text: "fintech",
      className: "font-serif font-normal italic tracking-normal text-silver",
    },
    { text: "platform" },
  ],
];

function Title() {
  let wordIndex = 0;
  return (
    <h1 className="text-[40px] leading-[1.05] font-semibold tracking-[-0.035em] sm:text-6xl lg:text-[56px] xl:text-[68px]">
      {titleLines.map((line, li) => (
        <span key={li} className="block whitespace-nowrap">
          {line.map((part) =>
            part.text.split(" ").map((word) => {
              const i = wordIndex++;
              return (
                <span key={`${li}-${i}`}>
                  <span className="-mb-[0.12em] inline-block overflow-hidden pr-[0.06em] pb-[0.12em] align-bottom">
                    <span
                      className={cn(
                        "inline-block animate-rise",
                        part.className ?? "text-gradient",
                      )}
                      style={{ animationDelay: `${0.05 + i * 0.06}s` }}
                    >
                      {word}
                    </span>
                  </span>{" "}
                </span>
              );
            }),
          )}
        </span>
      ))}
    </h1>
  );
}

/** One layer of the scene: follows the mouse by `depth` and drifts on scroll. */
function Layer({
  mx,
  my,
  depth,
  scrollY,
  className,
  delay,
  children,
}: {
  mx: MotionValue<number>;
  my: MotionValue<number>;
  depth: number;
  scrollY: MotionValue<number>;
  className?: string;
  delay: number;
  children: React.ReactNode;
}) {
  const x = useTransform(mx, (v) => v * depth);
  const y = useTransform(
    [my, scrollY],
    ([v, s]: number[]) => v * depth + s * depth * 0.004,
  );
  return (
    <motion.div style={{ x, y }} className={cn("absolute", className)}>
      <motion.div
        initial={{ opacity: 0, y: 60, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.1, ease, delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

function Chip({
  icon,
  tone,
  title,
  sub,
}: {
  icon: Parameters<typeof G>[0]["name"];
  tone: "green" | "gold" | "blue";
  title: string;
  sub: string;
}) {
  const tones = {
    green: "bg-emerald-400/15 text-emerald-300",
    gold: "bg-amber-400/15 text-amber-300",
    blue: "bg-[#5b8cff]/15 text-[#a9c0ff]",
  };
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-ink-2/85 py-2.5 pr-4 pl-2.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)] backdrop-blur-md">
      <span
        className={cn("grid size-9 place-items-center rounded-xl", tones[tone])}
      >
        <G name={icon} className="size-[18px]" />
      </span>
      <span>
        <span className="block text-[13px] font-medium text-white">
          {title}
        </span>
        <span className="block text-[11px] text-silver-500">{sub}</span>
      </span>
    </div>
  );
}

/** The three products together: merchants dashboard behind, business app, then Upay in front. */
function Scene({ live }: { live: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const mxRaw = useMotionValue(0);
  const myRaw = useMotionValue(0);
  const mx = useSpring(mxRaw, { stiffness: 60, damping: 18, mass: 0.6 });
  const my = useSpring(myRaw, { stiffness: 60, damping: 18, mass: 0.6 });
  const { scrollY } = useScroll();
  const still = useMotionValue(0);
  const sy = live ? scrollY : still;

  const onMove = (e: React.PointerEvent) => {
    if (!live) return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mxRaw.set(((e.clientX - r.left) / r.width - 0.5) * 2);
    myRaw.set(((e.clientY - r.top) / r.height - 0.5) * 2);
  };
  const onLeave = () => {
    mxRaw.set(0);
    myRaw.set(0);
  };

  const rotY = useTransform(mx, (v) => v * 6);
  const rotX = useTransform(my, (v) => v * -5);

  return (
    <div
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative mx-auto h-[460px] w-full max-w-[560px] [perspective:1400px] sm:h-[540px] lg:h-[640px]"
    >
      <div className="absolute top-1/2 left-1/2 -z-10 size-[80%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(77,127,255,0.16),transparent)]" />

      <motion.div
        style={live ? { rotateY: rotY, rotateX: rotX } : undefined}
        className="absolute inset-0 [transform-style:preserve-3d]"
      >
        {/* Merchants dashboard (back) */}
        <Layer
          mx={mx}
          my={my}
          depth={-10}
          scrollY={sy}
          delay={0.15}
          className="top-[4%] right-[-6%] w-[86%] sm:right-[-4%]"
        >
          <BrowserFrame className="opacity-90">
            <MerchantDashboard className="h-[230px] sm:h-[270px]" />
          </BrowserFrame>
        </Layer>

        {/* Business app */}
        <Layer
          mx={mx}
          my={my}
          depth={14}
          scrollY={sy}
          delay={0.3}
          className="top-[22%] left-[2%] sm:top-[20%]"
        >
          <PhoneFrame dark className="w-[170px] -rotate-[7deg] sm:w-[200px]">
            <BusinessHome />
          </PhoneFrame>
        </Layer>

        {/* Upay (front) */}
        <Layer
          mx={mx}
          my={my}
          depth={26}
          scrollY={sy}
          delay={0.45}
          className="top-[14%] right-[8%] sm:right-[12%]"
        >
          <PhoneFrame className="w-[196px] rotate-[4deg] sm:w-[236px]">
            <UpayHome />
          </PhoneFrame>
        </Layer>

        {/* Floating moments */}
        <Layer
          mx={mx}
          my={my}
          depth={38}
          scrollY={sy}
          delay={0.9}
          className="bottom-[6%] left-[-2%] hidden sm:block"
        >
          <div className="animate-float">
            <Chip
              icon="send"
              tone="green"
              title="Transfer successful"
              sub="₦85,000 to Adaeze"
            />
          </div>
        </Layer>
        <Layer
          mx={mx}
          my={my}
          depth={34}
          scrollY={sy}
          delay={1.05}
          className="top-[2%] left-[8%] hidden sm:block"
        >
          <div className="animate-float [animation-delay:-2s]">
            <Chip
              icon="gift"
              tone="gold"
              title="Cashback earned"
              sub="+₦420 on airtime"
            />
          </div>
        </Layer>
        <Layer
          mx={mx}
          my={my}
          depth={42}
          scrollY={sy}
          delay={1.2}
          className="right-[-4%] bottom-[14%] hidden sm:block"
        >
          <div className="animate-float [animation-delay:-1s]">
            <Chip
              icon="link"
              tone="blue"
              title="Payment link paid"
              sub="Order #2041 · ₦230,000"
            />
          </div>
        </Layer>
      </motion.div>
    </div>
  );
}

export function UdukaHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const desktop = useMediaQuery(DESKTOP_QUERY);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const textY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative isolate overflow-hidden pt-[76px]"
    >
      <div className="bg-grid pointer-events-none absolute inset-0 -z-10" />

      <div className="container-x grid min-h-[calc(100dvh-76px)] items-center gap-6 pb-16 lg:grid-cols-12 lg:gap-8 lg:pb-0">
        <motion.div
          style={desktop ? { y: textY, opacity: textOpacity } : undefined}
          className="relative z-10 pt-10 lg:col-span-6 lg:pt-0"
        >
          {/* <p
            className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-silver-400"
            style={{ animationDelay: "0.05s" }}
          >
            <span className="size-1.5 animate-glow rounded-full bg-brand-400" />
            Prepared for {client.name}
          </p> */}

          <div className="mt-6">
            <Title />
          </div>

          <p
            className="mt-6 max-w-md animate-fade-up text-lg leading-relaxed text-silver-400"
            style={{ animationDelay: "0.35s" }}
          >
            Upay, Upay for Business and Upay for Merchants. Built for you by
            Radius Tech Solutions.
          </p>

          <div
            className="mt-10 flex animate-fade-up flex-col gap-3 sm:flex-row"
            style={{ animationDelay: "0.45s" }}
          >
            <GlowButton href="#platform" variant="primary" size="lg">
              Explore the Platform
            </GlowButton>
            {/* <GlowButton href="/#work" variant="outline" size="lg">
              See Our Work
            </GlowButton> */}
          </div>
        </motion.div>

        <div className="relative lg:col-span-6">
          <Scene live={desktop} />
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-linear-to-b from-transparent to-black/60" />
    </section>
  );
}
