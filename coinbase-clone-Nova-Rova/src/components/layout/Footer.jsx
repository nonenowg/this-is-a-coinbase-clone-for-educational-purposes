import logo from "../../assets/logo.svg";

const footerColumns = [
  {
    title: "Company",
    links: [
      "About",
      "Careers",
      "Affiliates",
      "Blog",
      "Press",
      "Security",
      "Investors",
      "Vendors",
      "Legal & privacy",
      "Cookie policy",
      "Cookie preferences",
      "Digital Asset Disclosures",
    ],
  },
  {
    title: "Learn",
    links: [
      "Explore",
      "Market statistics",
      "Coinbase Bytes newsletter",
      "Crypto basics",
      "Tips & tutorials",
      "Crypto glossary",
      "Market updates",
      "What is Bitcoin?",
      "What is crypto?",
      "What is a blockchain?",
      "How to set up a crypto wallet?",
      "How to send crypto?",
      "Taxes",
    ],
  },
  {
    title: "Support",
    links: [
      "Help center",
      "Contact us",
      "Create account",
      "ID verification",
      "Account information",
      "Payment methods",
      "Account access",
      "Supported crypto",
      "Status",
    ],
  },
  {
    title: "Individuals",
    links: ["Buy & sell", "Earn free crypto", "Base App", "Coinbase One", "Debit Card"],
  },
  {
    title: "Businesses",
    links: ["Asset Listings", "Coinbase Business", "Payments", "Commerce", "Token Manager"],
  },
  {
    title: "Institutions",
    links: [
      "Prime",
      "Staking",
      "Exchange",
      "International Exchange",
      "Derivatives Exchange",
      "Verified Pools",
    ],
  },
  {
    title: "Developers",
    links: [
      "Developer Platform",
      "Base",
      "Server Wallets",
      "Embedded Wallets",
      "Base Accounts (Smart Wallets)",
      "Onramp & Offramp",
      "x402",
      "Trade API",
      "Paymaster",
      "OnchainKit",
      "Data API",
      "Verifications",
      "Node",
      "AgentKit",
      "Staking",
      "Faucet",
      "Exchange API",
      "International Exchange API",
      "Prime API",
      "Derivatives API",
    ],
  },
  {
    title: "Asset prices",
    links: [
      "Bitcoin price",
      "Ethereum price",
      "Solana price",
      "XRP price",
    ],
  },
  {
    title: "Stock prices",
    links: [
      "NVIDIA price",
      "Apple price",
      "Microsoft price",
      "Amazon price",
    ],
  },
];

function Footer() {
  return (
    <footer className="bg-[#f1f3f6]">
      <div className="mx-auto grid w-full max-w-[1260px] gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[120px_1fr]">
        <div>
          <img src={logo} alt="Coinbase" className="h-10 w-auto" />
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 2xl:grid-cols-9">
          {footerColumns.map((column) => (
            <div key={column.title}>
              <h3 className="text-base font-semibold text-slate-900">{column.title}</h3>
              <ul className="mt-3 space-y-2">
                {column.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-slate-500 transition-colors hover:text-[#0052ff]">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
