import { cn } from "@/lib/utils";

/**
 * Drawn previews of the Upay products (HTML, not images), so they stay sharp on every screen.
 * Names and figures are samples.
 */

/* ------------------------------------------------------------------ */
/* Frames                                                              */
/* ------------------------------------------------------------------ */

export function PhoneFrame({
  children,
  className,
  dark,
}: {
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}) {
  return (
    <div
      className={cn(
        "relative aspect-[9/19] w-[230px] rounded-[42px] border border-white/15 bg-linear-to-b from-silver-200/40 via-silver-600/25 to-silver-300/30 p-[5px] shadow-[0_50px_100px_-30px_rgba(0,0,0,0.95),0_0_0_1px_rgba(0,0,0,0.6)]",
        className,
      )}
    >
      <div
        className={cn(
          "relative h-full overflow-hidden rounded-[37px]",
          dark ? "bg-[#0b1220] text-white" : "bg-[#f5f7fb] text-[#0e1525]",
        )}
      >
        <div className="absolute top-2.5 left-1/2 z-20 h-[18px] w-[72px] -translate-x-1/2 rounded-full bg-black" />
        <div
          className={cn(
            "absolute top-[13px] left-6 z-20 text-[9px] font-semibold",
            dark ? "text-white" : "text-[#0e1525]",
          )}
        >
          9:41
        </div>
        <div className="absolute top-[13px] right-6 z-20 flex items-center gap-1">
          <span className={cn("h-[7px] w-[12px] rounded-[2px] border", dark ? "border-white/70" : "border-[#0e1525]/70")} />
        </div>
        {children}
      </div>
    </div>
  );
}

export function BrowserFrame({
  children,
  className,
  url = "merchants.upay.ng",
}: {
  children: React.ReactNode;
  className?: string;
  url?: string;
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-white/12 bg-ink-3 shadow-[0_50px_100px_-30px_rgba(0,0,0,0.95)]",
        className,
      )}
    >
      <div className="flex h-8 items-center gap-1.5 border-b border-white/8 px-3">
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
        <span className="size-2 rounded-full bg-white/20" />
        <span className="mx-auto rounded-md bg-white/6 px-3 py-0.5 font-mono text-[9px] text-silver-500">
          {url}
        </span>
      </div>
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Small parts                                                         */
/* ------------------------------------------------------------------ */

type Glyph =
  | "send"
  | "phone"
  | "bolt"
  | "card"
  | "save"
  | "scan"
  | "link"
  | "qr"
  | "shield"
  | "loan"
  | "gift"
  | "chart"
  | "users"
  | "code";

const glyphs: Record<Glyph, React.ReactNode> = {
  send: <path d="M4 12h12M12 6l6 6-6 6" />,
  phone: <><rect x="7" y="3" width="10" height="18" rx="2" /><path d="M11 18h2" /></>,
  bolt: <path d="M13 3 6 13h5l-1 8 7-10h-5l1-8Z" />,
  card: <><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M3 10h18" /></>,
  save: <><path d="M5 10a7 7 0 0 1 14 0v4a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-4Z" /><path d="M10 10h4" /></>,
  scan: <><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" /><path d="M7 12h10" /></>,
  link: <><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></>,
  qr: <><rect x="4" y="4" width="6" height="6" rx="1" /><rect x="14" y="4" width="6" height="6" rx="1" /><rect x="4" y="14" width="6" height="6" rx="1" /><path d="M14 14h2v2h-2zM18 18h2v2h-2zM14 18h2" /></>,
  shield: <><path d="M12 3 5 6v5c0 4.5 3 8 7 10 4-2 7-5.5 7-10V6l-7-3Z" /><path d="m9 12 2 2 4-4" /></>,
  loan: <><path d="M4 18h16M6 18V10M10 18V10M14 18V10M18 18V10M3 8l9-5 9 5" /></>,
  gift: <><rect x="4" y="9" width="16" height="11" rx="1" /><path d="M12 9v11M4 13h16M12 9s-1-5-4-5-2 5 4 5ZM12 9s1-5 4-5 2 5-4 5Z" /></>,
  chart: <path d="M4 19V5M4 19h16M8 15v-4M12 15V8M16 15v-6" />,
  users: <><circle cx="9" cy="8" r="3" /><path d="M3 19a6 6 0 0 1 12 0M16 11a3 3 0 1 0 0-6M21 19a6 6 0 0 0-4-5.6" /></>,
  code: <path d="m8 8-4 4 4 4M16 8l4 4-4 4M13 6l-2 12" />,
};

export function G({ name, className }: { name: Glyph; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cn("size-4", className)}
    >
      {glyphs[name]}
    </svg>
  );
}

/** The Upay mark: a soft blue tile with a "u". */
export function UpayMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "grid size-6 place-items-center rounded-[8px] bg-linear-to-br from-[#5b8cff] to-[#1d4ed8] text-[12px] font-bold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35)]",
        className,
      )}
    >
      u
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* Screens                                                             */
/* ------------------------------------------------------------------ */

/** Upay (personal): home screen. */
export function UpayHome() {
  const actions: [Glyph, string][] = [
    ["send", "Transfer"],
    ["phone", "Airtime"],
    ["bolt", "Bills"],
    ["card", "Cards"],
    ["save", "Savings"],
    ["scan", "Scan & pay"],
  ];
  const recent: [string, string, string, boolean][] = [
    ["Adaeze Okafor", "Transfer", "-₦85,000", false],
    ["Cashback", "Rewards", "+₦420", true],
    ["MTN Airtime", "Bills", "-₦2,000", false],
  ];
  return (
    <div className="flex h-full flex-col px-3.5 pt-10 pb-3 text-[10px] [&>*]:shrink-0">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="grid size-7 place-items-center rounded-full bg-[#dde6ff] text-[10px] font-bold text-[#1d4ed8]">HU</span>
          <div>
            <p className="text-[8px] text-[#6b7487]">Good morning,</p>
            <p className="text-[11px] font-semibold">Huomah</p>
          </div>
        </div>
        <UpayMark className="size-6" />
      </div>

      <div className="relative mt-3 overflow-hidden rounded-[18px] bg-linear-to-br from-[#4f82ff] via-[#2a62f0] to-[#1a3fb8] p-3.5 text-white shadow-[0_14px_30px_-12px_rgba(29,78,216,0.7)]">
        <div className="absolute -top-8 -right-6 size-24 rounded-full bg-white/12" />
        <div className="absolute -bottom-10 left-10 size-24 rounded-full bg-white/8" />
        <p className="relative text-[8px] text-white/75">Total balance</p>
        <p className="relative mt-1 text-[19px] font-semibold tracking-tight">₦2,450,800<span className="text-[11px] text-white/70">.00</span></p>
        <div className="relative mt-2.5 flex items-center justify-between text-[8px] text-white/80">
          <span>Upay · 012 345 6789</span>
          <span className="rounded-full bg-white/20 px-2 py-0.5">Add money</span>
        </div>
      </div>

      <div className="mt-3 grid grid-cols-3 gap-2">
        {actions.map(([g, label]) => (
          <div key={label} className="flex flex-col items-center gap-1 rounded-xl bg-white py-2 shadow-[0_1px_0_rgba(14,21,37,0.04)]">
            <span className="grid size-6 place-items-center rounded-full bg-[#eef2ff] text-[#2a62f0]">
              <G name={g} className="size-3.5" />
            </span>
            <span className="text-[8px] text-[#3b4457]">{label}</span>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between rounded-xl bg-linear-to-r from-[#fff4dc] to-[#ffe9c2] px-3 py-2">
        <div>
          <p className="text-[8px] font-semibold text-[#8a5a00]">You earned ₦3,150 cashback</p>
          <p className="text-[7px] text-[#a87a2a]">this month</p>
        </div>
        <G name="gift" className="size-4 text-[#c8860a]" />
      </div>

      <p className="mt-3 text-[9px] font-semibold">Recent</p>
      <div className="mt-1.5 space-y-1.5">
        {recent.map(([who, what, amt, up]) => (
          <div key={who} className="flex items-center justify-between rounded-lg bg-white px-2.5 py-1.5">
            <div>
              <p className="text-[8.5px] font-medium">{who}</p>
              <p className="text-[7px] text-[#8a92a3]">{what}</p>
            </div>
            <span className={cn("text-[8.5px] font-semibold", up ? "text-[#0f9d6b]" : "text-[#0e1525]")}>{amt}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Upay for Business: home screen (dark). */
export function BusinessHome() {
  const bars = [38, 52, 44, 70, 58, 86, 74];
  return (
    <div className="flex h-full flex-col px-3.5 pt-10 pb-3 text-[10px] [&>*]:shrink-0">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[8px] text-white/50">Upay for Business</p>
          <p className="text-[11px] font-semibold">Uduka Stores Ltd</p>
        </div>
        <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 text-[7px] text-emerald-300">Verified</span>
      </div>

      <div className="mt-3 rounded-[18px] border border-white/10 bg-white/[0.04] p-3">
        <p className="text-[8px] text-white/50">Today&apos;s sales</p>
        <p className="mt-1 text-[18px] font-semibold tracking-tight">₦1,284,500</p>
        <div className="mt-2 flex h-12 items-end gap-1.5">
          {bars.map((h, i) => (
            <span key={i} className={cn("flex-1 rounded-t-[3px]", i === 5 ? "bg-[#5b8cff]" : "bg-white/15")} style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>

      <div className="mt-2.5 grid grid-cols-2 gap-2">
        {(
          [
            ["link", "Payment link"],
            ["qr", "QR code"],
            ["shield", "Escrow"],
            ["loan", "Loans"],
          ] as [Glyph, string][]
        ).map(([g, l]) => (
          <div key={l} className="flex items-center gap-2 rounded-xl border border-white/8 bg-white/[0.03] px-2.5 py-2">
            <G name={g} className="size-3.5 text-[#8fb0ff]" />
            <span className="text-[8.5px]">{l}</span>
          </div>
        ))}
      </div>

      <div className="mt-2.5 rounded-xl border border-white/8 bg-white/[0.03] p-2.5">
        <div className="flex items-center justify-between">
          <p className="text-[8.5px] font-medium">Escrow · Order #2041</p>
          <span className="rounded-full bg-amber-400/15 px-1.5 py-0.5 text-[7px] text-amber-300">Held</span>
        </div>
        <div className="mt-2 h-1 rounded-full bg-white/10">
          <div className="h-full w-2/3 rounded-full bg-linear-to-r from-[#5b8cff] to-[#8fb0ff]" />
        </div>
        <p className="mt-1.5 text-[7px] text-white/45">Released to you when the buyer confirms delivery</p>
      </div>
    </div>
  );
}

/** Upay for Merchants: dashboard (web). */
export function MerchantDashboard({ className }: { className?: string }) {
  const rows: [string, string, string, string][] = [
    ["TX-80412", "Card", "₦45,000", "Successful"],
    ["TX-80411", "Transfer", "₦12,500", "Successful"],
    ["TX-80410", "Upay", "₦230,000", "Successful"],
    ["TX-80409", "Card", "₦8,200", "Refunded"],
  ];
  const line = "M0 52 C 20 50, 30 36, 50 38 S 80 46, 100 30 S 140 12, 160 18 S 200 8, 240 4";
  return (
    <div className={cn("flex bg-[#f6f8fc] text-[#0e1525]", className)}>
      <aside className="hidden w-[118px] shrink-0 border-r border-[#e6eaf2] bg-white p-3 sm:block">
        <div className="flex items-center gap-1.5">
          <UpayMark className="size-5 text-[10px]" />
          <span className="text-[9px] font-semibold">Merchants</span>
        </div>
        <div className="mt-4 space-y-1 text-[8.5px] text-[#5b6476]">
          {["Overview", "Transactions", "Customers", "Payment links", "Settlements", "Developers"].map((l, i) => (
            <p key={l} className={cn("rounded-md px-2 py-1.5", i === 0 && "bg-[#eef2ff] font-medium text-[#1d4ed8]")}>{l}</p>
          ))}
        </div>
      </aside>
      <div className="min-w-0 flex-1 p-3.5">
        <div className="flex items-center justify-between">
          <p className="text-[11px] font-semibold">Overview</p>
          <span className="rounded-md bg-[#1d4ed8] px-2 py-1 text-[8px] font-medium text-white">Live mode</span>
        </div>
        <div className="mt-2.5 grid grid-cols-3 gap-2">
          {[
            ["Revenue", "₦18.4M", "+12.5%"],
            ["Payments", "3,284", "+8.1%"],
            ["Next settlement", "₦2.1M", "Tomorrow"],
          ].map(([k, v, d]) => (
            <div key={k} className="rounded-lg border border-[#e6eaf2] bg-white p-2">
              <p className="text-[7.5px] text-[#7a8396]">{k}</p>
              <p className="mt-0.5 text-[12px] font-semibold tracking-tight">{v}</p>
              <p className="text-[7px] text-[#0f9d6b]">{d}</p>
            </div>
          ))}
        </div>
        <div className="mt-2 rounded-lg border border-[#e6eaf2] bg-white p-2">
          <svg viewBox="0 0 240 60" className="h-[58px] w-full" preserveAspectRatio="none" aria-hidden>
            <defs>
              <linearGradient id="mx-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#2a62f0" stopOpacity="0.22" />
                <stop offset="1" stopColor="#2a62f0" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={`${line} L240 60 L0 60 Z`} fill="url(#mx-fill)" />
            <path d={line} fill="none" stroke="#2a62f0" strokeWidth="1.6" />
          </svg>
        </div>
        <div className="mt-2 overflow-hidden rounded-lg border border-[#e6eaf2] bg-white">
          {rows.map(([id, ch, amt, st]) => (
            <div key={id} className="grid grid-cols-4 border-b border-[#eef1f6] px-2 py-1.5 text-[7.5px] last:border-0">
              <span className="font-mono text-[#5b6476]">{id}</span>
              <span>{ch}</span>
              <span className="font-medium">{amt}</span>
              <span className={st === "Refunded" ? "text-[#b7791f]" : "text-[#0f9d6b]"}>{st}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
