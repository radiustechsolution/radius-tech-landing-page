/**
 * The Uduka platform: everything Radius Tech Solutions is building for Huomah Uduka.
 * One place for names and features, so every section of the page says the same thing.
 * No prices on this page, by design.
 */

export const client = {
  name: "Huomah Uduka",
  platform: "The Uduka Platform",
  brand: "Upay",
};

export type ProductKey =
  | "personal"
  | "business"
  | "merchants"
  | "admin-personal"
  | "admin-business"
  | "admin-merchants"
  | "website";

export type Product = {
  key: ProductKey;
  no: string;
  name: string;
  kind: string;
  platform: string;
  text: string;
  features: string[];
};

export const products: Product[] = [
  {
    key: "personal",
    no: "01",
    name: "Upay",
    kind: "Personal banking app",
    platform: "iOS & Android",
    text: "A full bank in your customers' pockets: send, spend, save and earn, all in one app.",
    features: [
      "Wallet",
      "Bank transfers",
      "Upay-to-Upay transfers",
      "Airtime, data & gift cards",
      "Virtual cards (NGN & USD)",
      "Physical card",
      "Target & fixed savings",
      "Rewards & cashback",
      "Scan & pay",
    ],
  },
  {
    key: "business",
    no: "02",
    name: "Upay for Business",
    kind: "Business banking app",
    platform: "iOS & Android",
    text: "Everything a business needs to get paid, hold funds safely and grow.",
    features: [
      "Product & payment links",
      "Escrow payments",
      "QR code payments",
      "Business loans",
      "Virtual card",
      "Target & fixed savings",
      "Airtime, data & gift cards",
      "Rewards & cashback",
    ],
  },
  {
    key: "merchants",
    no: "03",
    name: "Upay for Merchants",
    kind: "Payment gateway",
    platform: "Web app",
    text: "Lets any website or app accept payments through Upay, with a dashboard for every merchant.",
    features: [
      "Checkout page",
      "Merchant dashboard",
      "API keys & webhooks",
      "Transactions & refunds",
      "Settlements",
      "Developer docs",
    ],
  },
  {
    key: "website",
    no: "04",
    name: "Upay website",
    kind: "Landing page",
    platform: "Website",
    text: "The public face of the brand, built to win customers and send them to the apps.",
    features: ["Home", "Products", "Features", "Download links", "Support"],
  },
  {
    key: "admin-personal",
    no: "05",
    name: "Upay Admin",
    kind: "Personal banking admin",
    platform: "Web dashboard",
    text: "Your team's control room for every Upay customer.",
    features: ["Customers & KYC", "Transactions", "Cards", "Savings", "Reports"],
  },
  {
    key: "admin-business",
    no: "06",
    name: "Upay for Business Admin",
    kind: "Business banking admin",
    platform: "Web dashboard",
    text: "Approve businesses, review loans and watch escrow from one screen.",
    features: ["Business KYB", "Loans", "Escrow", "Payment links", "Reports"],
  },
  {
    key: "admin-merchants",
    no: "07",
    name: "Upay for Merchants Admin",
    kind: "Payment gateway admin",
    platform: "Web dashboard",
    text: "Onboard merchants, set fees and settle them on time.",
    features: ["Merchants", "Fees", "Settlements", "Disputes", "Reports"],
  },
];
