"use client";

import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView } from "motion/react";

import { BeamCard } from "@/components/ui/BeamCard";
import { DESKTOP_QUERY, useMediaQuery } from "@/lib/useMedia";
import { cn } from "@/lib/utils";
import { client, products, type Product, type ProductKey } from "./data";
import {
  BrowserFrame,
  BusinessHome,
  G,
  MerchantDashboard,
  PhoneFrame,
  UpayHome,
  UpayMark,
} from "./Mocks";

const ease = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ */
/* Counts                                                              */
/* ------------------------------------------------------------------ */

function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const desktop = useMediaQuery(DESKTOP_QUERY);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView || !desktop) return;
    const c = animate(0, to, {
      duration: 1.2,
      ease,
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => c.stop();
  }, [inView, to, desktop]);
  // Phones and tablets show the number straight away (no counting).
  return <span ref={ref}>{desktop ? n : to}</span>;
}

const counts: [number, string][] = [
  [2, "Mobile apps"],
  [1, "Payment gateway"],
  [3, "Admin dashboards"],
  [1, "Website"],
];

/* ------------------------------------------------------------------ */
/* Card visuals                                                        */
/* ------------------------------------------------------------------ */

function PhonePeek({
  dark,
  children,
}: {
  dark?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="absolute inset-x-0 top-6 flex justify-center transition-transform duration-700 ease-out group-hover:-translate-y-3">
      <PhoneFrame dark={dark} className="w-[210px]">
        {children}
      </PhoneFrame>
    </div>
  );
}

function AdminPeek({ kind }: { kind: "personal" | "business" | "merchants" }) {
  const title = {
    personal: "Customers",
    business: "Business approvals",
    merchants: "Settlements",
  }[kind];
  const rows = {
    personal: [
      ["Adaeze Okafor", "Tier 3", "Verified"],
      ["Tunde Bakare", "Tier 2", "Verified"],
      ["Chioma Eze", "Tier 1", "Review"],
    ],
    business: [
      ["Uduka Stores Ltd", "KYB", "Approved"],
      ["Kano Grains Co.", "Loan", "Review"],
      ["Lekki Spa", "Escrow", "Held"],
    ],
    merchants: [
      ["ShopRite Online", "₦4.2M", "Paid"],
      ["Bolt Foods", "₦1.8M", "Paid"],
      ["Akure Mall", "₦620K", "Due"],
    ],
  }[kind];
  return (
    <div className="absolute inset-x-5 top-5 transition-transform duration-700 ease-out group-hover:-translate-y-2">
      <BrowserFrame url="admin.upay.ng">
        <div className="bg-[#f6f8fc] p-3 text-[#0e1525]">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <UpayMark className="size-5 text-[10px]" />
              <span className="text-[10px] font-semibold">{title}</span>
            </div>
            <span className="rounded-md bg-white px-2 py-0.5 text-[8px] text-[#7a8396] ring-1 ring-[#e6eaf2]">
              Search
            </span>
          </div>
          <div className="mt-2.5 overflow-hidden rounded-lg bg-white ring-1 ring-[#e6eaf2]">
            {rows.map(([a, b, c]) => (
              <div
                key={a}
                className="grid grid-cols-[1.6fr_1fr_1fr] items-center border-b border-[#eef1f6] px-2.5 py-2 text-[8.5px] last:border-0"
              >
                <span className="truncate font-medium">{a}</span>
                <span className="text-[#5b6476]">{b}</span>
                <span
                  className={cn(
                    "justify-self-start rounded-full px-1.5 py-0.5 text-[7.5px] font-medium",
                    c === "Review" || c === "Due" || c === "Held"
                      ? "bg-amber-100 text-amber-700"
                      : "bg-emerald-50 text-emerald-700",
                  )}
                >
                  {c}
                </span>
              </div>
            ))}
          </div>
        </div>
      </BrowserFrame>
    </div>
  );
}

function WebsitePeek() {
  return (
    <div className="absolute inset-x-5 top-5 transition-transform duration-700 ease-out group-hover:-translate-y-2">
      <BrowserFrame url="upay.ng">
        <div className="relative overflow-hidden bg-[#0b1220] px-5 pt-5 pb-6 text-white">
          <div className="absolute -top-10 -right-10 size-40 rounded-full bg-[#2a62f0]/40 blur-2xl" />
          <div className="relative flex items-center justify-between text-[8px] text-white/60">
            <span className="flex items-center gap-1.5 text-[10px] font-semibold text-white">
              <UpayMark className="size-4 text-[9px]" /> Upay
            </span>
            <span className="hidden gap-3 sm:flex">
              <span>Personal</span>
              <span>Business</span>
              <span>Merchants</span>
            </span>
          </div>
          <p className="relative mt-5 max-w-[70%] text-[17px] leading-tight font-semibold tracking-tight">
            Banking that moves at your speed
          </p>
          <p className="relative mt-1.5 text-[8.5px] text-white/55">
            Send, spend, save and get paid.
          </p>
          <div className="relative mt-3 flex gap-1.5">
            <span className="rounded-md bg-white px-2.5 py-1 text-[8px] font-semibold text-[#0b1220]">
              App Store
            </span>
            <span className="rounded-md bg-white/10 px-2.5 py-1 text-[8px] font-semibold">
              Google Play
            </span>
          </div>
        </div>
      </BrowserFrame>
    </div>
  );
}

function MerchantsPeek() {
  return (
    <div className="absolute inset-x-5 top-5 transition-transform duration-700 ease-out group-hover:-translate-y-2 md:right-[-6%]">
      <BrowserFrame>
        <MerchantDashboard className="h-[260px]" />
      </BrowserFrame>
    </div>
  );
}

const visuals: Record<ProductKey, { node: React.ReactNode; h: string }> = {
  personal: {
    node: (
      <PhonePeek>
        <UpayHome />
      </PhonePeek>
    ),
    h: "h-[300px]",
  },
  business: {
    node: (
      <PhonePeek dark>
        <BusinessHome />
      </PhonePeek>
    ),
    h: "h-[300px]",
  },
  merchants: { node: <MerchantsPeek />, h: "h-[260px]" },
  "admin-personal": { node: <AdminPeek kind="personal" />, h: "h-[210px]" },
  "admin-business": { node: <AdminPeek kind="business" />, h: "h-[210px]" },
  "admin-merchants": { node: <AdminPeek kind="merchants" />, h: "h-[210px]" },
  website: { node: <WebsitePeek />, h: "h-[260px]" },
};

const spans: Record<ProductKey, string> = {
  personal: "lg:col-span-6",
  business: "lg:col-span-6",
  merchants: "md:col-span-2 lg:col-span-7",
  website: "md:col-span-2 lg:col-span-5",
  "admin-personal": "lg:col-span-4",
  "admin-business": "lg:col-span-4",
  "admin-merchants": "md:col-span-2 lg:col-span-4",
};

/* ------------------------------------------------------------------ */
/* Card                                                                */
/* ------------------------------------------------------------------ */

function ProductCard({ p, i }: { p: Product; i: number }) {
  const v = visuals[p.key];
  const shown = p.features.slice(0, 5);
  const more = p.features.length - shown.length;
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, ease, delay: (i % 3) * 0.08 }}
      className={cn("min-h-0", spans[p.key])}
    >
      <BeamCard className="h-full" delay={-i * 0.9} speed={7 + (i % 3)}>
        <div className="relative flex h-full flex-col">
          <div className={cn("relative overflow-hidden", v.h)}>
            {v.node}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-linear-to-b from-transparent to-ink-2" />
          </div>

          <div className="relative flex flex-1 flex-col p-6 md:p-7">
            <div className="flex items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-silver-500">
              <span>{p.no}</span>
              <span className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] tracking-[0.15em]">
                {p.platform}
              </span>
            </div>
            <h3 className="mt-4 text-xl font-medium tracking-tight text-white md:text-2xl">
              {p.name}
            </h3>
            <p className="mt-1 text-sm text-silver-500">{p.kind}</p>
            <p className="mt-3 max-w-md text-[15px] leading-relaxed text-silver-400">
              {p.text}
            </p>
            <div className="mt-5 flex flex-wrap gap-1.5">
              {shown.map((f) => (
                <span
                  key={f}
                  className="rounded-full border border-white/8 bg-white/[0.03] px-2.5 py-1 text-[12px] text-silver-300"
                >
                  {f}
                </span>
              ))}
              {more > 0 ? (
                <span className="rounded-full px-2.5 py-1 text-[12px] text-silver-500">
                  +{more} more
                </span>
              ) : null}
            </div>
          </div>
        </div>
      </BeamCard>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export function Platform() {
  const gridRef = useRef<HTMLDivElement>(null);

  const onPointerMove = (e: React.PointerEvent) => {
    gridRef.current
      ?.querySelectorAll<HTMLElement>(".beam-card")
      .forEach((card) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--x", `${e.clientX - r.left}px`);
        card.style.setProperty("--y", `${e.clientY - r.top}px`);
      });
  };

  return (
    <section id="platform" className="relative scroll-mt-24 py-28 md:py-36">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, ease }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-silver-500">
              The platform
            </p>
            <h2 className="mt-4 text-4xl leading-[1.05] font-semibold tracking-[-0.03em] md:text-5xl xl:text-6xl">
              <span className="text-gradient">Seven products.</span>
              <br />
              <span className="text-gradient">One</span>{" "}
              <span className="font-serif font-normal italic tracking-normal text-silver">
                connected
              </span>{" "}
              <span className="text-gradient">platform</span>
            </h2>
            <p className="mt-5 max-w-lg text-lg text-silver-400">
              Every app, dashboard and page shares one secure core, so a
              customer, a business and a merchant all move money through the
              same system.
            </p>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, ease, delay: 0.1 }}
            className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:col-span-5"
          >
            {counts.map(([n, label]) => (
              <div key={label} className="bg-ink-2 p-5">
                <dt className="text-4xl font-semibold tracking-tight text-silver md:text-5xl">
                  <Count to={n} />
                </dt>
                <dd className="mt-1 text-sm text-silver-500">{label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <div
          ref={gridRef}
          onPointerMove={onPointerMove}
          className="spot-grid mt-14 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12"
        >
          {products.map((p, i) => (
            <ProductCard key={p.key} p={p} i={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease }}
          className="mt-4"
        >
          <BeamCard delay={-3} speed={9}>
            <div className="relative flex flex-col gap-5 p-6 md:flex-row md:items-center md:gap-8 md:p-8">
              {/* <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-silver-200">
                <G name="shield" className="size-6" />
              </span> */}
              <div>
                <h3 className="text-xl font-medium tracking-tight text-white md:text-2xl">
                  To be built exclusively for {client.name}
                </h3>
                <p className="mt-1.5 max-w-2xl text-silver-400">
                  You will have full ownership of the platform. It is developed
                  for you alone and never shared with anyone else.
                </p>
              </div>
            </div>
          </BeamCard>
        </motion.div>
      </div>
    </section>
  );
}
