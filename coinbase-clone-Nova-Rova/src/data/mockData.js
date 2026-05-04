export const topNavItems = [
  "Cryptocurrencies",
  "Individuals",
  "Businesses",
  "Institutions",
  "Developers",
  "Company",
];

export const megaMenuContent = {
  Cryptocurrencies: {
    groups: [],
    promo: null,
  },
  Individuals: {
    groups: [
      {
        title: "For individuals",
        items: [
          { title: "Buy and sell", description: "Buy, sell, and use crypto", path: "#" },
          { title: "Advanced", description: "Professional-grade trading tools", path: "#" },
          {
            title: "Base App",
            description: "Post, earn, trade, and chat, all in one place",
            path: "#",
          },
          { title: "Earn", description: "Stake your crypto and earn rewards", path: "#" },
          { title: "Coinbase One", description: "Get zero trading fees and more", path: "#" },
          {
            title: "Coinbase Wealth",
            description: "Institutional-grade services for UHNW",
            path: "#",
          },
        ],
      },
      {
        title: "More",
        items: [
          {
            title: "Private Client",
            description: "For trusts, family offices, UHNWIs",
            path: "#",
          },
          { title: "Credit Card", description: "Earn up to 4% bitcoin back", path: "#" },
          { title: "Onchain", description: "Dive into the world of onchain apps", path: "#" },
          { title: "Debit Card", description: "Spend crypto, get crypto back", path: "#" },
          { title: "Learn", description: "Crypto tips and guides", path: "/learn" },
        ],
      },
    ],
    promo: {
      title: "System Update 2025",
      description: "The next chapter of Coinbase. Live on X 12/17.",
      cta: "Learn more",
      ctaPath: "#",
    },
  },
  Businesses: {
    groups: [
      {
        title: "For businesses",
        items: [
          {
            title: "Business",
            description: "Crypto trading and payments for startups and SMBs",
            path: "#",
          },
          {
            title: "Payments",
            description: "The stablecoin payments stack for commerce platforms",
            path: "#",
          },
          { title: "Asset Listings", description: "List your asset on Coinbase", path: "#" },
          {
            title: "Token Manager",
            description: "The platform for token distributions, vesting, and lockups",
            path: "#",
          },
        ],
      },
    ],
    promo: {
      title: "Commerce Payments Protocol",
      description: "A new standard for onchain payments.",
      cta: "Go to Payments",
      ctaPath: "#",
    },
  },
  Institutions: {
    groups: [
      {
        title: "Prime",
        items: [
          {
            title: "Trading and Financing",
            description: "Professional prime brokerage services",
            path: "#",
          },
          { title: "Custody", description: "Securely store all your digital assets", path: "#" },
          { title: "Staking", description: "Explore staking across our products", path: "#" },
          {
            title: "Onchain Wallet",
            description: "Institutional-grade wallet to get onchain",
            path: "#",
          },
        ],
      },
      {
        title: "Markets",
        items: [
          { title: "Exchange", description: "Spot markets for high-frequency trading", path: "#" },
          {
            title: "International Exchange",
            description: "Access perpetual futures markets",
            path: "#",
          },
          {
            title: "Derivatives Exchange",
            description: "Trade an accessible futures market",
            path: "#",
          },
          {
            title: "Verified Pools",
            description: "Transparent, verified liquidity pools",
            path: "#",
          },
        ],
      },
    ],
    promo: {
      title: "Our clients",
      description: "Trusted by institutions and government.",
      cta: "Learn more",
      ctaPath: "#",
    },
  },
  Developers: {
    groups: [
      {
        title: "Coinbase Developer Platform",
        items: [
          {
            title: "Payments",
            description: "Fast and global stablecoin payments with a single integration",
            path: "#",
          },
          {
            title: "Trading",
            description: "Launch crypto trading and custody for your users",
            path: "#",
          },
          {
            title: "Wallets",
            description: "Deploy customizable and scalable wallets for your business",
            path: "#",
          },
          {
            title: "Stablecoins",
            description: "Access USDC and Coinbase Custom Stablecoins",
            path: "#",
          },
        ],
      },
      {
        title: "Solutions for any company",
        items: [
          {
            title: "Banks & Brokerages",
            description:
              "Secure, regulated offerings for retail, private banking, & institutional clients",
            path: "#",
          },
          {
            title: "Payment Firms",
            description: "Near-instant, low-cost, global payment rails for modern providers",
            path: "#",
          },
          {
            title: "Startups",
            description: "Launch your business with the world's leader in crypto",
            path: "#",
          },
        ],
      },
    ],
    promo: {
      title: "World class crypto infrastructure",
      description: "Discover Coinbase's complete crypto-as-a-service platform.",
      cta: "Learn more",
      ctaPath: "#",
    },
  },
  Company: {
    groups: [
      {
        title: "Company",
        items: [
          { title: "About", description: "Powering the crypto economy", path: "#" },
          { title: "Careers", description: "Work with us", path: "#" },
          {
            title: "Affiliates",
            description: "Help introduce the world to crypto",
            path: "#",
          },
          { title: "Support", description: "Find answers to your questions", path: "#" },
          { title: "Blog", description: "Read the latest from Coinbase", path: "#" },
          { title: "Security", description: "The most trusted & secure", path: "#" },
        ],
      },
    ],
    promo: {
      title: "Learn all about Coinbase:",
      description: "We're building the open financial system.",
      cta: "Create your account",
      ctaPath: "/signup",
    },
  },
};

export const trendingAssets = [
  {
    id: "bitcoin",
    rank: 1,
    symbol: "BTC",
    name: "Bitcoin",
    price: "$87,240.53",
    change: "+2.74%",
    marketCap: "$1.72T",
    volume: "$29.1B",
  },
  {
    id: "ethereum",
    rank: 2,
    symbol: "ETH",
    name: "Ethereum",
    price: "$4,602.37",
    change: "+1.38%",
    marketCap: "$553B",
    volume: "$18.4B",
  },
  {
    id: "solana",
    rank: 3,
    symbol: "SOL",
    name: "Solana",
    price: "$196.90",
    change: "+4.24%",
    marketCap: "$89.4B",
    volume: "$3.2B",
  },
  {
    id: "cardano",
    rank: 4,
    symbol: "ADA",
    name: "Cardano",
    price: "$0.98",
    change: "-1.02%",
    marketCap: "$34.7B",
    volume: "$1.4B",
  },
  {
    id: "xrp",
    rank: 5,
    symbol: "XRP",
    name: "XRP",
    price: "$1.31",
    change: "+0.82%",
    marketCap: "$71.9B",
    volume: "$2.8B",
  },
];

export const featuredCards = [
  {
    id: "btc-card",
    title: "Bitcoin",
    subtitle: "BTC",
    value: "$87,240.53",
    delta: "+2.74%",
  },
  {
    id: "eth-card",
    title: "Ethereum",
    subtitle: "ETH",
    value: "$4,602.37",
    delta: "+1.38%",
  },
  {
    id: "sol-card",
    title: "Solana",
    subtitle: "SOL",
    value: "$196.90",
    delta: "+4.24%",
  },
];

export const learnArticles = [
  {
    id: "wallets",
    title: "What is a crypto wallet?",
    summary: "Learn how wallets store your keys and keep your crypto secure.",
    level: "Beginner",
  },
  {
    id: "staking",
    title: "Staking in simple terms",
    summary: "Understand rewards, lock-up periods, and staking risks.",
    level: "Intermediate",
  },
  {
    id: "defi",
    title: "A quick guide to DeFi",
    summary: "Discover decentralized finance tools and common use cases.",
    level: "Advanced",
  },
];
