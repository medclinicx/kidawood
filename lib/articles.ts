export type CategorySlug = "stocks" | "investing" | "stock-management" | "finance";

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  subsections?: { heading: string; paragraphs: string[] }[];
}

export interface ArticleFaq {
  q: string;
  a: string;
}

export interface ArticleSource {
  label: string;
  url: string;
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  category: CategorySlug;
  primaryKeyword: string;
  secondaryKeywords: string[];
  publishedAt: string;
  updatedAt: string;
  readingMinutes: number;
  image: string;
  imageAlt: string;
  intro: string;
  takeaways?: string[];
  sections: ArticleSection[];
  faqs: ArticleFaq[];
  sources: ArticleSource[];
  status: "published" | "draft";
}

export interface Category {
  slug: CategorySlug;
  path: string;
  name: string;
  shortName: string;
  tagline: string;
  intro: string[];
  focus: string[];
}

export const CATEGORIES: Category[] = [
  {
    slug: "stocks",
    path: "/stocks",
    name: "Stock Market",
    shortName: "Stocks",
    tagline: "Company stocks, symbols and listing checks explained plainly.",
    intro: [
      "This section covers individual company stocks. Most readers arrive with a simple question: does this company have a stock, what is its symbol, and where is it traded. We answer that kind of question directly, then show the checks behind the answer so you can repeat them yourself.",
      "A search for a product or app name often looks like a search for a stock. Many well known products are made by private companies, by divisions of larger listed companies, or by organisations that do not issue shares at all. Telling those apart is a large part of what this section does.",
    ],
    focus: [
      "Whether a named company is publicly traded or private",
      "Stock symbols and the exchanges they trade on",
      "How to check a listing on SEC EDGAR and exchange directories",
      "Dividends and basic company filings, explained without jargon",
    ],
  },
  {
    slug: "investing",
    path: "/investing",
    name: "Investing",
    shortName: "Investing",
    tagline: "How investing and trading work, with the risks stated up front.",
    intro: [
      "Investing covers the practical side of the stock market: how accounts work, how orders are placed, and what strategies such as short selling or options actually involve. Each guide starts with a short answer, then works through the mechanics in order.",
      "Risk is part of every guide here, not a footnote. Where a strategy can lose more than the money put in, we say so early and explain why. Nothing in this section is a recommendation to buy, sell or trade anything. It is background reading so you can talk to a licensed adviser or broker with better questions.",
    ],
    focus: [
      "Brokerage and margin accounts, and how they differ",
      "Short selling, step by step, with its risks",
      "Stock options and pre-IPO investing, in plain terms",
      "Order types and common trading terms",
    ],
  },
  {
    slug: "stock-management",
    path: "/stock-management",
    name: "Stock Management",
    shortName: "Stock Management",
    tagline: "Software and systems for tracking physical stock and inventory.",
    intro: [
      "Stock also means the goods a business holds. This section is about managing that kind of stock: the software, barcode systems and day to day processes that help a shop, pharmacy, grocery store or warehouse know what it has, where it is, and when to reorder.",
      "The writing here is aimed at owners and managers comparing tools. We describe what a type of software does, which features matter in practice, and the questions worth asking a seller before you pay for anything. We do not publish rankings or prices, because both change often and depend on the size of the business.",
    ],
    focus: [
      "Barcode stock management software and scanners",
      "Pharmacy and grocery inventory needs",
      "Warehouse stock control and reorder points",
      "Inventory apps for small businesses",
    ],
  },
  {
    slug: "finance",
    path: "/finance",
    name: "Finance and Legal",
    shortName: "Finance",
    tagline: "Financial services, insurance and legal topics around stock.",
    intro: [
      "Finance and Legal covers the services that sit around the stock market rather than the market itself. That includes financial advisers, attorneys who handle stock fraud cases, stock throughput insurance, stock plan administration and questions about donating shares.",
      "These topics often involve regulated work and real money, so the guides here stick to explaining what a service is, when people usually need it, and what to check before hiring anyone. For a decision about your own money or a legal dispute, you need a licensed professional in your state, not a website article.",
    ],
    focus: [
      "What financial advisers do and how they are paid",
      "Stock fraud attorneys and how cases are assessed",
      "Stock throughput insurance, explained",
      "Stock plan administration and donating stock",
    ],
  },
];

export function getCategory(slug: CategorySlug): Category {
  return CATEGORIES.find((c) => c.slug === slug) as Category;
}

export const FINANCE_CATEGORIES: CategorySlug[] = ["stocks", "investing", "finance"];

export const ARTICLES: Article[] = [
  {
    slug: "myradar-stock",
    title: "MyRadar Stock: Is MyRadar Publicly Traded?",
    excerpt:
      "MyRadar is a weather app made by a private company, ACME AtronOmatic. It has no stock symbol and its shares are not traded on any exchange.",
    category: "stocks",
    primaryKeyword: "MyRadar stock",
    secondaryKeywords: ["MyRadar stock symbol", "My Radar stock", "is MyRadar publicly traded"],
    publishedAt: "2026-11-10",
    updatedAt: "2026-11-10",
    readingMinutes: 5,
    image: "/images/myradar-stock-weather-radar.svg",
    imageAlt:
      "Simple illustration of a weather radar sweep over a map, with a chart line that ends in a question mark",
    intro:
      "No. MyRadar is not publicly traded. MyRadar is a weather radar app made by ACME AtronOmatic, a private company based in the United States. The company has no stock symbol, it is not listed on the NYSE, Nasdaq or any other exchange, and there are no MyRadar shares for the public to buy or sell.",
    takeaways: [
      "MyRadar is not publicly traded. The app is made by ACME AtronOmatic, a private company, so there is no MyRadar stock symbol and no shares the public can buy.",
      "A well known app does not make a listed company. A product can be a household name while the company behind it stays private.",
      "You can check any US company yourself in SEC EDGAR and in the NYSE and Nasdaq directories. No registration and no symbol means the company is private.",
      "If a website shows a MyRadar share price, match the full legal company name before believing it, because the page may be about a different business with a similar name.",
    ],
    sections: [
      {
        heading: "Why people search for MyRadar stock",
        paragraphs: [
          "MyRadar is a widely used weather app, and popular products often look like stock market names. When an app has millions of users, it is natural to assume the company behind it trades on an exchange. Searches for a MyRadar stock symbol or share price come from that assumption.",
          "An app name is not a company listing, though. A product can be a household name while the company behind it stays private. Private companies are owned by their founders, employees and private investors, and their ownership stakes do not trade in public markets.",
        ],
      },
      {
        heading: "Who makes MyRadar",
        paragraphs: [
          "MyRadar is developed by ACME AtronOmatic, a software company known for weather data and radar display products. The app shows radar imagery, forecasts, hurricane tracking and weather alerts, and the company also supplies weather data services to businesses and media organisations.",
          "None of that activity requires a public listing. A company only becomes publicly traded when it registers shares and lists them on an exchange, usually through an initial public offering. ACME AtronOmatic has not done that for MyRadar or for itself, so there is no ticker to look up.",
        ],
      },
      {
        heading: "How to check whether any company is publicly traded",
        paragraphs: [
          "You do not need to take a website's word for this. There are two free official checks that settle the question for any US company, and they take a few minutes.",
        ],
        subsections: [
          {
            heading: "Search SEC EDGAR",
            paragraphs: [
              "The US Securities and Exchange Commission runs EDGAR, a public database of company filings. Companies that sell shares to the public must register and file reports there. EDGAR has a company search by name and by ticker. If a name search finds no registered company and no filings, that is strong evidence the company is private.",
            ],
          },
          {
            heading: "Check the exchange listings",
            paragraphs: [
              "The NYSE and Nasdaq both publish directories of their listed companies, and each listed company has a symbol, usually one to five letters. If a company appears in neither directory and has no symbol assigned, it is not traded on those exchanges. Smaller US companies can trade over the counter, and those also appear in market databases with an assigned symbol, so a complete absence of a symbol points the same way.",
            ],
          },
        ],
      },
      {
        heading: "What if a website shows a MyRadar share price",
        paragraphs: [
          "Treat it with care. Data sites sometimes create pages for names that are not traded companies, and unrelated companies can have similar names. Before believing any price page, match the full legal company name and the exchange, then confirm the symbol in EDGAR. If the company described on the page is not ACME AtronOmatic, the page is about a different business that happens to share part of the name.",
          "There is also no legitimate way to buy pre-IPO MyRadar shares through a general investing app, because there are no public shares. Anyone offering MyRadar stock for sale to the public should be checked very carefully with the SEC resources linked below before any money changes hands.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the MyRadar stock symbol?",
        a: "There is none. MyRadar's maker, ACME AtronOmatic, is a private company, so no exchange has assigned it a symbol.",
      },
      {
        q: "Can I invest in MyRadar through a parent company?",
        a: "No parent company listing is available. ACME AtronOmatic is independent and private, so there is no listed parent whose shares give exposure to MyRadar.",
      },
      {
        q: "Could MyRadar go public in the future?",
        a: "Any private company can choose to hold an initial public offering later, but that requires SEC registration and filings that would appear in EDGAR. Until filings appear there, treat claims about an upcoming listing as unverified.",
      },
    ],
    sources: [
      { label: "SEC EDGAR company search", url: "https://www.sec.gov/edgar/searchedgar/companysearch" },
      { label: "Investor.gov, the SEC's investor education site", url: "https://www.investor.gov/" },
    ],
    status: "published",
  },
  {
    slug: "how-to-short-a-stock-on-etrade",
    title: "How to Short a Stock on E*TRADE: A Beginner's Guide",
    excerpt:
      "Short selling means borrowing shares, selling them, and hoping to buy them back for less. It needs a margin account, and losses can grow without limit.",
    category: "investing",
    primaryKeyword: "how to short stocks on ETRADE",
    secondaryKeywords: ["how to short stock ETRADE", "short selling E*TRADE", "how to short a stock"],
    publishedAt: "2026-11-10",
    updatedAt: "2026-11-10",
    readingMinutes: 8,
    image: "/images/short-selling-etrade-chart.svg",
    imageAlt:
      "Simple illustration of a price chart sloping downward, with a warning marker showing that a rising price increases the loss",
    intro:
      "Short selling is a way to take a position that gains when a share price falls. On a brokerage platform such as E*TRADE, it is done from a margin account: you borrow shares, sell them at the current price, and later buy them back to return them. If the price fell, you keep the difference. If it rose, you pay the difference, and because a price can keep rising, the possible loss has no fixed limit.",
    takeaways: [
      "Short selling means borrowing shares, selling them, and buying them back later. You gain if the price falls and lose if it rises.",
      "Short selling needs a margin account with short selling enabled. It is not available in a cash account or a retirement account.",
      "The possible loss has no fixed limit, because a share price can keep rising and the shares still have to be bought back.",
      "A short position is closed with a buy to cover order, and interest, borrow fees and any dividends owed while the position was open add to the cost.",
    ],
    sections: [
      {
        heading: "What short selling is",
        paragraphs: [
          "A normal investment buys first and sells later, hoping the price rises. Short selling reverses the order. You sell first, using shares borrowed from your broker, and buy later to close the position. The trade profits from a fall instead of a rise.",
          "The borrowed shares are a real obligation. While the position is open you owe those shares back, you may be charged interest on the borrowing, and you are responsible for any dividends paid while you hold the short position. Your broker can also require you to close the position if the borrowed shares are recalled or if your account no longer meets its requirements.",
        ],
      },
      {
        heading: "The account you need",
        paragraphs: [
          "Short selling cannot be done in a standard cash account or a retirement account. Brokers, including E*TRADE, require a margin account with short selling enabled. A margin account lets you borrow against the value of your account, and it comes with minimum balance rules and maintenance requirements set by regulation and by the broker's own policies.",
          "Approval is not automatic. The broker reviews the application, and margin accounts require the account holder to keep a required minimum equity. If the value of the account falls below the maintenance level, the broker issues a margin call, which means adding funds or closing positions, and the broker may close positions itself if the call is not met.",
        ],
      },
      {
        heading: "The general steps on a brokerage platform",
        paragraphs: [
          "Menu names and screen layouts change over time, so this is the sequence in general terms rather than a map of one app's screens. The order of events is the same on most platforms.",
        ],
        subsections: [
          {
            heading: "Check the stock can be borrowed",
            paragraphs: [
              "Not every stock is available to short. The broker needs shares it can lend, and some stocks are marked as hard to borrow or unavailable. The stock's quote or order page usually shows whether short selling is available and, where relevant, that borrow costs apply.",
            ],
          },
          {
            heading: "Place a sell to open order",
            paragraphs: [
              "A short sale is entered as a sell order on a stock you do not own, often labelled sell short or sell to open. You choose the number of shares and the order type, such as a market order or a limit order, in the same way as a normal sale. When it fills, the shares are sold and the proceeds are credited to the margin account, but they are not fully yours to withdraw, because the position is still open.",
            ],
          },
          {
            heading: "Watch the position and the margin level",
            paragraphs: [
              "An open short position is marked to the market price every day. A rising price increases what you owe and reduces your account equity. Many traders decide in advance the price at which they will close the position if the trade moves against them, because waiting and hoping is not a plan when losses are open ended.",
            ],
          },
          {
            heading: "Buy to cover to close",
            paragraphs: [
              "Closing is done with a buy to cover order for the same number of shares. The bought shares are returned to the lender and the position ends. Your result is the difference between the selling price and the buying price, minus interest, borrow fees and any dividend amounts you owed while the position was open.",
            ],
          },
        ],
      },
      {
        heading: "The risks, stated plainly",
        paragraphs: [
          "The main risk is the shape of the loss. When you buy a stock, the most you can lose is the money you paid, because a price cannot fall below zero. When you short a stock, the price can rise far above your selling price, and you have to buy back at that higher price. There is no ceiling on how high a price can go, so there is no fixed limit to the loss.",
          "Short positions can also move very fast. If many short sellers try to close at the same time, their buying pushes the price up further, a pattern known as a short squeeze. Add margin rules on top: a position can be closed for you at the worst moment if your account equity is too low. For these reasons, regulators and brokers treat short selling as an advanced strategy, and beginners usually start by learning it on paper before risking real money, if they use it at all.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need a margin account to short a stock on E*TRADE?",
        a: "Yes. Short selling requires a margin account with short selling enabled. It is not available in cash accounts or retirement accounts.",
      },
      {
        q: "What does buy to cover mean?",
        a: "It is the order that closes a short position. You buy the same number of shares you sold short, and those shares are returned to the broker that lent them.",
      },
      {
        q: "How much can I lose short selling?",
        a: "More than the value of the shares you sold. A share price can keep rising, and you must buy back at the higher price, so the loss has no fixed limit. Interest and fees add to it.",
      },
      {
        q: "Can my broker close my short position without asking me?",
        a: "Yes, in defined situations. If your account falls below its maintenance requirement, or the borrowed shares are recalled, the broker can close the position under the margin agreement.",
      },
    ],
    sources: [
      {
        label: "Investor.gov: introduction to short sales",
        url: "https://www.investor.gov/introduction-investing/investing-basics/glossary/short-sales",
      },
      {
        label: "Investor.gov: understanding margin accounts",
        url: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-29",
      },
    ],
    status: "published",
  },
  {
    slug: "barcode-stock-management-software",
    title: "Barcode Stock Management Software: How to Choose",
    excerpt:
      "Barcode stock management software records goods in and out by scanning labels instead of typing counts. Here is how it works and what to ask before buying.",
    category: "stock-management",
    primaryKeyword: "barcode stock management software",
    secondaryKeywords: ["barcode stock software", "stock barcode system", "barcode inventory software"],
    publishedAt: "2026-11-10",
    updatedAt: "2026-11-10",
    readingMinutes: 7,
    image: "/images/barcode-stock-management-software.svg",
    imageAlt:
      "Simple illustration of a handheld barcode scanner reading a label on a storage box, with rows of boxes on shelves",
    intro:
      "Barcode stock management software keeps track of the goods a business holds by scanning a label each time something arrives, moves or leaves. Every scan updates the record straight away, so the count on screen matches the shelf far more closely than a typed spreadsheet usually does. It is used by warehouses, pharmacies, grocery stores and smaller shops that have outgrown counting by hand.",
    takeaways: [
      "Barcode software updates the stock record with every scan as goods arrive, move or leave, so the count on screen stays close to what is on the shelf.",
      "The core features to look for are receiving records, low stock alerts at a reorder point you set, location tracking, and batch and expiry tracking for perishable or regulated goods.",
      "Pharmacies, grocery stores and warehouses set the same basic system up in different ways, from expiry reports in a pharmacy to bin locations and order picking in a warehouse.",
      "Before you buy, ask whether the system uses the barcodes already on your products, what hardware it works with, and how your data comes out if you leave, then run a short trial with your own products and staff.",
    ],
    sections: [
      {
        heading: "How a barcode stock system works",
        paragraphs: [
          "Each product, and sometimes each individual item, gets a label with a barcode that stands for a code in the system. That code links to the product record: its name, supplier, cost, storage location and how many are in stock. Staff scan the label with a handheld scanner, a phone or a fixed till scanner, and choose what the scan means, such as goods received, item sold, item moved or item written off.",
          "The value is in the routine, not the label itself. A scan takes a second and asks for no typing, so recording stock movements becomes part of the job rather than a separate task saved for the end of the week. Counts stay current, and the system can show who handled what and when, which makes errors and shrinkage easier to trace.",
        ],
      },
      {
        heading: "The core features to look for",
        paragraphs: [
          "Products differ, but the useful core is similar across most systems. Receiving and putaway records goods as they arrive and where they were stored. Stock levels update with every scan, and low stock alerts flag items that reach a reorder point the business sets itself. Location tracking matters once there is more than one shelf, room or site, because knowing you own something is of little use if nobody can find it.",
          "Beyond that, most businesses need batch and expiry date tracking if they handle anything perishable or regulated, a clear audit history of every adjustment, and reports on what sells, what sits and what was wasted. Integration also matters: many systems connect to tills, online shops and accounting software so a sale in one place reduces stock in the other.",
        ],
      },
      {
        heading: "How different businesses use it",
        paragraphs: [
          "The same basic system is set up quite differently depending on what is being counted.",
        ],
        subsections: [
          {
            heading: "Pharmacies",
            paragraphs: [
              "A pharmacy tracks medicines by batch and expiry date, and some items need a record of every movement. Barcode scanning at receiving and at the counter keeps those records as a byproduct of normal work, and expiry reports help staff pull stock before it goes out of date rather than finding it on the shelf.",
            ],
          },
          {
            heading: "Grocery stores",
            paragraphs: [
              "Grocery stock turns over quickly and much of it is perishable. Scanning deliveries in and sales out gives a running count for reordering, and date checks support rotation, so older stock is sold first. The main gain is fewer gaps on shelves and less food written off because it expired in a back room.",
            ],
          },
          {
            heading: "Warehouses",
            paragraphs: [
              "In a warehouse the problem is scale and location. Items are scanned into a bin or pallet position, scanned again when picked for an order, and scanned out at dispatch. That chain of scans is what allows a picker to be sent to the right shelf and an order to be checked before it leaves.",
            ],
          },
        ],
      },
      {
        heading: "Questions to ask before you buy",
        paragraphs: [
          "Start with your own stock, not the seller's feature list. How many products do you hold, how many movements happen on a busy day, and how many sites or storage areas are involved. Then ask how the system handles barcodes you already have, since many products arrive with a manufacturer's barcode that you will want to use rather than relabelling everything.",
          "Ask what hardware it works with and what happens if the internet connection drops mid shift. Ask how your data comes out if you leave, in a standard export you can open yourself. Check what training and support are included, and whether batch, expiry or multi location features cost extra, because those are often the features a growing business needs a year later. A short trial with your own products, scanned by your own staff, will tell you more than any demonstration.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the difference between barcode software and inventory software?",
        a: "Inventory software is the wider system that records what you hold. Barcode software is the part that identifies items by scanning. Most stock management products combine both, so scanning is how the inventory record gets updated.",
      },
      {
        q: "Do I need special scanners, or can staff use phones?",
        a: "Many systems work with phone cameras for light use, and with dedicated handheld scanners for busy receiving areas or warehouses. The right choice depends on scan volume and how rough the working conditions are.",
      },
      {
        q: "Can barcode software track expiry dates?",
        a: "Yes, systems that support batch tracking can record an expiry date when goods are scanned in, and report what is nearing that date. This is common in pharmacy and grocery setups.",
      },
    ],
    sources: [
      { label: "GS1: barcode standards and how barcodes work", url: "https://www.gs1.org/standards/barcodes" },
    ],
    status: "published",
  },
  {
    slug: "stock-rover-vs-seeking-alpha",
    title: "Stock Rover vs Seeking Alpha: Which Research Tool Fits You?",
    excerpt:
      "Stock Rover is a screening and portfolio workspace built on company data, while Seeking Alpha centres on analyst writing and Quant Ratings.",
    category: "investing",
    primaryKeyword: "Stock Rover vs Seeking Alpha",
    secondaryKeywords: ["Stock Rover vs Seeking Alpha", "Seeking Alpha vs Stock Rover", "Stock Rover pricing", "Seeking Alpha Premium price"],
    publishedAt: "2026-11-20",
    updatedAt: "2026-11-20",
    readingMinutes: 7,
    image: "/images/stock-rover-vs-seeking-alpha.svg",
    imageAlt:
      "Simple illustration of two research tools side by side: a stock screening table on the left and an analyst article with a rating badge on the right",
    intro:
      "Stock Rover and Seeking Alpha serve different jobs. Stock Rover is a research workspace for screening thousands of stocks on hundreds of financial metrics and tracking a portfolio against them. Seeking Alpha is an analysis platform where independent analysts write about stocks and where a data-driven Quant Rating grades each stock from Strong Buy to Strong Sell. If you want to find stocks by the numbers, Stock Rover is the stronger pick. If you want to read the case for and against a stock, Seeking Alpha is.",
    takeaways: [
      "Stock Rover is built around screening and comparison on company data, with more than 800 metrics on its top plans and research reports for stocks, ETFs and funds.",
      "Seeking Alpha is built around analyst articles and Quant Ratings, with a free Basic plan and Premium listed at $239 for the first year.",
      "Stock Rover paid plans start at $29 a month on annual billing, while Seeking Alpha PRO is listed at $1,920 for the first year, so the two sit at very different price points.",
      "Neither tool is a broker and neither gives personal advice. Your choice should follow how you research: by the numbers, by reading analysis, or both.",
    ],
    sections: [
      {
        heading: "What each tool is",
        paragraphs: [
          "Stock Rover is a web-based investment research and portfolio management platform. Its core is a screener that filters thousands of stocks and ETFs on financial metrics, a comparison table that lines stocks up side by side, and research reports that pull a company's fundamentals, income, risk and peer comparisons into one document. It also tracks portfolios, including accounts linked from a brokerage, and shows performance, sector exposure and dividend income in one place.",
          "Seeking Alpha is an investment analysis platform built on two things: articles written by independent analysts and a Quant Rating system that grades stocks and ETFs from Strong Buy to Strong Sell using metrics such as profitability and valuation. Around those it offers breaking market news, stock and ETF screeners, portfolio health checks, price alerts, and an AI research assistant called Ask Seeking Alpha. It also publishes earnings call insights and AI summary reports on the stocks you follow.",
          "The short version is that Stock Rover is a tool for working with data yourself, while Seeking Alpha is a place to read what other people think about a stock, backed by a data rating. Many investors use one of them as their main workspace and dip into the other when they need what it does best.",
        ],
      },
      {
        heading: "Screening and research compared",
        paragraphs: [
          "Screening is where the two differ most. Both offer a screener, but Stock Rover treats screening as the main event and Seeking Alpha treats it as one feature among many.",
        ],
        subsections: [
          {
            heading: "Stock Rover screening",
            paragraphs: [
              "Stock Rover covers more than 8,500 North American stocks, more than 7,000 ETFs and tens of thousands of mutual funds. Paid plans screen on 400 or more metrics, rising to more than 800 on the top tiers, with five to twenty years of financial history depending on the plan. The higher plans add equation screening, where you write a formula across metrics and across time, and ranked and historical screening. There are also more than 150 ready-made screeners, and model portfolios built on the published strategies of well known investors.",
              "The comparison table is the other half of the tool. You can put several stocks side by side across hundreds of metrics and see strengths and weaknesses at a glance. The research reports do the same job in document form, for a single stock or fund, and now cover ETFs and mutual funds as well.",
            ],
          },
          {
            heading: "Seeking Alpha research",
            paragraphs: [
              "Seeking Alpha's main strength is the volume and variety of its analysis. Independent analysts publish in-depth articles on stocks and ETFs, and the comments under those articles often add useful pushback from other readers. The Quant Rating gives each stock a single grade, and the site ranks top stocks and ETFs so you can surface new ideas without writing a screen yourself.",
              "The screener exists and works, but it is simpler than Stock Rover's. What Seeking Alpha adds instead is context: earnings call transcripts and insights, news tied to the stocks you follow, and portfolio tools that flag holdings whose ratings have changed. If your research habit is reading before deciding, that context matters more than the number of screening metrics.",
            ],
          },
        ],
      },
      {
        heading: "Portfolio tracking compared",
        paragraphs: [
          "Both tools track portfolios, and both let you link a brokerage account so holdings update on their own. The difference is in what they do with the portfolio once it is loaded.",
          "Stock Rover goes deeper on the portfolio itself. It measures performance against any benchmark, not only the S and P 500, and breaks down allocation by sector, region, market size and style. It plans rebalancing, meaning the trades that bring each holding back to its target weight, and it projects dividend income. A portfolio performance report added in 2026 packages return, income and allocation into one document.",
          "Seeking Alpha keeps portfolio tracking simpler. It shows prices, news and ratings for your holdings, sends alerts when something changes, and runs a portfolio health check. That is enough for an investor who mainly wants to keep an eye on what they own and read analysis when a holding moves. It is less useful if you manage several accounts and want detailed attribution for what drove your return.",
        ],
      },
      {
        heading: "Pricing compared",
        paragraphs: [
          "Prices change, and both sites run sales, so treat the figures here as a snapshot checked on 20 November 2026 and confirm the current price on the pricing page before you pay. Seeking Alpha was running a Black Friday sale when this article was checked, which may affect first-year prices.",
          "Stock Rover has a free plan with basic screening and portfolio tracking, and new users get a 14-day trial of the paid features. The paid plans are Premium, Premium Plus, Ultimate and Ultimate Pro. Premium is listed at $29 a month on annual billing, or $34 month to month. Premium Plus is listed at $49 a month on annual billing. Ultimate is listed at $79 a month on annual billing, and Ultimate Pro, which is aimed at advisers, at $149 a month on annual billing. Each step up adds metrics, history, screening power and portfolio limits.",
          "Seeking Alpha has a free Basic plan with market news, one free Premium article, portfolios, watchlists and price alerts. Premium is listed at $239 for the first year and gives unlimited analyst articles, Quant Ratings, screeners, top stock and ETF rankings, and the AI research assistant. PRO is listed at $1,920 for the first year and adds a weekly high-conviction portfolio, daily upgrades and downgrades driven by Quant signals, and top analyst ideas with filters for success rate and past returns.",
          "On price alone, the entry points are close: Stock Rover Premium at $348 a year on annual billing against Seeking Alpha Premium at $239 for the first year. The top ends are far apart, with Seeking Alpha PRO aimed at active professionals and Stock Rover Ultimate Pro aimed at advisers. Most individual investors will be choosing between the two Premium plans, not the top tiers.",
        ],
      },
      {
        heading: "Which one fits which investor",
        paragraphs: [
          "The right choice depends on how you actually research, not on which feature list is longer. Think about what you do first when you look at a stock.",
        ],
        subsections: [
          {
            heading: "Choose Stock Rover if you screen by the numbers",
            paragraphs: [
              "Pick Stock Rover if you build your own screens, compare stocks metric by metric, and manage a portfolio across several accounts. Value, growth, dividend and quantitative investors who want ten or twenty years of history and the ability to write their own screening formulas will get the most from it. Premium Plus is the tier most serious individual investors land on, because it adds equation screening and ten years of fundamentals without the institutional scale of Ultimate.",
            ],
          },
          {
            heading: "Choose Seeking Alpha if you read before you decide",
            paragraphs: [
              "Pick Seeking Alpha if you want to read the bull and bear case for a stock, follow analyst ideas, and check a Quant Rating before you dig deeper. It suits investors who hold a smaller number of positions and want news, earnings insight and ratings tied to what they own. The free Basic plan is a fair way to test whether the writing and the ratings earn a subscription.",
            ],
          },
          {
            heading: "Using both",
            paragraphs: [
              "Some investors pay for one and use the free tier of the other. A common split is Stock Rover for screening and portfolio work, with Seeking Alpha Basic for news and the occasional free Premium article, or Seeking Alpha Premium for reading and ratings, with Stock Rover's free plan for basic screening. There is no rule that you must pick one, and the free tiers make it cheap to try the combination before paying for either.",
            ],
          },
        ],
      },
      {
        heading: "What neither tool does",
        paragraphs: [
          "Neither Stock Rover nor Seeking Alpha is a broker, so neither one buys or sells stocks for you. You still place trades through a brokerage account, and linking that account to a research tool is for tracking only.",
          "Neither tool gives personal financial advice either. Stock Rover gives you data and scores to work with. Seeking Alpha publishes other people's opinions and a data-driven rating. Both can help you ask better questions, but the decision about your own money is yours, and for a decision with real consequences a licensed adviser is the right person to talk to.",
          "Finally, remember that ratings and screens look backwards. A Quant Rating is built on reported financials, and a screen finds stocks that matched your rules in the past. Neither one can tell you what a company will earn next year or where its price will go, so treat both tools as research aids, not answers.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is there a free version of Stock Rover?",
        a: "Yes. Stock Rover offers a free plan with basic screening and portfolio tracking, and new users get a 14-day trial of the paid features. The paid plans start at Premium, listed at $29 a month on annual billing.",
      },
      {
        q: "Is Seeking Alpha free?",
        a: "Partly. The free Basic plan includes breaking market news, one free Premium article, portfolios, watchlists and price alerts. Unlimited analyst articles, Quant Ratings and the full screener need Premium, listed at $239 for the first year.",
      },
      {
        q: "Can I use Stock Rover and Seeking Alpha together?",
        a: "Yes, many investors do. A common split is one paid plan for the main work and the other tool's free tier for what it does best, such as Stock Rover for screening and Seeking Alpha Basic for news. The free tiers make it easy to try the combination first.",
      },
      {
        q: "Do Stock Rover or Seeking Alpha buy and sell stocks?",
        a: "No. Neither is a broker. Both can link to a brokerage account to track holdings, but trades are placed through the broker itself.",
      },
      {
        q: "Which is better for dividend investors?",
        a: "It depends on how you research dividends. Stock Rover screens on dividend metrics such as yield, payout and growth history, and projects dividend income for a portfolio. Seeking Alpha has dividend-focused analyst coverage and Quant grades that include dividend safety. A dividend investor who screens will lean toward Stock Rover, and one who reads analysis will lean toward Seeking Alpha.",
      },
    ],
    sources: [
      { label: "Stock Rover: investment research and portfolio management", url: "https://www.stockrover.com/" },
      { label: "Stock Rover pricing", url: "https://www.stockrover.com/pricing" },
      { label: "Seeking Alpha subscriptions: Basic, Premium and PRO", url: "https://seekingalpha.com/subscriptions" },
      { label: "Liberated Stock Trader: Stock Rover pricing plans", url: "https://www.liberatedstocktrader.com/stock-rover-pricing-discounts/" },
    ],
    status: "published",
  },
  {
    slug: "terracycle-stock",
    title: "TerraCycle Stock: Is TerraCycle Publicly Traded?",
    excerpt:
      "TerraCycle is private, so no TerraCycle stock trades on any exchange. Shares are available directly from the company through its Regulation A offering.",
    category: "stocks",
    primaryKeyword: "TerraCycle stock",
    secondaryKeywords: ["is TerraCycle publicly traded", "TerraCycle stock symbol", "how to buy TerraCycle stock", "TerraCycle IPO"],
    publishedAt: "2026-11-20",
    updatedAt: "2026-11-20",
    readingMinutes: 9,
    image: "/images/terracycle-stock-recycling.svg",
    imageAlt:
      "Simple illustration of three recycling bins labelled collect, recycle and reuse, with a circular arrow above them",
    intro:
      "No. TerraCycle is a private company, so there is no TerraCycle stock symbol and no shares trading on the NYSE, Nasdaq or any other exchange. The one route to owning a piece of it is to buy non-voting preferred shares directly from TerraCycle US Inc. through its Regulation A offering, which works very differently from buying a listed stock.",
    takeaways: [
      "TerraCycle is private. There is no TerraCycle stock symbol, no listing and no share price on any exchange.",
      "TerraCycle US Inc. sells non-voting Class B preferred shares directly to the public through a Regulation A offering. The price was $7.02 a share after a November 2026 supplement, with a minimum investment of 146 shares.",
      "Those shares are not listed anywhere, and the company says no public market exists for them and none is expected to develop, so the money is tied up for an indefinite period.",
      "There is no TerraCycle IPO on file. The chief executive has talked about a listing one day, but no date and no filing exist.",
    ],
    sections: [
      {
        heading: "Why people search for TerraCycle stock",
        paragraphs: [
          "TerraCycle is a familiar name. Its recycling programmes run in schools and offices, its Zero Waste Boxes turn up in workplaces, and its Loop reusable packaging platform has drawn years of press coverage. A company that visible looks like a listed company, so people search for a ticker and a share price.",
          "Searchers usually want one of three things: a stock symbol, a current price, or a way to invest. The answer to the first two is no. The third has a real answer, but it is not the one most people expect.",
          "The confusion is understandable, because TerraCycle does sell shares to the public. It just does not sell them on an exchange. That distinction is the whole story.",
        ],
      },
      {
        heading: "What TerraCycle is and who owns it",
        paragraphs: [
          "TerraCycle was founded in September 2001 by Tom Szaky and Jon Beyer, then freshmen at Princeton University. It started with a fertiliser made from worm compost and sold in used soda bottles, and it grew into a recycling business built on waste that normal municipal recycling does not take. Today it runs brand-funded collection programmes, sells Zero Waste Boxes for hard-to-recycle items, and recycles what it collects into raw material that manufacturers use to make new products. Its headquarters is in Trenton, New Jersey.",
          "The ownership structure matters for anyone thinking about buying in. The global business is TerraCycle, Inc., the parent company. TerraCycle US Inc., incorporated in Delaware in August 2017, is the United States operating business and the parent's largest subsidiary. The parent owns all of its common stock, which is the only voting stock, and about 71 percent of its total equity. The remaining roughly 29 percent is held by people who bought shares in its earlier Regulation A and Regulation Crowdfunding offerings.",
          "Loop, the reusable packaging platform, is part of the same group, not a separate listed company. It launched at the World Economic Forum meeting in Davos in January 2019, with pilots in Paris and New York that May. The United States pilots did not reach commercial scale. As of late 2025 Loop operates at national scale in France, where Carrefour carries more than 370 Loop products across 345 stores, with a smaller footprint in Japan.",
        ],
      },
      {
        heading: "The one way to buy TerraCycle shares",
        paragraphs: [
          "The current route is a Regulation A offering from TerraCycle US Inc. The offering circular is dated March 30, 2026, and it offers up to about 9.8 million shares of non-voting Class B preferred stock, plus bonus shares. DealMaker Securities LLC, a registered broker-dealer, acts as broker-dealer of record. Sales began on March 31, 2026.",
          "The price and the minimum have both moved since the circular was published. The circular priced the shares at $6.74 each, with a minimum of 150 shares, or $1,011, plus a 3.5 percent transaction fee. Supplement No. 6, dated November 12, 2026, raised the price to $7.02 a share, so the minimum is now 146 shares, or $1,024.92, plus the fee. As of November 5, 2026, the company had sold about 1,364,434 shares in this offering.",
          "This is not TerraCycle's first public offering of its own shares. An earlier Regulation A round sold non-voting Class A preferred stock at $100 a share and raised $19.5 million, closing in October 2020. A Regulation Crowdfunding round then raised about $4.99 million from 1,788 investors at $6.67 a share. The two rounds show the pattern: TerraCycle raises money directly from the public, in small pieces, without listing.",
          "In practice, you subscribe through the platform run by DealMaker, agree to the subscription agreement, and your money is held in a segregated account until the company accepts your subscription. There is no minimum offering amount, the offering is conducted on a best-efforts basis, and subscriptions are accepted on a rolling basis. For most non-accredited investors, Regulation A also caps the purchase: generally no sale may be made if the total price is more than 10 percent of the greater of your annual income or net worth.",
        ],
      },
      {
        heading: "What those shares are not",
        paragraphs: [
          "The most important thing to understand is what you are not getting. These shares are not a listed stock. There is no ticker, no exchange, no daily price and no way to buy them through a brokerage app. The subscription agreement says it plainly: no public market exists for the securities, and no public market is expected to develop after the offering.",
          "They are also non-voting shares, so buyers get no vote on company decisions except where Delaware law requires one. And they are illiquid. The same agreement warns that the investment is suitable only for people who can bear the economic risk for an indefinite period and who can afford to lose their entire investment. If you need the money back on a schedule, these shares do not fit.",
          "Dividends are not something to count on either. The earlier Class A round paid a dividend of $2.61 a share in 2020, described at the time as half of after-tax income per share. That was one year, for one class of shares, and it is not a promise about the current Class B shares. The terms of the current offering govern, and they should be read in the circular itself before any money is committed.",
        ],
        subsections: [
          {
            heading: "A listed stock compared with TerraCycle's offering",
            paragraphs: [
              "A listed stock is bought through a broker, carries a ticker, has a market price that moves every trading day, and can usually be sold the same day. Voting rights are standard for common stock, and the minimum purchase is one share.",
              "TerraCycle's Class B shares are bought directly from the company, carry no ticker, and have a price set by the company, currently $7.02 a share after the November 2026 supplement. There is no market to sell into, no voting rights, and a minimum purchase of 146 shares. The two things share the word stock and little else.",
            ],
          },
        ],
      },
      {
        heading: "Is a TerraCycle IPO coming?",
        paragraphs: [
          "No. TerraCycle has not filed for an initial public offering, and it has not announced a listing date. An S-1 registration statement on SEC EDGAR would be the real signal, and there is none.",
          "The chief executive has spoken about a listing as a future ambition. In an interview in December 2021, Tom Szaky said the company had ambitions to look at an IPO at some point, and that about $150 million in revenue felt like the right time for serious consideration. At that point the whole group was doing about $75 million in revenue for the year, so a listing was still some way off even on his own measure.",
          "The numbers since then do not point to an imminent listing either. In its February 2026 crowdfunding filing, TerraCycle US Inc. reported revenue of about $43.1 million for its most recent fiscal year, with net income of about $851,000 and 162 employees. That is the United States subsidiary only, not the whole group, so it is not the figure to compare with the $150 million comment.",
          "Until a filing appears, IPO talk about TerraCycle is just talk. If you want to follow it, the place to watch is SEC EDGAR under TerraCycle US Inc., not a price page for a ticker that does not exist.",
        ],
      },
      {
        heading: "How to check any private company yourself",
        paragraphs: [
          "You do not need to take a website's word for whether a company is listed. Two free checks settle it for any United States company. First, search the name in SEC EDGAR. Companies that sell shares to the public must register and file reports there. Second, check the NYSE and Nasdaq directories of listed companies. A company in neither place, with no symbol assigned, is not traded on those exchanges.",
          "If a company does sell shares directly, as TerraCycle does, the offering circular is the document that matters. Read the risk factors and the language about public markets before anything else. The circular is the company's own description of what you are buying.",
          "Be careful with anyone offering TerraCycle stock through a broker, or promising that a listing is about to happen. There is no listed TerraCycle stock for a broker to sell. And match the legal name: the issuer is TerraCycle US Inc., a subsidiary, while the parent company is TerraCycle, Inc. Mixing the two up is an easy way to read the wrong document.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the TerraCycle stock symbol?",
        a: "There is none. TerraCycle is a private company, so no exchange has assigned it a symbol, and there is no TerraCycle ticker to look up.",
      },
      {
        q: "Can I buy TerraCycle stock on Robinhood or E*TRADE?",
        a: "No. The shares are not listed on any exchange, so no brokerage app can sell them. The only route is to buy non-voting preferred shares directly from TerraCycle US Inc. through its Regulation A offering.",
      },
      {
        q: "How much does it cost to invest in TerraCycle?",
        a: "Under the November 12, 2026 supplement, the minimum is 146 shares at $7.02 each, or $1,024.92, plus a 3.5 percent transaction fee. The price can change with later supplements, so check the current offering circular before investing.",
      },
      {
        q: "Does TerraCycle pay a dividend?",
        a: "Not as a promise. The earlier Class A round paid a dividend of $2.61 a share in 2020. Nothing in the current offering guarantees a dividend on the Class B shares, and the circular's terms govern.",
      },
      {
        q: "Will TerraCycle go public with an IPO?",
        a: "There is no filing and no date. The chief executive has said the company would consider a listing one day, once revenue is much larger, but nothing is scheduled. An S-1 filing on SEC EDGAR would be the first real sign.",
      },
    ],
    sources: [
      { label: "SEC: TerraCycle US Inc. offering circular, March 30, 2026", url: "https://www.sec.gov/Archives/edgar/data/1714781/000110465926036635/tm2533875d3_253g2.htm" },
      { label: "SEC: Supplement No. 6 to the offering circular, November 12, 2026", url: "https://www.sec.gov/Archives/edgar/data/1714781/000110465926126853/tm2629717d1_253g2.htm" },
      { label: "SEC: TerraCycle US Inc. Form C, signed February 18, 2026", url: "https://www.sec.gov/Archives/edgar/data/1714781/000207002426000001/xslC_X01/primary_doc.xml" },
      { label: "Senior Executive: TerraCycle CEO on why and when to pursue equity crowdfunding", url: "https://seniorexecutive.com/terracycle-ceo-on-why-and-when-to-pursue-equity-crowdfunding/" },
      { label: "InvestorPlace: Invest in TerraCycle Stock to Buy a Stake in the Future of Consumption", url: "https://www.nasdaq.com/articles/invest-in-terracycle-stock-to-buy-a-stake-in-the-future-of-consumption-2020-08-11" },
    ],
    status: "published",
  },
  {
    slug: "liquid-piston-stock",
    title: "LiquidPiston Stock: Is LiquidPiston Publicly Traded?",
    excerpt:
      "LiquidPiston is private, so no LiquidPiston stock trades on any exchange. Shares are sold directly through crowdfunding rounds on StartEngine.",
    category: "stocks",
    primaryKeyword: "LiquidPiston stock",
    secondaryKeywords: ["is LiquidPiston publicly traded", "LiquidPiston stock symbol", "how to buy LiquidPiston stock", "LiquidPiston IPO"],
    publishedAt: "2026-11-21",
    updatedAt: "2026-11-21",
    readingMinutes: 8,
    image: "/images/liquid-piston-stock-rotary-engine.svg",
    imageAlt:
      "Simple illustration of a triangular rotary engine rotor inside a round housing, beside a large question mark",
    intro:
      "No. LiquidPiston is a private company, so there is no LiquidPiston stock symbol and no shares trading on the NYSE, Nasdaq or any other exchange. The one route to owning a piece of it is to buy common stock directly through its Regulation Crowdfunding rounds on StartEngine. The latest round closed on October 15, 2026, priced at $13.50 a share, and it is now closed to new investors.",
    takeaways: [
      "LiquidPiston is private. There is no LiquidPiston stock symbol, no listing and no share price on any exchange.",
      "The latest Regulation Crowdfunding round closed on October 15, 2026, at $13.50 a share, and raised about $3.9 million. Total crowdfunding now exceeds $50 million from nearly 20,000 investors across seven rounds.",
      "Crowdfunding shares are common stock bought through StartEngine, not a listed stock. They are illiquid, with no public market and no expectation of one.",
      "There is no LiquidPiston IPO on file. The company funds its work with government contracts, about $65 million to date, and with crowdfunding while it licenses its engine technology.",
    ],
    sections: [
      {
        heading: "Why people search for LiquidPiston stock",
        paragraphs: [
          "LiquidPiston shows up in the news every time it opens a crowdfunding round, and each round brings a fresh wave of searches for a stock symbol and a share price. The company has raised more than $50 million from nearly 20,000 small investors, which makes it look like a public company to anyone who has not checked.",
          "Searchers usually want one of three things: a symbol, a current price, or a way to invest. The answer to the first two is no. The third has a real answer, but it is not the one most people expect.",
          "The confusion is understandable, because LiquidPiston does sell shares to the public. It just does not sell them on an exchange. That distinction is the whole story.",
        ],
      },
      {
        heading: "What LiquidPiston is and who owns it",
        paragraphs: [
          "LiquidPiston, Inc. is a Delaware company based in Bloomfield, Connecticut. It was founded in 2004 by father and son Nikolay Shkolnik and Alexander Shkolnik, a physicist and a computer scientist who set out to rethink the internal combustion engine from the thermodynamics up. Alexander Shkolnik is the chief executive, and Nikolay Shkolnik is the chief technology officer.",
          "The product is the X-Engine, a rotary engine built around a patented thermodynamic cycle the company calls the high-efficiency hybrid cycle. It has two primary moving parts, a rotor and an eccentric shaft, and the company says it can be up to three to ten times smaller and lighter than a diesel engine of the same power, and up to twice as efficient as a small turbine engine. It is also the first rotary engine that can burn heavy fuels such as diesel and jet fuel using compression ignition, which matters for military use, where those fuels are the ones on hand.",
          "LiquidPiston describes itself as a technology company, not an engine manufacturer. The plan is to license the engine design to manufacturers and to sell engineering services, while building engines in low volumes for customer pilots and demonstrators. The intellectual property sits behind that plan: the company's annual report lists 113 US and international patents granted or pending.",
          "The first customer is the US military. The company says it has secured about $65 million in US Department of War contracts to date, including a three-year, $35 million US Air Force contract awarded in September 2023 to develop a larger X-Engine and hybrid power systems. A 2025 Army SBIR CATALYST award added a one-year, $1 million base phase to develop an auxiliary power unit for a mobile command post, with the possibility of $7 million in matching funding.",
        ],
      },
      {
        heading: "The crowdfunding route to owning shares",
        paragraphs: [
          "LiquidPiston has turned to the public for capital again and again. Its first crowdfunding rounds ran on Wefunder in 2018, and it has since raised through Regulation A and Regulation Crowdfunding rounds, with a ten-for-one stock split in March 2022 along the way. The pattern is steady: small investments from many people, in exchange for common stock in a private company.",
          "The most recent round ran on StartEngine and closed on October 15, 2026. Shares were priced at $13.50 each, which put a valuation of $297.35 million on the company, and the minimum investment was $1,012.50, or 75 shares. The round had a $3.5 million goal and a $5 million ceiling, and the company's invest page showed about $3.9 million raised when it closed. More than 900 investors had joined the round by early September, when the company announced the closing date.",
          "The round before that ran in August 2024, also as a Regulation Crowdfunding offering, at $11.50 a share. It was fully subscribed within about two months, and the company later issued 251,558 common shares for gross proceeds of $2,780,171. Investors in that round did not hold the shares directly: they bought membership interests in a special purpose vehicle, LiquidPiston 2024 Reg CF SPV, LLC, which in turn held the company's common stock.",
          "The 2026 round carried an extra draw. Up to $3.5 million of the raise could be matched by up to $7 million in Army SBIR funding through the Army CATALYST program, if the company also secured $3.5 million from a non-SBIR Army transition partner. The company said the combined funding could reach $10.5 million, to be applied to an auxiliary power system for next generation command and control. That match was never guaranteed, and the company's own materials said so.",
          "Regulation Crowdfunding also puts a cap on what an ordinary investor can put in. A non-accredited investor is limited each year to a percentage of the greater of annual income or net worth, so the amount you can invest depends on your own finances, not just on the minimum the company sets.",
        ],
      },
      {
        heading: "What those shares are not",
        paragraphs: [
          "The most important thing to understand is what you are not getting. These shares are not a listed stock. There is no ticker, no exchange, no daily price and no way to buy them through a brokerage app. The offering documents say it plainly: the investment is speculative and illiquid, and it involves a high degree of risk, including the possible loss of the entire investment.",
          "They are also hard to sell. There is no public market for the shares, and none is expected to develop. Anyone who buys in should expect the money to be tied up for an indefinite period, with no set date for getting it back. That is the trade for buying into a private company at an early stage.",
          "The price is set by the company, not by a market. It moved from $11.50 a share in the 2024 round to $13.50 in the 2026 round, and it can move again in the next round. A higher price in a later round is not the same as a rising share price on an exchange, because there is no market testing the price each day.",
        ],
        subsections: [
          {
            heading: "A listed stock compared with LiquidPiston's shares",
            paragraphs: [
              "A listed stock is bought through a broker, carries a ticker, has a market price that moves every trading day, and can usually be sold the same day. The minimum purchase is one share.",
              "LiquidPiston's crowdfunding shares are bought directly through StartEngine, carry no ticker, and have a price set by the company, currently $13.50 a share from the round that closed in October 2026. There is no market to sell into, and a minimum purchase of 75 shares. The two things share the word stock and little else.",
            ],
          },
        ],
      },
      {
        heading: "Is a LiquidPiston IPO coming?",
        paragraphs: [
          "No. LiquidPiston has not filed for an initial public offering, and it has not announced a listing date. An S-1 registration statement on SEC EDGAR would be the real signal, and there is none.",
          "The company has never said it plans to list. Its filings describe a business funded by government contracts and by selling shares directly to the public, while it works toward licensing deals with manufacturers. A listing would be a change of direction, not the next step in a stated plan.",
          "Until a filing appears, IPO talk about LiquidPiston is just talk. If you want to follow it, the place to watch is SEC EDGAR under LiquidPiston, Inc., not a price page for a ticker that does not exist.",
        ],
      },
      {
        heading: "How to check any private company yourself",
        paragraphs: [
          "You do not need to take a website's word for whether a company is listed. Two free checks settle it for any United States company. First, search the name in SEC EDGAR. Companies that sell shares to the public must register and file reports there. Second, check the NYSE and Nasdaq directories of listed companies. A company in neither place, with no symbol assigned, is not traded on those exchanges.",
          "If a company does sell shares directly, as LiquidPiston does, the offering documents are the ones that matter. Read the Form C and the risk factors before anything else. The filing is the company's own description of what you are buying, including the price, the minimum, and the warning that the shares are illiquid.",
          "Be careful with anyone offering LiquidPiston stock through a broker, or promising that a listing is about to happen. There is no listed LiquidPiston stock for a broker to sell. And match the legal name: the issuer is LiquidPiston, Inc., a Delaware company based in Bloomfield, Connecticut. Mixing it up with another company of a similar name is an easy way to read the wrong document.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the LiquidPiston stock symbol?",
        a: "There is none. LiquidPiston is a private company, so no exchange has assigned it a symbol, and there is no LiquidPiston ticker to look up.",
      },
      {
        q: "Can I buy LiquidPiston stock on Robinhood or E*TRADE?",
        a: "No. The shares are not listed on any exchange, so no brokerage app can sell them. The only route has been to buy common stock directly through the company's Regulation Crowdfunding rounds on StartEngine.",
      },
      {
        q: "How much did shares cost in the latest round?",
        a: "The round that closed on October 15, 2026 priced shares at $13.50 each, with a minimum investment of $1,012.50, or 75 shares. The round raised about $3.9 million. The price can change in any future round.",
      },
      {
        q: "Is the LiquidPiston crowdfunding round still open?",
        a: "No. The latest round closed on October 15, 2026. The company's invest page now shows the raise as ended. A new round would be announced on the same page and filed on SEC EDGAR.",
      },
      {
        q: "Will LiquidPiston go public with an IPO?",
        a: "There is no filing and no date. The company has not announced a listing, and its filings describe a business funded by government contracts and direct share sales. An S-1 filing on SEC EDGAR would be the first real sign.",
      },
    ],
    sources: [
      { label: "SEC: LiquidPiston, Inc. Form 1-K, fiscal year ended September 30, 2025", url: "https://www.sec.gov/Archives/edgar/data/1446275/000168316826000460/liquidpiston_1k.htm" },
      { label: "GlobeNewswire: LiquidPiston Crowdfunding Round Closes Oct. 15, September 3, 2026", url: "https://www.globenewswire.com/news-release/2026/09/03/3356098/0/en/liquidpiston-crowdfunding-round-closes-oct-15.html" },
      { label: "LiquidPiston: invest page and 2026 offering terms", url: "https://invest.liquidpiston.com/" },
      { label: "StartEngine: LiquidPiston offering update", url: "https://www.startengine.com/offering/liquidpiston/update/3fe21ac9-a78f-492b-8cf6-82a433be50f9" },
      { label: "SEC: LiquidPiston, Inc. Form C/A, August 12, 2026", url: "https://www.sec.gov/Archives/edgar/data/1446275/000144627526000011/0001446275-26-000011-index-headers.html" },
    ],
    status: "published",
  },
  {
    slug: "accounting-and-stock-management-software",
    title: "Accounting and Stock Management Software: What It Does and How to Choose",
    excerpt:
      "Combined accounting and stock software keeps your books and your shelves in step. Here is how it works and how to pick the right setup.",
    category: "stock-management",
    primaryKeyword: "accounting and stock management software",
    secondaryKeywords: ["accounting and inventory management software", "stock management software with accounting", "inventory accounting software for small business"],
    publishedAt: "2026-11-22",
    updatedAt: "2026-11-22",
    readingMinutes: 8,
    image: "/images/accounting-and-stock-management-software.svg",
    imageAlt:
      "Simple illustration of an open ledger book beside stacked storage boxes with a barcode label",
    intro:
      "Accounting and stock management software keeps two records in one place: the money coming in and going out, and the goods sitting on the shelves. When a sale is recorded, the stock count falls and the accounts update at the same time, so the books and the warehouse stop drifting apart. This guide explains what the combined tools do, the three common ways businesses set them up, and the questions worth asking before you pay for one.",
    takeaways: [
      "Combined software links every sale and purchase to both the accounts and the stock record, so one entry updates the books, the stock count and the cost of goods sold.",
      "The core features are real time stock levels, low stock alerts at a reorder point you set, invoicing and purchase orders, and reports that show margin and cash tied up in stock.",
      "There are three common setups: an accounting tool with built in stock tracking, a dedicated inventory tool connected to your accounts, and a full ERP system for larger operations.",
      "QuickBooks Online only tracks inventory on its Plus and Advanced plans, and Xero's tracked inventory suits finished goods sold by invoice, so check the plan and the limits before you buy.",
    ],
    sections: [
      {
        heading: "What combined accounting and stock software does",
        paragraphs: [
          "A business that sells physical goods has two records to keep, and they describe the same events from different sides. The accounting record says what was sold, what it cost and what is owed. The stock record says how many units are left, where they are and when more are needed. Kept apart, the two records drift. The books say a product is profitable while the shelf is empty, or the stockroom is full of a line that has not sold in months.",
          "Combined software joins the two records at the point where the work happens. When a sale is entered, the stock count falls, the sale is posted to the accounts, and the cost of the goods sold is recorded against the same item. When a delivery arrives, the stock count rises and the supplier bill is raised in the same step. Nothing is typed twice, which removes the most common source of error in a small business: one system updated and the other forgotten.",
          "The result is a single view of the business. A dashboard can show cash in the bank, money owed by customers, and the value of stock on hand in one place. That matters when decisions are close, such as whether to reorder a slow line or to put cash into a best seller. The software does not make the decision, but it stops the decision being made from a spreadsheet that was last updated on a Friday.",
        ],
      },
      {
        heading: "The features that matter most",
        paragraphs: [
          "Products in this area look alike on a feature list, so it helps to sort the features by what they do for you each day. The accounting side covers invoicing, expenses, bank reconciliation and tax, and it produces the profit and loss report and the balance sheet. The stock side covers quantities on hand, purchase orders, receiving, and the value of stock. The link between them is the costing: the price you paid for the goods that just sold, posted to the accounts as cost of goods sold.",
          "Low stock alerts are the feature small businesses notice first. You set a reorder point for each item, and the software flags it when the count falls to that level. Some tools go further and raise a purchase order for the supplier. Either way, the point is the same: the alert arrives before the shelf is empty, not after a customer has asked for something you do not have.",
          "Reports are where the combination pays for itself. A stock valuation report shows what your shelves are worth. A sales report shows which lines earn their space. A margin report shows the difference between what an item sells for and what it cost, after the cost of goods sold is posted. Read together, those three reports answer the question every owner asks at month end: is the money tied up in stock earning its keep.",
        ],
        subsections: [
          {
            heading: "On the accounting side",
            paragraphs: [
              "Look for invoicing that posts to the right accounts without manual journals, expense tracking that attaches receipts to purchases, and bank feeds that reconcile payments against invoices. Tax handling should match how your business actually sells, including sales tax on goods, and the reports should include a profit and loss statement and a balance sheet you can hand to your accountant.",
            ],
          },
          {
            heading: "On the stock side",
            paragraphs: [
              "Look for quantities that update with every sale, purchase and adjustment, not once a day. Barcode scanning helps at receiving and at the till, and it is worth reading our guide to barcode stock management software if scanning is part of your plan. If you handle food, medicine or anything with a use by date, batch and expiry tracking is not optional, and if you hold stock in more than one place, each location needs its own count.",
            ],
          },
        ],
      },
      {
        heading: "The three common setups",
        paragraphs: [
          "The first setup is an accounting tool with stock tracking built in. QuickBooks Online and Xero both offer this, and for a business with a modest product list it is the simplest route. There is one login, one set of records and no sync to maintain. The trade off is depth: the stock features are designed around the books, so they cover quantities, reorder points and costing, but not the warehouse work such as bin locations, pick lists and serial numbers.",
          "The second setup pairs a dedicated inventory tool with the accounting software you already use. Zoho Inventory works this way with Zoho Books, and it also connects to QuickBooks Online and Xero. The inventory tool handles the warehouse side, multiple locations, batch and serial tracking, and sales across several channels, and it sends invoices, bills and payments into the accounts. This suits a business that has outgrown the built in stock features but does not want to change its bookkeeping.",
          "The third setup is an ERP system, where accounting, stock, ordering and often payroll and customer records run in one system built for a larger operation. This is the right answer for a business with several warehouses, manufacturing steps or complex pricing, and the wrong answer for a shop with two hundred products. It costs more, takes longer to set up, and needs someone on staff who owns it.",
        ],
      },
      {
        heading: "What the main tools actually cover",
        paragraphs: [
          "The names below are the ones most small businesses meet first. What each one covers, and where it stops, is worth knowing before a trial, because the limits only show up once your own products are loaded in.",
        ],
        subsections: [
          {
            heading: "QuickBooks Online",
            paragraphs: [
              "QuickBooks Online tracks inventory only on its Plus and Advanced plans. The lower plans, Simple Start and Essentials, do not include it, so a business that sells stock and sits on one of those plans has to upgrade or track stock elsewhere. On Plus and Advanced it keeps a running quantity on hand, values stock using first in, first out costing, supports reorder point alerts, and lets you raise purchase orders and run reports on best sellers, stock on hand and cost of goods.",
              "What it does not do natively is the deeper warehouse work: no lot or batch numbers, no expiry dates, no serial numbers, no multi warehouse or bin level stock, and no bills of material for making things. Businesses that need those features usually keep QuickBooks as the accounting record and add a dedicated inventory app beside it.",
            ],
          },
          {
            heading: "Xero",
            paragraphs: [
              "Xero offers tracked inventory inside its accounting software. You set up items, record purchases as bills and sales as invoices, and Xero keeps the quantity and value of each item and works out the cost of goods sold using the weighted average cost method. It also handles purchase orders, inventory adjustments for damage or spoilage, and reports on stock value and turnover.",
              "Xero's own guidance says tracked inventory suits businesses that sell finished goods by invoice, without a point of sale or an online shop, and it cannot track raw materials or work in progress. It caps tracked items at 4,000 finished items, and it does not offer batch or expiry tracking. A retailer with a till or an online store is usually better served by a connected inventory app.",
            ],
          },
          {
            heading: "Zoho Inventory and Zoho Books",
            paragraphs: [
              "Zoho splits the job in two. Zoho Books is the accounting side, with basic item tracking, and Zoho Inventory is the stock side, with several warehouses and bin locations, sales and purchase orders, packing and shipping, and serial and batch tracking. The two share items and contacts, so an invoice raised in Inventory lands in the books without retyping.",
              "Zoho Inventory also connects to sales channels such as Shopify and Amazon, and it has a native integration with QuickBooks Online for businesses whose accounting already lives there. It is the most warehouse capable of the three options here, and the one to look at first if you hold stock in more than one place or sell through more than one channel.",
            ],
          },
        ],
      },
      {
        heading: "Costs, trials and switching",
        paragraphs: [
          "Most of these tools charge a monthly subscription, and the price rises with the number of users, locations and orders. The subscription is only part of the cost. There is the time to load your products, set reorder points and train staff, and some tools charge extra for additional users, premium support or the warehouse features you may need a year from now. Ask for the full price of the setup you will actually use, not the starting plan.",
          "A trial is worth more than a demonstration, but only if you run it with your own data. Load a real slice of your product list, including the awkward items: the ones sold in packs, the ones with variants, the ones that expire. Raise a purchase order, receive it, sell some of it, and run the stock valuation report. If the numbers do not match what you counted by hand, find out why before you commit.",
          "Switching later is possible but never free. Moving products, open orders and stock values from one system to another takes a stocktake and a careful import, and the history rarely comes across cleanly. That is why the choice deserves a week of testing rather than an afternoon of reading feature lists. The cheapest tool is the one you do not have to replace in a year.",
        ],
      },
      {
        heading: "Questions to ask before you buy",
        paragraphs: [
          "Start with your own stock, not the seller's feature list. How many products do you hold, how many move on a busy day, and how many locations are involved. Then ask whether the plan you are buying includes the stock features at all, since QuickBooks and Xero both gate them by plan, and whether batch, expiry or multi location features cost extra.",
          "Ask how your data comes out if you leave, in a standard export you can open yourself, and what happens if the internet connection drops mid shift. Ask how the tool handles the barcodes already on your products, and whether it works with the scanners or phones your staff already use. Finally, ask who on your team will own the system. Software that nobody owns ends up as a second spreadsheet, and the business is back where it started.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is accounting and stock management software?",
        a: "It is software that keeps your accounts and your stock records in one system, so a sale or a delivery updates both at once. The accounts show the money, the stock record shows the goods, and the cost of the goods sold is posted to the books automatically.",
      },
      {
        q: "Does QuickBooks track inventory on every plan?",
        a: "No. In QuickBooks Online, inventory tracking is only available on the Plus and Advanced plans. Simple Start and Essentials do not include it, so you need to upgrade or track stock in a separate tool.",
      },
      {
        q: "Does Xero track stock?",
        a: "Yes, Xero has tracked inventory for finished goods sold by invoice. It records quantities and values, works out cost of goods sold by weighted average cost, and caps tracked items at 4,000. It does not cover raw materials, work in progress, or batch and expiry tracking.",
      },
      {
        q: "Can I use separate inventory software with my accounting tool?",
        a: "Yes, and it is a common setup. Zoho Inventory connects to Zoho Books, QuickBooks Online and Xero, sending invoices, bills and payments into the accounts. Other dedicated inventory tools offer similar connections, so check that the sync covers the documents you use.",
      },
      {
        q: "How much does accounting and stock management software cost?",
        a: "Most tools charge a monthly subscription that rises with users, locations and order volume, and some charge extra for warehouse features or premium support. The setup time and staff training are part of the real cost, so ask for the full price of the setup you will actually use before you buy.",
      },
    ],
    sources: [
      { label: "Stripe: Accounting and inventory management software, a guide", url: "https://stripe.com/en-si/resources/more/accounting-and-inventory-management-software-for-small-businesses-a-quick-guide" },
      { label: "Intuit: Set up and track your inventory in QuickBooks Online", url: "https://quickbooks.intuit.com/learn-support/en-ca/help-article/inventory-management/set-track-inventory-quickbooks-online/L22FZLBGN_CA_en_CA" },
      { label: "Xero Central: Options for managing inventory in Xero", url: "https://central.xero.com/0/article/Options-for-managing-inventory-in-Xero" },
      { label: "Zoho Inventory: inventory management software", url: "https://www.zoho.com/inventory/?src=zblog-header" },
      { label: "Unleashed: Xero inventory management guide, how it works and its limitations", url: "https://www.Unleashedsoftware.com/app-marketplace/xero-inventory-management/xero-inventory-management-guide/" },
    ],
    status: "published",
  },
  {
    slug: "kepler-communications-stock",
    title: "Kepler Communications Stock: Can You Buy Shares in Kepler?",
    excerpt:
      "Kepler Communications is private, so no Kepler stock trades on any exchange. Accredited investors can buy shares on the secondary market.",
    category: "stocks",
    primaryKeyword: "Kepler Communications stock",
    secondaryKeywords: ["Kepler Communications stock symbol", "is Kepler Communications publicly traded", "how to buy Kepler Communications stock", "Kepler Communications IPO"],
    publishedAt: "2026-11-23",
    updatedAt: "2026-11-23",
    readingMinutes: 8,
    image: "/images/kepler-communications-stock-satellite.svg",
    imageAlt:
      "Simple illustration of a small satellite with two solar panels above the Earth, beside a large question mark",
    intro:
      "No. Kepler Communications is a private company, so there is no Kepler Communications stock symbol and no shares trading on the NYSE, Nasdaq or any other exchange. The one route to owning shares runs through the secondary market for private company stock, and it is open only to accredited entities and institutional investors. Everyone else can only watch, and wait for an IPO that the company has not announced.",
    takeaways: [
      "Kepler Communications is private. There is no Kepler Communications stock symbol, no listing and no share price on any exchange.",
      "The company has raised more than $200 million in equity, including a $92 million Series C in April 2023, and launched the first ten satellites of its optical relay network in January 2026.",
      "Shares change hands only on the secondary market for private stock, through venues such as Nasdaq Private Market, and buying is limited to accredited entities and institutional investors.",
      "There is no Kepler Communications IPO on file. The company has not announced a listing date, and similarly named companies such as Kepler Interactive and Kepler Computing are different businesses.",
    ],
    sections: [
      {
        heading: "Why people search for Kepler Communications stock",
        paragraphs: [
          "Kepler Communications launches satellites, signs government and defence contracts, and raises large funding rounds, so it looks like a public company to anyone who has not checked. The launch of the first ten satellites of its optical relay network in January 2026 brought a fresh wave of searches for a stock symbol and a share price.",
          "Searchers usually want one of three things: a symbol, a current price, or a way to invest. The answer to the first two is no. The third has a real answer, but only for a small group of investors.",
          "The confusion is easy to understand, because Kepler is a real operating business with real revenue and a growing satellite fleet. It also shares its name with other companies, which adds a second layer of mix-ups that we untangle later in this article.",
        ],
      },
      {
        heading: "What Kepler Communications is and who owns it",
        paragraphs: [
          "Kepler Communications Inc. is a satellite telecommunications company based in Toronto, Canada, with a presence in the United Kingdom and the United States. It was founded in 2015 by four graduate students from the University of Toronto, Wen Cheng Chong, Mark Michael, Mina Mitry and Jeffrey Osborne, who had worked together on the university aerospace team. Mina Mitry is the chief executive.",
          "The company's stated mission is to build the internet for space. Its network, called the Kepler Network, is meant to move data between satellites in orbit and down to the ground in real time, using radio links and laser links. The services built on it include Kepler Connect for space communications, Kepler Compute for processing data on board the satellites, and hosted payloads, where a customer's equipment rides on a Kepler satellite.",
          "Kepler started with small shoebox-sized CubeSats that offered store-and-forward connectivity for internet-of-things devices. Around 2020 it shifted focus to an optical relay network, with larger satellites that use lasers to pass data between spacecraft. The first generation constellation reached 21 satellites. The second generation Aether satellites weigh about 300 kilograms each, far larger than the CubeSats they replace.",
          "Ownership sits with the founders, staff and venture investors. There are no public shareholders, no annual report for the public markets, and no obligation to publish quarterly results. That is the normal shape of a venture-backed private company, and it is why so little of its financial detail is public.",
        ],
      },
      {
        heading: "The funding rounds so far",
        paragraphs: [
          "Kepler's funding history is public because the company announced each round. It raised about $5 million in a seed round at Techstars, then $16 million in a Series A in 2018, led by Costanoa Ventures. The Series B followed in June 2021: $60 million, led by Tribe Capital, with Canaan Partners, IA Ventures and Costanoa Ventures taking part. That round brought total funding to $90 million and paid for the company's expansion into the United States.",
          "The largest round came in April 2023, a $92 million Series C led by IA Ventures, with Costanoa Ventures, Canaan Partners, Tribe Capital, BDC Capital and other investors. After that round, total equity raised stood above $200 million. One of its investors, BDC Capital, says the company has raised more than $300 million to date, which points to further funding after the Series C that the company has not announced in the same detail.",
          "That money paid for a real fleet and a real factory. Kepler builds its satellites in-house at a production facility in downtown Toronto, and at the time of the Series B it said it could manufacture ten satellites a month. The January 2026 launch put the first ten Aether satellites into orbit aboard a SpaceX Falcon 9 from Vandenberg Space Force Base in California, and the company says the satellites carry optical terminals and on-board computing that can process data in space.",
        ],
      },
      {
        heading: "Can you buy Kepler Communications stock?",
        paragraphs: [
          "Not through a broker, and not through a crowdfunding page. Kepler has never sold shares directly to the public, so there is no offering page for ordinary investors, and no brokerage app can sell you the stock because there is no listed stock to sell.",
          "The route that does exist is the secondary market for private company stock. Nasdaq Private Market lists Kepler Communications and explains the terms plainly: the stock does not trade on public exchanges, and buying is limited to accredited entities and institutional investors. Employees and former employees can sell their shares through the same venue, but only with the company's approval, which Nasdaq Private Market manages on their behalf.",
          "That is a very different picture from a company such as LiquidPiston, which has sold common stock directly to the public through crowdfunding rounds. Kepler has taken the venture capital path instead, raising from funds and institutions, so its shares sit with a small number of professional holders.",
          "Be careful with anyone offering Kepler Communications stock through an ordinary broker, or promising a pre-IPO allocation before a listing is announced. There is no listed stock for a broker to sell, and private share sales to ordinary investors are restricted in the United States and Canada. If an offer sounds like a shortcut around those rules, it is worth treating as a warning sign rather than an opportunity.",
        ],
      },
      {
        heading: "Is a Kepler Communications IPO coming?",
        paragraphs: [
          "No. Kepler Communications has not filed for an initial public offering, and it has not announced a listing date. A Canadian company in its position would most likely list on the Toronto Stock Exchange or a US exchange, and a prospectus on SEDAR+ or SEC EDGAR would be the real signal. There is none.",
          "The January 2026 launch and the company's growing defence and government work feed IPO talk, but talk is not a filing. A launch is a business milestone, not a step toward a listing, and the company has said nothing about going public.",
          "Until a filing appears, the honest answer is that nobody outside the company knows if or when it will list. If you want to follow it, the places to watch are the company's own news page and the securities regulators, not a price page for a ticker that does not exist.",
        ],
      },
      {
        heading: "How to check any private company yourself",
        paragraphs: [
          "You do not need to take a website's word for whether a company is listed. Two free checks settle it for most companies. First, search the name in SEC EDGAR for US companies, or SEDAR+ for Canadian ones such as Kepler. Companies that sell shares to the public must register and file reports there. Second, check the NYSE, Nasdaq and Toronto Stock Exchange directories of listed companies. A company in none of those places, with no symbol assigned, is not traded on those exchanges.",
          "Match the legal name, because Kepler is a shared name. Kepler Communications Inc. of Toronto builds satellite networks. Kepler Interactive, founded in London in 2020, is a video game publisher. Kepler Computing, founded in California in 2018, builds computer chips. All three are private, all three are unrelated, and reading about the wrong one is an easy mistake when search results mix them together.",
          "A final caution concerns prices. Some data sites publish indicative estimates for private companies, and one put Kepler near $47 a share in late November 2026. Those figures are model-derived estimates based on private trades, not market prices, and different providers give different numbers. They tell you roughly where private holders have traded, not what a share is worth on any open market.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the Kepler Communications stock symbol?",
        a: "There is none. Kepler Communications is a private company, so no exchange has assigned it a symbol, and there is no Kepler ticker to look up.",
      },
      {
        q: "Can I buy Kepler Communications stock on Robinhood or E*TRADE?",
        a: "No. The shares are not listed on any exchange, so no brokerage app can sell them. The only route is the secondary market for private stock, which is limited to accredited entities and institutional investors.",
      },
      {
        q: "How can accredited investors buy Kepler Communications stock?",
        a: "Through a secondary market venue such as Nasdaq Private Market, which works with accredited entities and institutional investors. Employees and former employees can sell through the same venue, but only with the company's approval.",
      },
      {
        q: "How much has Kepler Communications raised?",
        a: "The company raised a $92 million Series C in April 2023, led by IA Ventures, which brought total equity raised above $200 million. One of its investors, BDC Capital, says the company has raised more than $300 million to date.",
      },
      {
        q: "Will Kepler Communications go public with an IPO?",
        a: "There is no filing and no date. The company has not announced a listing, and its announcements describe a business funded by venture capital while it builds out its satellite network. A prospectus on SEDAR+ or SEC EDGAR would be the first real sign.",
      },
    ],
    sources: [
      { label: "Nasdaq Private Market: Kepler Communications stock", url: "https://www.nasdaqprivatemarket.com/company/kepler-communications/" },
      { label: "Kepler Communications: Kepler Successfully Launches First Tranche of Optical Relay Satellites, January 11, 2026", url: "https://kepler.space/kepler-successfully-launches-first-tranche-of-optical-relay-satellites/" },
      { label: "Wikipedia: Kepler Communications", url: "https://en.wikipedia.org/wiki/Kepler_Communications" },
      { label: "SpaceQ: Kepler Communications raises US$60 million in Series B funding, June 9, 2021", url: "https://spaceq.ca/kepler-communications-raises-us60-million-in-series-b-funding/" },
      { label: "BDC: How Kepler Communications is building real-time space infrastructure", url: "https://www.bdc.ca/en/articles-tools/business-strategy-planning/innovate/kepler-communications-building-canada-space-infrastructure" },
    ],
    status: "published",
  },
  {
    slug: "pharmacy-stock-management-software",
    title: "Pharmacy Stock Management Software: What It Does and How to Choose",
    excerpt:
      "Pharmacy stock software tracks every medicine by lot and expiry date, handles controlled drugs, and keeps the records inspectors ask for.",
    category: "stock-management",
    primaryKeyword: "pharmacy stock management software",
    secondaryKeywords: ["pharmacy inventory management software", "pharmacy inventory software", "pharmacy stock control software"],
    publishedAt: "2026-11-24",
    updatedAt: "2026-11-24",
    readingMinutes: 8,
    image: "/images/pharmacy-stock-management-software.svg",
    imageAlt:
      "Simple illustration of pharmacy shelves holding medicine bottles, with a clipboard checklist and a barcode label",
    intro:
      "Pharmacy stock management software is the system a pharmacy uses to track every medicine it holds, from the moment a delivery is received to the moment a prescription is filled. It keeps a live count of each drug, follows every batch by lot number and expiry date, and holds the records that federal and state rules require for controlled substances and drug tracing. This guide explains what the software does, the features that matter, and the questions worth asking before you buy.",
    takeaways: [
      "Pharmacy stock is tracked as a live record moved by each dispensing event, with every batch followed by lot number and expiry date so the shortest dated stock is used first.",
      "The features that matter most are perpetual inventory, lot and expiry tracking, controlled substance records, and electronic ordering with the wholesaler.",
      "Federal rules shape the software: the Drug Supply Chain Security Act requires package level tracing, and the DEA requires a full controlled substance inventory at least every two years.",
      "Most pharmacy stock software is a module inside a pharmacy management system such as PioneerRx, PrimeRx, Liberty Software or QS/1, and pricing is quoted for each pharmacy rather than listed.",
    ],
    sections: [
      {
        heading: "What makes pharmacy stock different",
        paragraphs: [
          "A pharmacy's stock is not like a shop's stock. Every item is a regulated medicine, and each bottle carries a lot number, an expiry date and a record of where it came from. Selling the wrong batch, or a bottle past its date, is a patient safety problem, not just a stock error.",
          "The core idea is perpetual inventory: the count is a live record that moves with each event, not a number updated at the end of the day. When a prescription is filled, the count falls and the batch is recorded. When a delivery arrives, the count rises against the purchase order. PioneerRx, one of the systems independent pharmacies use most, works this way, with every fill, return and adjustment leaving a traceable record that staff can reconcile.",
          "In practice, pharmacy stock software usually lives inside the pharmacy management system rather than as a separate tool. The same system that holds the patient record and the prescription also holds the stock, because the dispensing event is what moves the stock. PrimeRx describes its inventory the same way, as part of a system that tracks levels in line with state and federal requirements and sends electronic orders to wholesalers.",
        ],
      },
      {
        heading: "The features that matter most",
        paragraphs: [
          "Lot and expiry tracking sits at the top of the list. Each delivery is recorded by lot number and expiry date, and the system should dispense the shortest dated stock first, a practice known as first expiry, first out. It should also warn staff well before a batch expires, so the stock can be used or returned to the wholesaler while the supplier will still take it back.",
          "Controlled substance handling is the second feature that sets pharmacy software apart. The system must keep controlled drugs in records that are separate from the rest of the stock, track each movement, and produce the counts an audit needs.",
          "Ordering is the third feature. A good system raises purchase orders from low stock levels, sends them electronically to the wholesaler, and receives the delivery against the order so quantities and costs are checked at the door. PrimeRx shows cost comparisons between wholesalers and updates actual costs from the electronic files the wholesaler sends back.",
        ],
        subsections: [
          {
            heading: "Reports that pay for themselves",
            paragraphs: [
              "Three reports do most of the work. A stock valuation report shows what the shelves are worth. A slow moving stock report shows what has not sold and is tying up cash. A shrink report compares what the system says should be on hand with what a count finds, which is how diversion and errors surface.",
            ],
          },
          {
            heading: "Multi location and special inventories",
            paragraphs: [
              "A pharmacy that runs more than one shop, or serves a long term care home, or holds 340B stock, needs the system to keep those inventories apart. PrimeRx handles this with separate inventory buckets inside one system, each with its own rules. If your pharmacy holds stock for different purposes, ask whether the system keeps those buckets genuinely separate, because mixing them is a compliance problem as well as a counting problem.",            ],
          },
        ],
      },
      {
        heading: "The compliance rules that shape the software",
        paragraphs: [
          "The Drug Supply Chain Security Act, a federal law from 2013, requires prescription drugs to be traced at the package level as they move from manufacturer to dispenser. Trading partners must exchange transaction information electronically, and each package carries a product identifier with its national drug code, serial number, lot number and expiry date. The enhanced requirements took effect in November 2023, and the FDA gave different trading partners different exemption end dates, with larger dispensers reaching theirs in November 2025.",
          "Small dispensers have more time. The FDA has exempted small dispensers, and where applicable their trading partners, from certain requirements of the Act until November 27, 2027. A dispenser counts as small if, as of November 27, 2026, the company that owns it has 25 or fewer full time employees licensed as pharmacists or qualified as pharmacy technicians. No filing is needed to use the exemption, but a pharmacy buying software now should still ask how it handles transaction data, because the exemption ends and the record keeping duties stay in place throughout.",
          "Controlled substances carry their own federal rule. Under 21 CFR 1304.11, every registrant must take a complete inventory of all controlled substances on hand when they first start dispensing them, and again at least every two years. Schedule I and II drugs need an exact count. Schedules III to V can be estimated, unless a container holds more than 1,000 dosage units. The records must be kept for two years, and records for Schedule I and II substances must be kept separately from all other pharmacy records.",
          "State boards of pharmacy add their own rules on top of the federal ones, including how often a pharmacy must count stock and what an inspection will ask to see. Software cannot know your state's rules for you, but it should make the records easy to produce: dated counts, separate controlled substance lists, and an audit trail that shows who changed what and when.",        ],
      },
      {
        heading: "The main systems pharmacies use",
        paragraphs: [
          "Most independent pharmacies in the United States run one of a small set of pharmacy management systems, and inventory is one module inside them. The four names that come up most often are PioneerRx, PrimeRx, Liberty Software and QS/1.",
          "PioneerRx is the benchmark for independent pharmacies. Its inventory is built around the dispensing event, with lot and expiry tracking tied to how stock is actually used, and a mobile app that lets staff do cycle counts, check in wholesale shipments and manage bins from a phone.",
          "PrimeRx, from Micro Merchant Systems, is the breadth play. It suits a pharmacy that is also a compounding lab, a long term care provider or a 340B contract pharmacy, because its separate inventory buckets keep those worlds apart in one system. Its inventory features include electronic ordering with wholesalers and cost comparisons between them.",
          "Liberty Software, whose system is called PharmacyOne, pairs inventory control with point of sale and prescription management, and its perpetual stock updates are driven by dispensing transactions, with lot and expiry detail carried into reconciliation records. QS/1 is the name most often linked to controlled substance accounting. None of these vendors publish prices, so every quote depends on the size of the pharmacy, the number of locations and the modules chosen.",
        ],
      },
      {
        heading: "Costs, trials and switching",
        paragraphs: [
          "Pricing is almost always quoted rather than listed, and it usually takes the form of a monthly subscription that rises with the number of users, locations and modules. The subscription is only part of the cost. There is the time to load the product list, set reorder points and train staff, and some vendors charge separately for data migration, hardware such as scanners, or premium support.",
          "A trial is worth more than a demonstration, but only if you run it with your own data. Load a real slice of your product list, including controlled drugs, short dated stock, and products sold in more than one pack size. Receive a delivery, fill some prescriptions, and run the expiry report and the stock valuation report. If the numbers do not match what you counted by hand, find out why before you commit.",
          "Switching later is possible but never free. Moving products, open orders and stock values from one system to another takes a stocktake and a careful import, and the history rarely comes across cleanly. That is why the choice deserves a week of testing rather than an afternoon of reading feature lists. If your current system is also your dispensing system, switching stock software usually means switching the whole platform, so weigh that before you start.",
        ],
      },
      {
        heading: "Questions to ask before you buy",
        paragraphs: [
          "Start with your own pharmacy, not the seller's feature list. How many products do you hold, how many move on a busy day, how many locations are involved, and how much of the stock is controlled substances. Then ask whether the system tracks lots and expiry dates on every item, whether it warns you before stock expires, and whether it dispenses the shortest dated batch first.",          "Ask how the system handles the Drug Supply Chain Security Act, including receiving and storing transaction data from your wholesaler, and whether it can produce the records an inspector would ask for. Ask how it handles the biennial controlled substance inventory, and whether Schedule I and II records are kept separately as the rule requires. Ask how your data comes out if you leave, and what happens if the internet connection drops mid shift.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is pharmacy stock management software?",
        a: "It is software that tracks every medicine a pharmacy holds, from delivery to dispensing. It keeps a live count of each drug, follows every batch by lot number and expiry date, and holds the records that federal and state rules require for controlled substances and drug tracing.",
      },
      {
        q: "Can a pharmacy use generic inventory software instead?",
        a: "It can for the counting, but generic software does not know about lot and expiry tracking by batch, controlled substance records, or the Drug Supply Chain Security Act. Most pharmacies run inventory as a module inside a pharmacy management system such as PioneerRx, PrimeRx, Liberty Software or QS/1, because the dispensing event is what moves the stock.",
      },
      {
        q: "What does the Drug Supply Chain Security Act require a pharmacy's software to do?",
        a: "The Act requires prescription drugs to be traced at the package level, with transaction information exchanged electronically between trading partners. Larger dispensers reached the end of their exemption in November 2025. Small dispensers, whose owning company had 25 or fewer full time pharmacists or pharmacy technicians as of November 27, 2026, are exempt from certain requirements until November 27, 2027, but the record keeping duties stay in place.",
      },
      {
        q: "How often must a pharmacy count its controlled substances?",
        a: "At least every two years, under 21 CFR 1304.11, with a complete inventory when the pharmacy first starts dispensing controlled substances. Schedule I and II drugs need an exact count. Schedules III to V can be estimated unless a container holds more than 1,000 dosage units. Records must be kept for two years, and Schedule I and II records must be kept separately.",
      },
      {
        q: "How much does pharmacy stock management software cost?",
        a: "Vendors do not publish prices. It is usually a monthly subscription quoted for each pharmacy, rising with users, locations and modules, plus the cost of setup, data migration and staff training. Ask for the full price of the setup you will actually use before you buy.",
      },
    ],
    sources: [
      { label: "FDA: Exemptions under the Drug Supply Chain Security Act", url: "https://www.fda.gov/drugs/drug-supply-chain-security-act-dscsa/exemptions-under-drug-supply-chain-security-act" },
      { label: "PrimeRx: Pharmacy management software", url: "https://www.primerx.io/primerx-software" },
      { label: "21 CFR 1304.11: Inventory requirements for controlled substances", url: "https://www.gpo.gov/fdsys/pkg/CFR-2011-title21-vol9/pdf/CFR-2011-title21-vol9-sec1304-11.pdf" },
      { label: "Aeroz: DSCSA deadlines and exemption end dates", url: "https://aeroz.io/dscsa-deadlines" },
    ],
    status: "published",
  },
  {
    slug: "wonder-restaurant-stock",
    title: "Wonder Restaurant Stock: Can You Buy Shares in Wonder Group?",
    excerpt:
      "Wonder Group is still private, so there is no Wonder stock to buy. It filed confidentially for an IPO in November 2026. Here is what that means.",
    category: "stocks",
    primaryKeyword: "wonder restaurant stock",
    secondaryKeywords: ["wonder group stock", "wonder stock symbol", "is wonder publicly traded", "wonder group IPO"],
    publishedAt: "2026-11-25",
    updatedAt: "2026-11-25",
    readingMinutes: 8,
    image: "/images/wonder-restaurant-stock-food-hall.svg",
    imageAlt:
      "Simple illustration of a food hall counter with dishes from several restaurants under heat lamps, beside a large question mark",
    intro:
      "Wonder Group is a private company, so there is no Wonder restaurant stock to buy and no ticker symbol to look up. The food hall and delivery business, founded in 2018 by Marc Lore, filed confidentially for an initial public offering on November 5, 2026, but it has not said how many shares it will sell, at what price, or when trading might start. Until a public filing appears, the only figures available are the private funding rounds the company has announced.",
    takeaways: [
      "Wonder Group is private. There is no Wonder stock, no ticker symbol, and no exchange where its shares trade.",
      "Wonder filed a confidential draft registration statement for an IPO on November 5, 2026, but has disclosed no share count, price range or listing date.",
      "Its July 2026 Series D raised $650 million at a $9 billion pre-money valuation, and the company has raised more than $3 billion in total since 2021.",
      "Before an IPO, the only routes to Wonder shares are the private secondary market and employee stock, both of which carry strict limits and real risks.",
    ],
    sections: [
      {
        heading: "Is there a Wonder stock?",
        paragraphs: [
          "No. Wonder Group is a private company, and its shares do not trade on any public exchange. There is no ticker symbol, no listed price, and no way to buy Wonder stock through a brokerage account today.",
          "That surprises some people, because Wonder is a large and visible business. Its food halls sit on busy streets across the Northeast, its Grubhub marketplace delivers food across the country, and its founder, Marc Lore, is well known from Diapers.com and Jet.com. Size and visibility do not make a company public, though. A company only becomes publicly traded when it completes an IPO and lists its shares, and Wonder has not done that yet.",
          "Search results can mislead here. Some finance sites show a page for Wonder with a chart or a price, and some show tickers that belong to other companies with similar names. None of those is Wonder Group stock, because no such stock exists. If a site offers you Wonder shares at a set price, treat it with care and check the company's own announcements before acting.",
        ],
      },
      {
        heading: "What Wonder Group actually is",
        paragraphs: [
          "Wonder started in 2018 as a food delivery idea built around vans that cooked meals on the way to the customer. It has since become a food technology platform with several parts. Its food halls let customers order dishes from many restaurant brands in a single order, with the food cooked in one kitchen. Its marketplace, Grubhub, delivers food from hundreds of thousands of local restaurants. It also owns meal kit company Blue Apron and media company Tastemade, and it bought Sweetgreen's kitchen robotics unit, Spyce, to automate parts of food preparation.",
          "The company said its footprint tripled from 46 locations to 140 between its May 2025 funding announcement and July 2026. It has also said it plans to open more than 100 locations in Texas by the end of 2027, and it is testing drone delivery there with Zipline.",
          "Wonder is based in New York and run by founder and chief executive Marc Lore. Lore sold Diapers.com to Amazon and Jet.com to Walmart, and he has said openly for years that he wants to take Wonder public rather than sell it.",
        ],
      },
      {
        heading: "Funding history and valuation",
        paragraphs: [
          "Wonder has raised more than $3 billion from private investors since 2021. The rounds reported so far show a valuation that has climbed steeply. In May 2025 it raised $600 million at a valuation reported as more than $7 billion, led by existing shareholders including New Enterprise Associates, Accel, Google Ventures and Forerunner, with Amex Ventures among the strategic investors.",
          "In July 2026 it raised $650 million in a Series D round at a $9 billion pre-money valuation, which puts the post-money value at $9.65 billion. Existing investors Accel, GV and New Enterprise Associates took part, and new investors included funds managed by AllianceBernstein, ARK Invest and Kayne Anderson Rudnick. Goldman Sachs, Jefferies and J.P. Morgan acted as placement agents.",
          "A private valuation is not a share price. It is the value the company and its investors agreed for one funding round, based on the terms of that round. It does not tell you what the shares would be worth on a public exchange, and the IPO price, when it comes, could be higher or lower.",
        ],
        subsections: [
          {
            heading: "The funding rounds so far",
            paragraphs: [
              "The pattern is easy to follow. A $700 million round in March 2024, when Wonder had 11 brick and mortar locations, was followed by the $600 million round in May 2025 and the $650 million Series D in July 2026. Each round funded the same plan: more food halls, growth of the Grubhub marketplace, and investment in robotics and artificial intelligence.",
              "Along the way, Wonder spent more than $1 billion on acquisitions. It bought Blue Apron for $103 million in 2023, Grubhub for $650 million in early 2025, and Sweetgreen's robotics unit for $186 million. It has also started buying individual restaurant brands, such as Blue Ribbon Fried Chicken and Mighty Quinn's BBQ, and adding them to its food halls.",
            ],
          },
        ],
      },
      {
        heading: "The IPO filing: what we know and what we do not",
        paragraphs: [
          "On November 5, 2026, Wonder announced that it had confidentially submitted a draft registration statement to the US Securities and Exchange Commission for a proposed offering of Class A common stock. A confidential filing lets a company start the IPO process without publishing its financial statements yet. The public version of the filing, called an S-1, appears later, and that is when revenue, losses and the share count become public.",
          "Wonder has not disclosed how many shares it plans to sell, the price range, the exchange it would list on, or the date trading might start. Reporting around the filing has pointed to a possible listing in 2027, but the company itself has not confirmed a date, and a confidential filing does not guarantee an IPO will happen at all. Companies sometimes withdraw or delay after filing.",
          "What the filing does tell you is intent. Wonder has spent years saying it wants to go public, it hired a chief financial officer with IPO experience, and it added former Chipotle chief financial officer Jack Hartung to its board in 2026. The confidential filing is the concrete step that follows those preparations.",
          "Until the public S-1 appears, there is no audited picture of Wonder's revenue or losses. Some reports have cited investor materials projecting revenue of just under $2 billion for 2026, but those figures are not audited disclosures, and the public filing will be the first reliable source.",
        ],
      },
      {
        heading: "Can you buy Wonder stock before the IPO?",
        paragraphs: [
          "For most people, the answer is no. Wonder shares are held by the company, its employees and its private investors. They do not trade on a public exchange, and a regular brokerage account cannot buy them.",
          "There are two routes that exist in principle. The first is the private secondary market, where existing shareholders sometimes sell shares to other private investors through specialist platforms. These sales are usually limited to accredited investors, the prices are set by private negotiation, and the company often has a right to approve or block the sale. The second is employee stock, which only applies to people who work at Wonder or used to.",
          "Both routes carry risks that do not apply to public shares. There is no public price to check, so you cannot tell easily whether the price offered is fair. The shares cannot be sold quickly if you need the money. And private company shares are a common target for scams, including websites that list a fake ticker or promise shares in a company that has not listed.",
          "For most readers, the practical step is to wait for the public filing. When Wonder publishes its S-1, it will name the ticker, the exchange and the price range, and any brokerage account will then be able to buy the shares once trading starts. Until then, checking the SEC's EDGAR database for a Wonder filing is the most reliable way to follow the story.",
        ],
      },
      {
        heading: "What to watch next",
        paragraphs: [
          "The next public milestone is the S-1 filing itself. When it appears on EDGAR, it will show Wonder's revenue, losses, cash position and share structure for the first time. Watch for the ticker symbol, the exchange, the number of shares offered and the price range.",
          "After the S-1, the usual steps are a roadshow, a priced offering and the first day of trading. The gap between a confidential filing and a listing is often a few months, but it can stretch longer if markets turn or the company needs more time.",
          "A second thing to watch is the Texas expansion. Wonder has tied much of its growth story to opening more than 100 locations there by the end of 2027, and the pace of those openings will feature in the story it tells public investors.",
          "If you want to follow the company without buying anything, the reliable sources are Wonder's own newsroom, its SEC filings on EDGAR, and established business reporting. Be wary of any site that claims to sell Wonder stock today, and check the ticker against an exchange directory before trusting it.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is Wonder publicly traded?",
        a: "No. Wonder Group is a private company. Its shares do not trade on any stock exchange, and it has no ticker symbol. It filed confidentially for an IPO on November 5, 2026, but has not announced a listing date.",
      },
      {
        q: "What is Wonder's stock symbol?",
        a: "It does not have one yet. A ticker symbol is assigned when a company lists on an exchange, and Wonder has not listed. Any ticker you see attached to the name Wonder belongs to a different company or is made up.",
      },
      {
        q: "When will Wonder IPO?",
        a: "No date has been announced. Wonder submitted a confidential draft registration statement on November 5, 2026, and reporting has pointed to a possible listing in 2027, but the company has not confirmed timing, a share count or a price range. A confidential filing does not guarantee an IPO will happen.",
      },
      {
        q: "How much is Wonder worth?",
        a: "Its last funding round, a $650 million Series D in July 2026, was done at a $9 billion pre-money valuation, which implies a post-money value of about $9.65 billion. That is a private funding valuation, not a public market value, and the IPO price could differ.",
      },
      {
        q: "Can I buy Wonder stock before the IPO?",
        a: "Not through a regular brokerage account. The only routes are the private secondary market, which is generally limited to accredited investors and subject to company approval, and employee stock, which only applies to Wonder staff. For most people, the practical step is to wait for the public S-1 filing and the listing that follows.",
      },
    ],
    sources: [
      { label: "TechCrunch: Food delivery startup Wonder files for IPO as it explores its next big bite", url: "https://techcrunch.com/2026/11/05/food-delivery-startup-wonder-files-for-ipo-as-it-explores-its-next-big-bite/" },
      { label: "Wonder via PR Newswire: Wonder Announces $650 Million Series D Round at a $9 Billion Pre-Money Valuation", url: "https://www.prnewswire.com/news-releases/wonder-announces-650-million-series-d-round-at-a-9-billion-pre-money-valuation-302827208.html" },
      { label: "Restaurant Dive: Wonder raises $600M, will nearly double unit count in 2025", url: "https://www.restaurantdive.com/news/wonder-raises-600-million-7-billion-valuation/747284/" },
      { label: "QSR Magazine: Wonder Raises $650 Million at $9 Billion Valuation", url: "https://www.qsrmagazine.com/story/wonder-raises-650-million-at-9-billion-valuation/" },
    ],
    status: "published",
  },
  {
    slug: "grocery-stock-management-software",
    title: "Grocery Stock Management Software: What It Does and How to Choose",
    excerpt:
      "Grocery stock software tracks perishable goods by lot and expiry date, rotates stock shortest dated first, and keeps the records a recall needs.",
    category: "stock-management",
    primaryKeyword: "grocery stock management software",
    secondaryKeywords: ["grocery inventory management software", "grocery store inventory software", "supermarket inventory software"],
    publishedAt: "2026-11-26",
    updatedAt: "2026-11-26",
    readingMinutes: 10,
    image: "/images/grocery-stock-management-software.svg",
    imageAlt:
      "Simple illustration of grocery shelves holding fruit and packaged goods, with a checklist and a barcode label",
    intro:
      "Grocery stock management software is the system a grocery store uses to track everything it holds, from canned goods with a two year shelf life to milk that must sell within days. It keeps a live count of each product, follows perishable stock by lot and expiry date, and raises orders when stock runs low.",
    takeaways: [
      "Grocery stock is tracked by lot and expiry date, not just by quantity, because so much of it is perishable and the shortest dated stock has to sell first.",
      "The features that matter most are lot and expiry tracking, first-expired first-out rotation, expiry alerts, and purchase orders tied to real sales.",
      "The FDA food traceability rule requires lot level records for high risk foods such as leafy greens, shell eggs and soft cheeses, with enforcement held off until July 20, 2028.",
      "Most grocery stock software is part of a point of sale system such as Lightspeed, or a grocery specific platform such as ECRS CATAPULT, and pricing is quoted for each store rather than listed.",
    ],
    sections: [
      {
        heading: "What makes grocery stock different",
        paragraphs: [
          "A grocery store holds thousands of products with very different shelf lives on the same shelves. A can of soup may sit for two years, a carton of milk has days, and fresh produce can turn in less than a week. A stock count that ignores expiry dates is not enough here, because the question is not only how many units are on hand, but how long each one can still be sold.",
          "The core idea is perpetual inventory: the count is a live record that moves with each event, not a number updated at the end of the day. When a customer buys a product at the till, the count falls. When a delivery arrives at the back door, the count rises against the purchase order. Barcode scanning at both points keeps the record honest, so a discrepancy can be traced rather than guessed at.",
          "Grocery stock also includes goods sold by weight. Produce, meat and deli items are priced by the pound, and the weight received is rarely the weight ordered, so a system built for groceries records the actual weight of each delivery. Shrink, the gap between what the system says should be on hand and what a count finds, comes from spoilage, damaged packaging, theft and scanning errors at the till. A good system reports where the losses happen, so the owner can see whether the problem is a cold case that runs warm, a product ordered in too large a quantity, or a till where items are regularly missed.",
        ],
      },
      {
        heading: "The features that matter most",
        paragraphs: [
          "Lot and expiry tracking sits at the top of the list. Each delivery is recorded by lot number and expiry date, and the system should warn staff well before a batch expires, so the stock can be moved to the front, marked down or returned to the supplier while there is still time. Some systems suggest markdowns from the sales rate and the days left, which beats a manager walking the aisles with a pricing gun and a guess.",
          "Ordering is the second feature. A good system raises purchase orders from low stock levels, sends them to the supplier, and receives the delivery against the order so quantities and prices are checked at the door. Lightspeed, one of the systems grocery stores use most, works this way, with real time stock tracking, reorder points and built in purchase orders.",
          "The third feature is the link between the shop floor and the online store. Many grocery stores now sell online for pickup or delivery, and those orders draw from the same stock as the shelves. If the online store shows its own count, it will sell items that are already gone. The stock record has to be one record, shared by the tills, the website and the stockroom.",
        ],
        subsections: [
          {
            heading: "First-expired first-out, not first-in first-out",
            paragraphs: [
              "Most inventory software rotates stock first in, first out, which means the oldest delivery sells first. That is not enough for perishable goods. A delivery received last week can expire sooner than one received two weeks ago, because shelf life depends on the production date, not the delivery date. First-expired first-out, known as FEFO, picks the batch with the nearest expiry date first, whatever order the batches arrived in.",
              "FEFO is what keeps short dated stock from becoming a write off. It only works if the system knows the expiry date of every batch, which is why lot level expiry tracking and FEFO belong together. When you compare systems, ask for a demonstration with two batches of the same product that arrived on different days with different expiry dates, and watch which one the system picks first.",
            ],
          },
        ],
      },
      {
        heading: "Traceability and the food safety rule",
        paragraphs: [
          "The FDA food traceability rule, issued under section 204 of the Food Safety Modernization Act, requires businesses that manufacture, process, pack or hold foods on the Food Traceability List to keep lot level records at defined points in the supply chain, known as Critical Tracking Events. The list covers high risk foods such as soft cheeses, shell eggs, nut butters, leafy greens and tomatoes.",
          "For each event, the business must record key data elements that link the lot code, the product, the quantity, the locations and the dates, and it must be able to hand the FDA an electronic sortable spreadsheet of those records within 24 hours of a request. Records must be kept for two years. The rule was published in November 2022 with an original compliance date of January 20, 2026. The FDA has since proposed moving that date by 30 months to July 20, 2028, and Congress has barred the agency from using appropriated funds to enforce the rule before that same date. The requirements have not changed, so the extra time is for building the record keeping, not for ignoring it.",
          "A grocery store that only sells food at retail is largely outside the rule, because retail food establishments are exempt from most of its requirements. But a store that packs produce, runs a deli that transforms listed foods, or operates a warehouse that ships to other stores can fall inside it, and the distribution centres that supply grocery stores are covered. Even where the rule does not apply, lot traceability is what makes a recall manageable: a store that can find every affected lot by code can pull it in an hour, while a store that cannot may have to pull the whole product line.",
        ],
      },
      {
        heading: "The main systems grocery stores use",
        paragraphs: [
          "Most grocery stock software arrives as part of a point of sale system rather than as a separate tool, because the sale at the till is what moves the stock. Lightspeed Retail is the name that comes up most often for independent and mid sized grocery stores. It pairs the till with real time inventory tracking, reorder points, purchase orders, barcode scanning and multi location stock views, and it handles online ordering for pickup and delivery from the same stock record. Its grocery page also notes age verification for alcohol sales and bottle fee charges. One trade off to check in a trial is that weighted goods need careful item setup, and lot and expiry tracking is less deep than in a system built for perishables.",
          "ECRS CATAPULT is the grocery specific option. Built for supermarkets rather than general retail, its expiry handling shapes receiving and stockroom work, so short dated stock is flagged when it arrives rather than discovered later on the shelf.",
          "Beyond the till, there are inventory platforms built for food businesses and distributors. DOSS, Cin7 Core, Fishbowl, NetSuite and Aptean all offer lot tracking with expiry date fields and FEFO picking, and they suit a grocery business that also runs a warehouse, a central kitchen, or several stores supplied from one depot. Fishbowl fits a small business on QuickBooks that wants basic lot tracking without moving to a full ERP system. NetSuite and Aptean are the deeper end, covering catch weight and full traceability, but they take longer to set up and usually need an implementation partner. None of these vendors publish prices, so every quote depends on the size of the store, the number of locations and the modules chosen.",
        ],
      },
      {
        heading: "Costs, trials and switching",
        paragraphs: [
          "Pricing is almost always quoted rather than listed, usually as a monthly subscription that rises with registers, locations and users. The subscription is only part of the cost. There is the time to load the product list, set reorder points and train staff, plus hardware such as scanners, scales and label printers, and data migration if you are moving from another system.",
          "A trial is worth more than a demonstration, but only if you run it with your own data. Load a real slice of your product list, including weighted items and short dated stock. Receive a delivery, sell through the till, run the expiry report, and count one aisle by hand. If the numbers do not match what you counted, find out why before you commit.",
          "Switching later is possible but never free. Moving products, open orders and stock values from one system to another takes a stocktake and a careful import, and the history rarely comes across cleanly. That is why the choice deserves a week of testing rather than an afternoon of reading feature lists. If your current system is also your till system, switching stock software usually means switching the whole platform, so weigh that before you start.",
        ],
      },
      {
        heading: "Questions to ask before you buy",
        paragraphs: [
          "Start with your own store, not the seller's feature list: how many products you hold, how many move on a busy day, how many locations are involved, and how much of the range is perishable. Then ask whether the system tracks lots and expiry dates on every item, whether it rotates stock first-expired first-out, and whether it warns you before stock expires and suggests a markdown while the stock can still be sold.",
          "Ask how the system handles weighted goods, from receiving to the till, and whether online orders for pickup and delivery draw from the same stock record as the shelves. Ask how it handles the FDA traceability rule for the listed foods you carry, and whether it can produce the lot records and the sortable spreadsheet the rule calls for. Ask how your data comes out if you leave, and what happens at the till if the internet connection drops mid shift.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is grocery stock management software?",
        a: "It is software that tracks everything a grocery store holds, from delivery to sale. It keeps a live count of each product, follows perishable stock by lot number and expiry date, raises purchase orders when stock runs low, and produces the reports that show stock value, slow movers and waste.",
      },
      {
        q: "What is FEFO and why does it matter for groceries?",
        a: "FEFO stands for first-expired first-out. It means the batch with the nearest expiry date sells first, whatever order the batches arrived in. It matters because shelf life depends on the production date, not the delivery date, so a first-in first-out system can leave short dated stock on the shelf until it has to be thrown away.",
      },
      {
        q: "Does the FDA food traceability rule apply to grocery stores?",
        a: "Mostly it applies to the supply chain behind the store, not the shop floor. Retail food establishments are exempt from most of its requirements, but a store that packs produce, runs a deli that transforms listed foods, or operates a warehouse can be covered. The compliance date has been proposed to move to July 20, 2028, and Congress has barred enforcement before that date, but the record keeping requirements have not changed.",
      },
      {
        q: "Can a small grocery store use generic inventory software instead?",
        a: "It can for the counting, but generic software does not know about lot and expiry tracking, FEFO rotation, weighted goods, or food traceability records. Most grocery stores run inventory as part of a point of sale system such as Lightspeed, or a grocery specific platform such as ECRS CATAPULT, because the sale at the till is what moves the stock.",
      },
      {
        q: "How much does grocery stock management software cost?",
        a: "Vendors do not publish prices. It is usually a monthly subscription quoted for each store, rising with registers, locations and users, plus setup, data migration, hardware such as scanners and scales, and staff training. Ask for the full price of the setup you will actually use before you buy.",
      },
    ],
    sources: [
      { label: "FDA: FSMA Final Rule on Requirements for Additional Traceability Records for Certain Foods", url: "https://www.fda.gov/food/food-safety-modernization-act-fsma/fsma-final-rule-requirements-additional-traceability-records-certain-foods" },
      { label: "Lightspeed: Grocery store POS and inventory management", url: "https://www.lightspeedhq.com/pos/retail/grocery-store-pos/" },
      { label: "DOSS: Best Food Inventory Management Software for Perishable Goods (2026)", url: "https://www.doss.com/resources/trends/best-food-inventory-management-software-for-perishable-goods-tracking" },
      { label: "OFW Law: FSMA 204 Delay and the Traceability Duties That Remain", url: "https://ofwlaw.com/fsma-204-food-traceability-rule/" },
    ],
    status: "published",
  },
  {
    slug: "how-to-buy-rad-intel-stock",
    title: "How to Buy RAD Intel Stock: Private Shares, the RADI Ticker and the CrowdSAFE Route",
    excerpt:
      "RAD Intel is still a private company, so you cannot buy its stock on an exchange. The only route open now is its Regulation CF CrowdSAFE offering.",
    category: "stocks",
    primaryKeyword: "how to buy rad intel stock",
    secondaryKeywords: ["rad intel stock", "RAD Intel stock price", "RADI stock ticker", "RAD Intel IPO"],
    publishedAt: "2026-11-27",
    updatedAt: "2026-11-27",
    readingMinutes: 8,
    image: "/images/how-to-buy-rad-intel-stock.svg",
    imageAlt:
      "Simple illustration of a laptop showing a rising chart line beside a large question mark",
    intro:
      "RAD Intel is still a private company, so there is no RAD Intel stock trading on the Nasdaq or the New York Stock Exchange. The company has reserved the ticker RADI, but that reservation is not a listing, and no IPO date has been announced. The only way to invest today is through the company's own Regulation CF offering, which sells a CrowdSAFE rather than shares.",
    takeaways: [
      "RAD Intel is private. You cannot buy its stock through a brokerage account, and the reserved RADI ticker is not a listing.",
      "The current route is a Regulation CF CrowdSAFE on the company's investor portal, with a $1,000 minimum and a $300 million valuation cap.",
      "A CrowdSAFE is not stock today. It converts into shares only if a triggering event happens, such as a priced funding round, an acquisition or an IPO.",
      "CrowdSAFE investments are illiquid, carry no maturity date and can lose everything, so read the Form C on SEC EDGAR before putting money in.",
    ],
    sections: [
      {
        heading: "Can you buy RAD Intel stock on the stock market?",
        paragraphs: [
          "You cannot buy RAD Intel stock on the stock market today. RAD Intel is the trading name of Rad Technologies Inc., a private company founded in 2018, and its shares do not trade on the Nasdaq, the New York Stock Exchange, or any other exchange. A search for RAD Intel in a brokerage app will return nothing to buy.",
          "The confusion comes from the ticker. RAD Intel has reserved RADI as its proposed Nasdaq symbol, and that reservation is widely quoted online as if a listing were already in place. The company itself is clear on this point: reserving a ticker is an administrative step only. It is not an application for listing, not an approval, and not a sign that the shares will trade on Nasdaq. No IPO date has been announced.",
          "That leaves two things to watch for. First, any website or social media post that shows a live price for RADI is showing something else, or nothing at all, because there is no public market to price the shares. Second, anyone offering to sell you RAD Intel shares outside the company's own offering should be treated with care. The only documented route in is the crowdfunding offering described below.",
        ],
      },
      {
        heading: "What RAD Intel does",
        paragraphs: [
          "RAD Intel sells AI marketing intelligence. Its platform studies content, creators and placements across brands and social channels, and tries to predict which combinations will perform before the money is spent. The name RAD stands for Remove All Doubt, which sums up the pitch: brands spend heavily on creators and media without knowing in advance what will land.",
          "The customer list is the strongest part of the story. The company says it works with more than 50 enterprise clients, signed more than 200 sales contracts in 2026 so far, and holds preferred partner status across Omnicom agencies in 2026 after scaling from a pilot that began in October 2023. Its investor page also names recurring seven figure contracts with Fortune 1000 brands across gaming, entertainment, fashion and healthcare.",
          "In February 2026 the company formalised a holding company structure. Two standalone operating businesses, RAD Amplify for managed marketing services and Lickly for mid market software, sit under the parent, and the parent holds the intellectual property, the data and the platform behind them. The strategy, which the company calls AIBO, is to buy founder led marketing companies and run them on that shared AI layer. The first such deal was a majority acquisition of AV Communications, a multicultural marketing agency, completed in June 2026.",
        ],
      },
      {
        heading: "The route open today: a Regulation CF CrowdSAFE",
        paragraphs: [
          "The route open today runs through the company's own investor portal at invest.radintel.ai, using DealMaker Securities LLC as the intermediary. It is a Regulation CF offering, which is the SEC rule that lets a private company raise money from the general public through a registered intermediary, with the offering statement filed on Form C.",
          "This round does not sell shares. It sells a CrowdSAFE, a simple agreement for future equity, and the difference matters enough to have its own section below. The minimum investment is $1,000, plus a 2 percent processing fee capped at $200, so the smallest commitment costs $1,020 in total. The CrowdSAFE carries a $300 million post money valuation cap, and the company adds a bonus to the SAFE principal that can reach 50 percent, including an 18 percent time bonus for investments funded by December 10, 2026. The offering deadline in the Form C is April 30, 2027.",
          "The filing history shows the round is already moving. The Form C was filed on October 9, 2026 and amended on October 28, and a progress update filed on November 17 said the offering had reached its target amount on November 5, having accepted $283,254. That is a small sum next to the maximum of about $3.95 million, so the round stays open until the deadline or until the company closes it.",
          "The practical steps are simple. Read the Form C on SEC EDGAR before anything else, starting with the risk factors and the CrowdSAFE terms. Check that DealMaker Securities LLC is the intermediary named in the filing, and confirm the firm on FINRA BrokerCheck. Then invest only through the link on the company's own investor portal, never through a third party who contacts you first.",
        ],
      },
      {
        heading: "What a CrowdSAFE is, and what it is not",
        paragraphs: [
          "A CrowdSAFE is a contract, not a share. You pay money now, and the agreement is designed to convert into equity later, when a triggering event happens. The usual triggers are a priced financing round, an acquisition, or an IPO. The price you convert at is set by the valuation cap, which in this round is $300 million, and any bonus is added to your principal before conversion.",
          "What it does not give you is a timetable. A CrowdSAFE has no maturity date, and the company is under no duty to repay you by any particular date. If no triggering event ever happens, the agreement may never convert, and you could lose some or all of your money. Even if it does convert, the shares you receive are private shares with transfer restrictions, so conversion does not create something you can sell.",
          "The last round was different, which is worth knowing if you compare prices online. In July 2026 the company ran a Regulation CF offering of actual Class B common stock at $1.05 per share, with a minimum of $999.60. That round closed having raised $1,048,901.42. The company says its offering price rose from $0.50 to $1.05 over the two years to 2026, and that more than 30,000 investors have put in more than $88 million across its rounds. Those figures come from the company itself, and the valuation is set by the company, so treat them as its own account rather than a market price.",
        ],
      },
      {
        heading: "Checks to run before you invest",
        paragraphs: [
          "Start with the filing, not the marketing page. The Form C for the current round is on SEC EDGAR under Rad Technologies Inc., CIK 1810055, and it carries the risk factors, the use of funds, and the full CrowdSAFE terms. The company's most recent annual report on Form C-AR showed revenue of $1.2 million and a net loss of $8.6 million, which is normal for a company at this stage but worth knowing before you invest.",
          "Check the intermediary and the channel. The offering runs through DealMaker Securities LLC, and the payment route should start at invest.radintel.ai. If someone offers you RAD Intel shares by message, email, or a different website, stop and compare what they are offering against the Form C. Secondary marketplaces for private shares do exist, and shares in private companies sometimes change hands there, but there is no verified listing for RAD Intel shares on any such platform, so do not assume one is genuine.",
          "Finally, weigh the wait. Crowdfunding investments in private companies are long term by nature. There may be years between your investment and any event that creates a return, and there may never be one. If that wait, and the chance of losing the money, does not fit what you can afford, the right move is to leave it alone and watch the company's filings instead. Nothing here is financial advice, and a licensed adviser can help you judge whether a private offering fits your position.",
        ],
        subsections: [
          {
            heading: "A short checklist before you invest",
            paragraphs: [
              "Read the Form C risk factors and the CrowdSAFE terms in full. Confirm DealMaker Securities LLC is the intermediary named in the filing and check the firm on FINRA BrokerCheck. Make sure you understand the $300 million valuation cap, the bonus terms, and the fact that the agreement has no maturity date. Confirm the investment is money you can afford to lose, and keep a copy of every document you sign.",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is RAD Intel publicly traded?",
        a: "No. RAD Intel is a private company, and its shares do not trade on any exchange. It has reserved the Nasdaq ticker RADI, but the company says that is an administrative step only, not a listing, and no IPO date has been announced.",
      },
      {
        q: "What is the RAD Intel stock price?",
        a: "There is no public stock price because there is no public market. The last round that sold actual shares, a Regulation CF offering in July 2026, priced Class B common stock at $1.05 per share. The current round sells a CrowdSAFE with a $300 million valuation cap, which is not a share price.",
      },
      {
        q: "What is the minimum investment in RAD Intel?",
        a: "The current Regulation CF CrowdSAFE has a $1,000 minimum, plus a 2 percent processing fee capped at $200, so the smallest commitment costs $1,020 in total. The offering runs through DealMaker Securities LLC on the company's investor portal at invest.radintel.ai.",
      },
      {
        q: "What happens to a CrowdSAFE if RAD Intel never goes public?",
        a: "A CrowdSAFE can also convert on a priced financing round or an acquisition, not only on an IPO. But if no triggering event ever happens, it may never convert. CrowdSAFEs have no maturity date and no guaranteed return, so an investor could lose some or all of the money.",
      },
      {
        q: "Can I sell my RAD Intel investment later?",
        a: "Not easily. CrowdSAFEs and the private shares they convert into carry transfer restrictions and there is no public market for them. Secondary marketplaces sometimes list shares in private companies, but there is no verified listing for RAD Intel shares on any such platform, so expect to hold for years, if a sale is possible at all.",
      },
    ],
    sources: [
      { label: "RAD Intel: Invest in RAD Intel, Regulation CF CrowdSAFE", url: "https://invest.radintel.ai/" },
      { label: "SEC EDGAR: Rad Technologies Inc. Form C offering statement, July 2026", url: "https://www.sec.gov/Archives/edgar/data/1810055/000149315226037428/formca.htm" },
      { label: "SEC EDGAR: Rad Technologies Inc. filings, CIK 1810055", url: "https://www.sec.gov/edgar/browse/?CIK=1810055" },
      { label: "PitchBook: RAD Intel company profile", url: "https://pitchbook.com/profiles/company/433131-40" },
      { label: "Wefunder: RAD Intel updates, team and funding progress", url: "https://wefunder.com/rad/details" },
    ],
    status: "published",
  },
  {
    slug: "jewellery-stock-management-software",
    title: "Jewellery Stock Management Software: What It Does and How to Choose",
    excerpt:
      "Jewellery stock software tracks each piece by serial number, stone and certificate, and keeps memo, consignment and owned stock on separate books.",
    category: "stock-management",
    primaryKeyword: "jewellery stock management software",
    secondaryKeywords: ["jewelry inventory management software", "jewellery inventory software", "jewelry store management software"],
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    readingMinutes: 9,
    image: "/images/jewellery-stock-management-software.svg",
    imageAlt:
      "Simple illustration of a jewellery display case holding rings and a necklace, with a checklist and a barcode tag",
    intro:
      "Jewellery stock management software is the system a jewellery store uses to track every piece it holds, from delivery to sale. Each piece gets its own record with its metal, stone, certificate, vendor, cost and location, and the system also handles repairs, custom work, appraisals, memo stock and consignment. It answers the question a spreadsheet cannot: what exactly is in the cases, what is it worth, and what has sat too long.",
    takeaways: [
      "Jewellery stock is tracked piece by piece, not by quantity, because two rings with the same style number can hold different stones, certificates, costs and prices.",
      "Memo and consignment stock must sit on separate books from owned stock, or the value of what the store actually owns gets mixed up with goods it only holds.",
      "Repairs, custom work, appraisals, layaway and trade-ins belong in the same system as the stock record, tied to the piece and the customer.",
      "Cloud systems suit owners who check stock away from the shop, while on-premise systems such as The Edge suit stores that want the data on their own server. Most vendors quote prices rather than list them, so compare the full cost, not the starting price.",
    ],
    sections: [
      {
        heading: "What makes jewellery stock different",
        paragraphs: [
          "A jewellery store holds a small number of items worth a large amount of money. A single display case can hold more value than a whole aisle of a grocery store, and each piece is different. Two rings can share a style number and still differ in stone, carat weight, certificate and cost. A stock system that only counts quantities per product line cannot tell them apart, and that gap is where mistakes and losses start.",
          "The answer is serialized tracking. Every piece gets its own record, with its serial number, metal type and weight, stone details covering carat, cut, colour and clarity, the certificate number, the vendor who supplied it, its cost and its price, and where it sits in the store. When the piece sells, that record closes with the sale. When it moves to another case or another branch, the record follows it. Nothing is left to a paper tag or a memory.",
          "Jewellery stock also moves in ways other retail stock does not. A piece can go out on memo to a customer or a sales agent, sit on consignment from a maker, go to the bench for a repair or a resize, or come back as a trade-in against a new purchase. Each of those states changes who owns the piece and what it is worth to the store, so the system has to track the state as well as the piece. A count that ignores those states will overstate what the store owns and understate what it owes.",
        ],
      },
      {
        heading: "The features that matter most",
        paragraphs: [
          "The first feature to check is the depth of the piece record. It should hold the stone details, the certificate, the vendor, the cost and the location, and it should keep the sales history with the piece once it sells. Custom fields matter here, because a store that sells watches or loose stones needs different fields from a store that sells only finished rings. Ask for a demonstration with two pieces that share a style number and different stones, and watch whether the system keeps them apart.",
          "The second feature is the link between stock and service work. Repairs, custom commissions, appraisals and sizing all pass through a jewellery store every week, and each job belongs to a piece and a customer. A system that handles them in the same place can take in a repair at the counter, track it to the bench, tell the customer it is ready, and link the charge to the right record. When repairs live in a separate book or a spreadsheet, jobs go missing and customers wait without an answer.",
          "The third feature is counting. A jewellery stocktake is slow work when every piece has to be checked by hand, so barcode and RFID scanning matter more here than in most shops. RFID tags let staff count a whole case without handling each piece, and the count can run while the shop trades. The system should also report on age and margin, so the owner can see which pieces have sat too long, which vendors sell, and where the money is tied up. That reporting is what turns a stock list into buying decisions.",
        ],
        subsections: [
          {
            heading: "Memo, consignment and owned stock stay separate",
            paragraphs: [
              "Memo and consignment deserve their own note, because they are the easiest place for a stock value to go wrong. Memo stock is goods a supplier or a customer holds on approval, and consignment stock is goods a maker leaves in the store to sell on their behalf. The store does not own either one, so neither belongs in the owned stock value, and the costs must never mix.",
              "A jewellery system should keep the three books apart by design, with separate reports for each, and it should show which pieces are out on memo and when they are due back. If a system lumps them together, the owner will think the store holds more value than it does, and a stocktake will count goods that are not the store's to sell.",
            ],
          },
        ],
      },
      {
        heading: "The main systems jewellers use",
        paragraphs: [
          "The Edge, from Abbott Jewelry Systems, is the system most independent jewellers already know. The company says more than 4,000 active stores use it across more than 16,000 workstations, and it has served the trade for more than 24 years. It covers point of sale, inventory, repairs and custom work, appraisals, layaway and trade-ins in one platform, with RFID support for counting and detailed reporting on sales and inventory age. It runs on Windows machines with the data on a server in the store, and pricing comes through a quote rather than a published price. A cloud version is now in beta, according to a September 2026 comparison by Jewel360, but the established product is the on-premise one.",
          "Jewel360 is the cloud option built for jewellery from the start. Each serialized piece carries its stone, certificate, vendor, cost, location and sales history from receiving to the display case, and owned, memo and consignment stock stay on separate books. It also handles repairs, custom work and appraisals, connects to an online store, and integrates with suppliers and services such as Stuller, GIA, Geller's Blue Book and Jewelers Mutual. All plans include unlimited users and products. Pricing is quoted through its build and price tool rather than listed.",
          "Lightspeed is the general retail platform on the list, and it suits a jeweller who wants one system for the shop, the website and several locations. Its jewelry pages describe real time tracking of high value pieces across locations, serialized stock with barcodes and RFID, repair and custom work orders, deposits and layaway, and customer profiles with loyalty. Because it was not built for jewellery, the stone level detail and the memo handling need testing in a trial before you commit. Its published plans, as listed in Jewel360's September 2026 comparison, run from $89 a month for Basic to $289 for Plus when billed annually with Lightspeed Payments, with extra locations, registers and hardware adding to the total.",
          "CaratIQ, Crystal and JewelMate fill out the rest of the field. CaratIQ publishes its tiers, from $300 a month for three users and up to 20,000 items to $800 for seven users and up to 100,000 items. Crystal is cloud based with a mobile app and links to Shopify, BigCommerce, WooCommerce and QuickBooks Online, and quotes on request. JewelMate has served the trade since 1989 and covers finished pieces, raw materials and loose stones, with a one-time starting price of $3,500 listed on Capterra.",
        ],
      },
      {
        heading: "Costs, trials and switching",
        paragraphs: [
          "Most jewellery systems are quoted rather than priced on the page. The Edge and Jewel360 both work that way, and the final figure depends on the number of stores, workstations, users and modules. The published prices that do exist give a rough shape: Lightspeed from $89 a month, CaratIQ from $300 a month, JewelMate from a $3,500 one-time start. Those figures come from a September 2026 comparison, so check the vendor's own page before you budget, because prices move and the starting tier rarely covers everything a jeweller needs.",
          "The subscription or licence is only part of the cost. There is the hardware, scanners, tag printers and, for an on-premise system, a server. There is the time to load the stock list, which means recording every piece with its stone and certificate details, not just importing product names. There is training, and there is data migration from the old system, which is where most projects run late. Ask each vendor for the full price of the setup you will actually use, including support and payment processing, before you sign anything.",
          "A trial is worth more than a demonstration, but only if you run it with your own stock. Load a real slice of the range, including two pieces that share a style number, a memo piece and a repair job. Receive a delivery, sell a piece online and in the shop, count one case by hand, and run the age report. If the numbers do not match what you counted, find out why before you commit. Switching later is possible but never free: moving piece records, open repairs and stock values from one system to another takes a full stocktake and a careful import, and the history rarely comes across cleanly.",
        ],
      },
      {
        heading: "Questions to ask before you buy",
        paragraphs: [
          "Start with your own store, not the seller's feature list: how many pieces you hold, how many move on a busy week, how many locations are involved, and how much of the range is memo or consignment. Then ask whether every piece gets its own serialized record with stone, certificate, vendor, cost and location, and whether memo and consignment stock stay on separate books with their own reports. Ask how repairs, custom work and appraisals are tracked, and whether a customer can be told a job is ready without a phone call to the bench.",
          "Ask how the system counts stock, whether it supports RFID as well as barcodes, and how long a full count of your cases takes in practice. Ask whether the online store draws from the same stock record as the shop floor, so a piece sold online disappears from the counter at once. Ask how your data comes out if you leave, what happens at the till if the internet drops, and who owns the server and the backups if the system runs on your own machines. For a closer look at the barcode side of the same job, our guide to barcode stock management software covers scanners, labels and the counting routine in more detail.",
        ],
        subsections: [
          {
            heading: "A short checklist before you buy",
            paragraphs: [
              "Confirm serialized records with stone, certificate, vendor, cost and location. Confirm memo and consignment stay separate from owned stock. Confirm repairs, custom work, appraisals, layaway and trade-ins are tracked in the same system. Confirm RFID or barcode counting and an age and margin report. Confirm the online store shares one stock record with the shop. Confirm the full cost, including hardware, migration, training and support, and confirm how your data leaves the system if you move on.",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "What is jewellery stock management software?",
        a: "It is software that tracks every piece a jewellery store holds, from delivery to sale. Each piece gets its own serialized record with its metal, stone, certificate, vendor, cost and location, and the system also handles repairs, custom work, appraisals, memo and consignment stock, and the reports that show what is selling and what has sat too long.",
      },
      {
        q: "Why can't a general retail system handle jewellery stock?",
        a: "A general system counts quantities per product, so twelve rings with one style number look like twelve identical items. In a jewellery store those twelve rings can hold different stones, certificates and costs. A jewellery system tracks each piece on its own record, and it also handles memo, consignment, repairs and appraisals, which general retail software does not cover.",
      },
      {
        q: "What is serialized inventory tracking?",
        a: "It means every individual piece gets its own record instead of tracking quantities per style number. The record carries the serial number, certificate number, carat weight, colour, clarity, metal type and weight, cost, retail price, location and vendor, so staff can find the exact piece a customer asks about and the owner knows what each piece is worth.",
      },
      {
        q: "What is memo stock in a jewellery store?",
        a: "Memo stock is goods held on approval, either by a customer who is deciding or by a sales agent showing pieces elsewhere. The store does not own it, so it must be tracked apart from owned stock, with a due date for its return. A good system keeps memo, consignment and owned stock on separate books and reports each one on its own.",
      },
      {
        q: "How much does jewellery stock management software cost?",
        a: "Most vendors quote rather than list prices. Published starting points from a September 2026 comparison include Lightspeed from $89 a month and CaratIQ from $300 a month, while JewelMate lists a one-time starting price of $3,500 on Capterra. The full cost includes hardware, data migration, training and support, so ask for a quote on the setup you will actually use and confirm the current price with the vendor.",
      },
    ],
    sources: [
      { label: "Lightspeed: Jewelry Store POS System and Software", url: "https://www.lightspeedhq.com/pc/retail/jewelry-store-pos-system/" },
      { label: "The Edge: Total Jewelry Retail Management Solution", url: "https://www.theedgeforjewelers.com/" },
      { label: "Jewel360: Best Jewelry Inventory Management Software, 6 Top Providers", url: "https://jewel360.com/blog/6-top-jewelry-inventory-management-software-providers?hs_amp=true" },
      { label: "Lightspeed: 4 Ways to Manage Your Jewelry Shop's Inventory", url: "https://www.lightspeedhq.com/blog/jewelry-shop-inventory-management/" },
    ],
    status: "published",
  },
  {
    slug: "how-to-buy-beta-technologies-stock",
    title: "How to Buy Beta Technologies Stock: NYSE BETA, the IPO and What to Check First",
    excerpt:
      "Beta Technologies trades on the NYSE as BETA after its November 2025 IPO. Here is how to buy it through a brokerage, and what to check first.",
    category: "stocks",
    primaryKeyword: "how to buy beta technologies stock",
    secondaryKeywords: ["beta technologies stock", "BETA stock", "BETA stock price", "Beta Technologies IPO"],
    publishedAt: "2026-11-30",
    updatedAt: "2026-11-30",
    readingMinutes: 8,
    image: "/images/how-to-buy-beta-technologies-stock.svg",
    imageAlt:
      "Simple illustration of an electric aircraft flying above a rising chart line, with the letters BETA",
    intro:
      "Yes, you can buy Beta Technologies stock. It trades on the New York Stock Exchange under the ticker BETA, after an initial public offering in November 2025 that priced shares at $34.00. Any standard brokerage account can buy it, in the same way as any other listed US stock. The rest of this guide walks through the buying steps and the checks worth running first, because this is a young, loss making company whose shares have moved a long way since the listing.",
    takeaways: [
      "Beta Technologies is public. Its Class A shares trade on the NYSE under BETA, after an IPO on 4 November 2025 priced at $34.00 a share.",
      "You buy BETA through a brokerage account by searching for the ticker, choosing an order type and placing the order. Brokers that offer fractional shares let you invest a set dollar amount instead of buying whole shares.",
      "The business is still early stage. Third quarter 2026 revenue was $17.7 million against a net loss of $119.1 million, and no aircraft has been certified for commercial delivery yet.",
      "The shares are volatile and pay no dividend. They closed at $17.16 on 27 November 2026, about half the IPO price, so the certification timetable matters more than the size of the order backlog.",
    ],
    sections: [
      {
        heading: "Can you buy Beta Technologies stock?",
        paragraphs: [
          "You can. Beta Technologies completed its initial public offering in November 2025, selling 29,852,941 shares of Class A common stock at $34.00 a share and raising about $1.01 billion before underwriting discounts. The shares began trading on the New York Stock Exchange on 4 November 2025 under the symbol BETA, and the offering closed the next day. That listing is the whole answer to the question: BETA is an ordinary listed stock, and any brokerage that offers NYSE stocks can buy and sell it during market hours.",
          "The price has fallen a long way from the IPO. BETA closed at $17.16 on 27 November 2026, roughly half the $34.00 offer price, with a market value of about $3.85 billion. The 52 week range runs from $13.43 to $32.70, so the shares have swung widely in their first year as a public company. That fall does not make the stock cheap or expensive on its own. It only shows that early buyers who paid the IPO price are sitting on a loss, and that the market is still working out what the company is worth.",
          "One point of confusion is worth clearing up. Before the IPO, Beta Technologies was private, and many older articles and forum posts still describe it that way. Those are out of date. Secondary marketplaces that once listed pre-IPO shares no longer carry it, because there is no need for a private market once a company lists. If a website still offers you private Beta shares, or shows a price from before November 2025, treat it as stale.",
        ],
      },
      {
        heading: "What Beta Technologies does",
        paragraphs: [
          "Beta Technologies is an electric aerospace company based in South Burlington, Vermont, founded in 2017 by Kyle Clark, a pilot and engineer. Its main product is the ALIA family of electric aircraft: the ALIA CTOL, a conventional takeoff fixed wing aircraft also known as the CX300, and the ALIA VTOL, a vertical takeoff version known as the A250. The company also builds the parts around the aircraft, including electric motors, batteries and charging systems sold under the Charge Cube name, and it sells those components to other manufacturers as well.",
          "The customer list is the strongest part of the story. Beta names UPS, Amazon, United Therapeutics, Air New Zealand and Bristow among its aircraft customers, and the US Air Force and US Army among its defence work. Its commercial aircraft backlog stood at just over $4.0 billion at the end of September 2026, covering 1,040 aircraft in firm and option orders backed by financial commitments, and its components business carried a further $1 billion of backlog. The fleet had flown more than 250,000 nautical miles by the third quarter of 2026.",
          "Certification is the step that still stands between Beta and regular commercial deliveries. In the third quarter of 2026 the company achieved the first FAA market survey authorisation for an electric vertical takeoff aircraft, which lets it fly prospective customers for demonstration. That is a real milestone, but it is not type certification, and no aircraft has been certified for commercial delivery yet. The company's plan is to certify the conventional takeoff aircraft first, then the vertical takeoff version, with cargo, medical and defence work ahead of passenger flights.",
        ],
      },
      {
        heading: "How to buy BETA stock, step by step",
        paragraphs: [
          "Start with a brokerage account. If you already have one, you can skip this step. If not, open an account with a broker that offers NYSE stocks, fund it by bank transfer, and wait for the money to clear. Most large US brokers, including Fidelity, Schwab and Robinhood, list BETA, and there is no special account type needed. A taxable brokerage account works, and so does an IRA, though the tax treatment differs, so pick the account that fits your own plans.",
          "Search for the ticker BETA in the broker's app or website and check the company name reads BETA Technologies, Inc. on the NYSE. That check matters because similar tickers exist, and a wrong symbol is an easy mistake. Look at the current quote before you place anything. BETA moves fast, with a beta of about 2.17, which means it has tended to swing roughly twice as much as the wider market, so a price you saw an hour ago may already be out of date.",
          "Choose how much to buy and what kind of order to place. A market order buys at the best available price right away, while a limit order only buys if the price reaches the level you set. For a volatile stock like BETA, a limit order gives you more control over the price you pay. Decide the amount in dollars or in whole shares. If your broker offers fractional shares, you can invest a set dollar amount, which helps if you want a small position without buying a full share.",
          "Place the order during market hours, then check the confirmation. The shares should appear in your account once the trade settles, normally the next business day. After that, the work is watching the company rather than the ticker: read the quarterly results, follow the certification news, and check the filings on SEC EDGAR when something material changes. Nothing in this guide is financial advice, and a licensed adviser can help you judge whether a pre-profit aerospace stock fits your position.",
        ],
      },
      {
        heading: "What the latest results show",
        paragraphs: [
          "Beta reported its third quarter 2026 results on 3 November 2026, and they show a business growing fast from a small base while still losing a lot of money. Revenue was $17.7 million, up 98 percent on the same quarter a year earlier and the highest quarterly revenue in the company's history. The net loss was $119.1 million, and adjusted EBITDA, which strips out some non cash items, was a loss of $97.4 million. The company raised its full year 2026 revenue guidance to between $52 million and $57 million.",
          "The balance between growth and losses is the point to hold in mind. Revenue of $17.7 million in a quarter is real progress for a company that reported $8.9 million a year earlier, and the growth came from component deliveries and charging infrastructure work, not only from aircraft deposits. But a quarterly loss of $119.1 million against that revenue shows how far the company still is from covering its costs. The backlog of just over $4.0 billion is encouraging, yet it is a mix of firm and option orders, and options can be cancelled or delayed, so it is not the same as revenue in the bank.",
          "Two ownership facts are worth knowing. GE Aerospace invested $300 million in the company in September 2025 and bought further shares in the IPO, and it was named as a cornerstone investor in the prospectus alongside funds managed by BlackRock and AllianceBernstein. Amazon's Climate Pledge Fund holds about 11.75 million shares, roughly a 5.3 percent stake, according to a recent SEC filing. Big backers add credibility, but they do not remove the risks, and their presence is already reflected in the share price.",
        ],
      },
      {
        heading: "Risks and checks before you buy",
        paragraphs: [
          "The main risk is that certification takes longer than planned, or that the aircraft business grows more slowly than the backlog suggests. Beta has not yet delivered a certified aircraft, and the path through FAA certification has no fixed date. Delays would push revenue further out while the company keeps spending heavily on research and development, which ran at $90.5 million in the third quarter of 2026 alone. Any investor should be ready for the shares to stay volatile while that question is open.",
          "Founder control is a second point to understand. Kyle Clark holds all of the Class B common stock, which carries 40 votes per share against one vote per Class A share, giving him about 62.6 percent of the voting power after the IPO. That means ordinary shareholders have little say in board elections or a change of control. Some investors are comfortable with that in a founder led company, and some are not, but it is a fact to know before you buy rather than after.",
          "Finally, there is no dividend to fall back on. The prospectus states that the company does not currently expect to pay cash dividends for the foreseeable future, and will use its earnings, when it has any, to fund operations and growth. Returns from BETA, if they come, will have to come from the share price. That makes it a growth bet, not an income holding, and the position size should reflect that.",
        ],
        subsections: [
          {
            heading: "A short checklist before you buy",
            paragraphs: [
              "Confirm the ticker is BETA on the NYSE and the company name is BETA Technologies, Inc. Read the latest quarterly earnings release and the risk factors in the IPO prospectus on SEC EDGAR. Check the current price and the certification news, and decide the position size on the basis that the money could fall sharply or be tied up for years. Keep a note of why you bought it, so you can judge later whether the reasons still hold.",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is Beta Technologies publicly traded?",
        a: "Yes. Beta Technologies listed on the New York Stock Exchange on 4 November 2025 under the ticker BETA, priced at $34.00 a share in an IPO that raised about $1.01 billion. Before that date the company was private.",
      },
      {
        q: "What is the BETA stock price?",
        a: "BETA closed at $17.16 on 27 November 2026, down from the $34.00 IPO price. The 52 week range is $13.43 to $32.70. Prices change every trading day, so check a live quote before you buy.",
      },
      {
        q: "Can I buy BETA stock on Fidelity, Schwab or Robinhood?",
        a: "Yes. BETA is an ordinary NYSE listed stock, so any US brokerage that offers NYSE stocks can buy it, including Fidelity, Schwab and Robinhood. Search for the ticker BETA and check the company name reads BETA Technologies, Inc.",
      },
      {
        q: "Does BETA pay a dividend?",
        a: "No. The company says in its IPO prospectus that it does not currently expect to pay cash dividends for the foreseeable future, and will use future earnings to fund operations and growth instead.",
      },
      {
        q: "When will Beta's ALIA aircraft be certified?",
        a: "There is no confirmed certification date in the company's recent filings. The latest milestone is the first FAA market survey authorisation for an electric vertical takeoff aircraft, achieved in the third quarter of 2026. No aircraft has been certified for commercial delivery yet, and the company plans to certify the conventional takeoff version first.",
      },
    ],
    sources: [
      { label: "SEC EDGAR: BETA Technologies IPO prospectus (424B4), 3 November 2025", url: "https://www.sec.gov/Archives/edgar/data/1784570/000119312525265029/d89594d424b4.htm" },
      { label: "SEC EDGAR: BETA Technologies third quarter 2026 earnings release, 3 November 2026", url: "https://www.sec.gov/Archives/edgar/data/1784570/000162828026069120/q32026earningsrelease.htm" },
      { label: "BETA Technologies: company site", url: "https://beta.team/" },
      { label: "Finnhub: BETA Technologies market data, 27 November 2026 close", url: "https://finnhub.io/?q=%22BETA%22" },
      { label: "The Motley Fool: How to Buy Beta Technologies Stock (BETA) in 2026", url: "https://www.fool.com/investing/how-to-invest/stocks/how-to-invest-in-beta-technologies-stock/" },
    ],
    status: "published",
  },
  {
    slug: "spare-parts-stock-management",
    title: "Spare Parts Stock Management: Reorder Points, Critical Spares and a System That Works",
    excerpt:
      "Spare parts stock management keeps the right parts on hand without tying up cash in shelves of parts nobody uses. Here is a practical system for it.",
    category: "stock-management",
    primaryKeyword: "spare parts stock management",
    secondaryKeywords: ["spare parts inventory management", "spare parts reorder point", "critical spare parts", "spare parts inventory"],
    publishedAt: "2026-12-01",
    updatedAt: "2026-12-01",
    readingMinutes: 8,
    image: "/images/spare-parts-stock-management.svg",
    imageAlt:
      "Storeroom shelves with labelled bins of spare parts, a gear, and a clipboard with a reorder checklist",
    intro:
      "Spare parts stock management is the work of keeping replacement parts on hand so a broken machine can be fixed fast, without filling shelves with parts that may never be used. It differs from ordinary inventory because demand is driven by breakdowns, which arrive without warning, and because a single missing part can stop a whole line. This guide explains how to sort parts by criticality, set reorder points from real usage and lead times, and run a storeroom whose counts you can trust.",
    takeaways: [
      "Spare parts demand is driven by breakdowns, so it is erratic. Planning has to rest on part criticality, usage history and lead time, not on sales forecasts.",
      "Sort parts with ABC analysis. A small share of parts, roughly 10 to 20 percent of items, usually holds 70 to 80 percent of the value, and those deserve the closest attention.",
      "A reorder point is average daily usage multiplied by lead time in days, plus safety stock. Order when the shelf count reaches that number, not when the bin is empty.",
      "Critical spares for equipment that would stop production need stocking even if rarely used, while cheap consumables can run on a simple two-bin system.",
    ],
    sections: [
      {
        heading: "What spare parts stock management covers",
        paragraphs: [
          "Spare parts inventory is the stock of replacement components kept to maintain, repair or restore equipment. It usually sits inside maintenance, repair and operations inventory. Typical items are bearings, gears and motors, drives, sensors and switches, lubricants and filters, and specialised tools such as pullers, jigs and diagnostic equipment.",
          "It differs from ordinary inventory in one basic way. Finished goods are stocked against orders and production schedules, while spare parts are stocked in anticipation of failures and maintenance needs. Demand is therefore erratic: a part can sit for months and then be needed urgently. A storeroom can hold thousands of stock keeping units, from cheap fasteners to specialist components with long lead times.",
          "Some parts also need special storage. Electronics may need humidity control, and elastomers can deteriorate on the shelf, so a part that looks fine when picked can fail when fitted. A missing part can turn a two hour repair into a two day shutdown.",
        ],
      },
      {
        heading: "The cost of getting the balance wrong",
        paragraphs: [
          "Keep too little and the cost runs well past the price of the part. A line stopped while it waits for a forty dollar seal can lose thousands of dollars an hour in output. Rush orders commonly cost three to five times the standard price, and a crew standing by is paid time with no productive output. Siemens puts the cost of unplanned downtime at the largest companies at an estimated 1.4 trillion dollars a year, roughly 11 percent of revenue.",
          "Keep too much and the cost is quieter but just as real. Capital tied up in inventory typically costs 20 to 30 percent of its value each year once financing, storage, insurance and obsolescence are counted. Parts held for ageing equipment that gets replaced become a complete write off.",
          "The aim is not to have every part available at all times. That would take unlimited capital and storage. It is to match stock levels to failure risk, criticality and lead times, so the right parts are there when needed and the rest stay lean.",
        ],
      },
      {
        heading: "Sort parts by criticality before setting any numbers",
        paragraphs: [
          "ABC analysis is the usual starting point. It segments inventory by usage value so effort goes where it matters most. A items are roughly 10 to 20 percent of stock keeping units but hold 70 to 80 percent of total value, so they get tight reorder points and cycle counts every month or quarter. B items get standard practice. C items, the remaining 50 to 60 percent of units and only 5 to 10 percent of value, are usually cheap consumables, and a simple two-bin system is enough for them.",
          "Criticality is about the impact of a failure, not the price of the part. A cheap seal that stops a line outranks an expensive component with a short lead time and a ready substitute. Critical spares for single point of failure equipment should be stocked regardless of how rarely they are used: the carrying cost of one spare motor on a shelf is small beside a three week wait for an emergency replacement.",
          "None of this works without clean part records. Inconsistent naming is often why a business ends up with three records for the same bearing, each ordered from a different supplier at a different price. Standardised names, one record per part, and a bill of materials linking each asset to its components are the groundwork. Our guide to barcode stock management software covers how scanning and labelling keep those records honest at the point of use.",
        ],
        subsections: [
          {
            heading: "A quick way to start ABC sorting",
            paragraphs: [
              "Pull twelve months of usage value for each part and rank the list from highest to lowest. The top group, down to about 70 to 80 percent of total value, becomes class A. The next group, down to about 90 to 95 percent, becomes class B, and the rest is class C. Then add a criticality flag: any part whose absence would stop production moves up a class, whatever its usage value says. Review the ranking every quarter.",
            ],
          },
        ],
      },
      {
        heading: "Setting reorder points and safety stock",
        paragraphs: [
          "A reorder point is one number per part. When the count on the shelf drops to it, you order. The formula is average daily usage multiplied by lead time in days, plus safety stock. Take a bearing used 1.5 times a day on average, with a 10 day lead time and a safety stock of 5 units. The reorder point is 1.5 times 10, plus 5, which is 20 units. Base the number on real usage over the last six to twelve months, and review it every quarter.",
          "Safety stock is the buffer against two kinds of uncertainty: using parts faster than average, and a supplier delivering late. A simple way to set it is maximum demand during the lead time minus average demand during the lead time. A statistical version uses a service level factor, the standard deviation of demand and the square root of lead time. The common factors are 1.28 for 90 percent, 1.65 for 95 percent and 2.05 for 98 percent.",
          "Use the real lead time, meaning the days from order to the part on your shelf, not the number the supplier quotes. Long or variable lead times point to more safety stock, so track supplier delivery times and how often deliveries run late. If a supplier is often late, use the late number in the formula.",
        ],
        subsections: [
          {
            heading: "A short checklist before you set a reorder point",
            paragraphs: [
              "Know how many of the part you use each month, over the last six to twelve months. Know the real lead time in days. Know the criticality class, A, B or C. Write the reorder point on the bin label, so anyone pulling the last parts knows to raise it. Count the shelf on a schedule.",
            ],
          },
        ],
      },
      {
        heading: "Running the storeroom so the count stays true",
        paragraphs: [
          "The best inventory data is worthless if technicians cannot find parts quickly, or if the count on the system and the count on the shelf drift apart. Unrestricted storeroom access leads to phantom inventory, parts that should be in stock according to the records but are not actually on the shelf. Limit access to authorised people, log transactions with barcode or RFID scanning, and run small cycle counts on a schedule.",
          "Physical organisation matters as much as the software. Every storage location should have a unique location code, and every bin should carry a barcode or QR code. For low value consumables, a two-bin system removes the admin burden: when the first bin is empty, move to the second bin and place a reorder. For scheduled preventive maintenance, pre-assembling kits of the parts each job needs stops shortages being discovered halfway through a job.",
          "The strongest habit is connecting parts consumption directly to work orders. When a technician closes a job and records the parts used, the inventory count should update at once, and the usage history should build from real jobs rather than guesses. Track fill rate, stockout frequency, inventory turnover and write offs for obsolete parts to judge whether the system is working.",
        ],
      },
      {
        heading: "When spreadsheets stop being enough",
        paragraphs: [
          "Many small operations start with spreadsheets and periodic manual counts, and for a small crew that can be enough. The signs that it is time to move on are clear: the number of stock keeping units is unwieldy, stockouts or tracking errors keep happening, staff struggle to locate parts, or obsolete parts keep accumulating.",
          "A dedicated system adds real time visibility across locations, automated replenishment based on reorder points, cycle counting, and lot and serial tracking. Some link inventory to predictive maintenance, flagging a component that is likely to fail so the team can confirm the replacement is in stock before scheduling the repair.",
          "Start from the problems you actually have rather than the longest feature list. Ask each seller how reorder points, bills of materials and work order integration work in their product, and how cycle counting is handled. Our guides to accounting and stock management software and to pharmacy and grocery stock management software show what to look for in each setting.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is spare parts stock management?",
        a: "It is the tracking, storing and replenishing of replacement components kept to maintain, repair or restore equipment. It covers deciding which parts to hold, how many of each, where they are stored and when to reorder, so a breakdown can be fixed fast without tying up cash in unused parts.",
      },
      {
        q: "How do you calculate a reorder point for a spare part?",
        a: "Multiply average daily usage by the lead time in days, then add safety stock. A bearing used 1.5 times a day with a 10 day lead time and a safety stock of 5 units has a reorder point of 20 units. Order when the shelf count reaches that number, and base usage and lead time on real records from the last six to twelve months.",
      },
      {
        q: "What is ABC analysis for spare parts?",
        a: "It segments parts by usage value so effort goes where it matters most. A items are roughly 10 to 20 percent of parts but hold 70 to 80 percent of value, and they get the closest management. B items get standard practice, and C items, the cheap consumables that make up most of the list, run on simple rules such as a two-bin system.",
      },
      {
        q: "How often should spare parts stock be counted?",
        a: "Regularly, often monthly or quarterly, and more frequently for critical or fast-moving parts. Small cycle counts on a schedule work better than one large annual stocktake, because they keep records aligned with the shelf and catch errors while they are still small.",
      },
      {
        q: "When should a business move from spreadsheets to inventory software?",
        a: "When the number of parts becomes unwieldy, stockouts or tracking errors keep happening, staff struggle to locate parts, or obsolete parts keep building up. Software earns its keep with real-time visibility, automated replenishment from reorder points, and usage recorded against work orders.",
      },
    ],
    sources: [
      { label: "NetSuite: What Is Spare Parts Inventory Management?", url: "https://www.netsuite.com/portal/resource/articles/inventory-management/spare-parts-inventory.shtml" },
      { label: "FacilityLane: Spare Parts Inventory Management, Reducing Stockouts Without Overstocking", url: "https://www.facilitylane.com/resources/blog/spare-parts-inventory-management/" },
      { label: "Oxmaint: Spare Parts Inventory Management for Manufacturing (Guide)", url: "https://oxmaint.com//industries/manufacturing-plant/spare-parts-inventory-management-manufacturing-guide" },
      { label: "vMaint: Spare parts reorder point and min/max", url: "https://vmaint.com/blog/spare-parts-reorder-point" },
    ],
    status: "published",
  },
  {
    slug: "how-to-buy-hgraf-stock",
    title: "How to Buy HGRAF Stock: HydroGraph Clean Power on the OTCQB and What to Check First",
    excerpt:
      "HGRAF is HydroGraph Clean Power on the OTCQB Venture Market. Here is how to buy it through a brokerage, and what to check first.",
    category: "stocks",
    primaryKeyword: "how to buy hgraf stock",
    secondaryKeywords: ["hgraf stock", "HGRAF stock price", "HydroGraph Clean Power stock", "buy HGRAF stock"],
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-02",
    readingMinutes: 8,
    image: "/images/how-to-buy-hgraf-stock.svg",
    imageAlt:
      "Simple illustration of a hexagonal graphene structure above a rising chart line, with the letters HGRAF",
    intro:
      "Yes, you can buy HGRAF stock. It is the US over-the-counter listing of HydroGraph Clean Power Inc., a Canadian company that makes graphene, and it trades on the OTCQB Venture Market under the ticker HGRAF. You buy it through a brokerage that offers OTC trading, which rules out some popular apps, and this guide covers the buying steps, the fees and the checks worth running first.",
    takeaways: [
      "HGRAF is HydroGraph Clean Power on the OTCQB Venture Market. Its home listing is HG on the Canadian Securities Exchange, and it is not listed on the NYSE or Nasdaq.",
      "You need a broker that offers OTC trading, such as Fidelity, Schwab, E*TRADE or Interactive Brokers. Robinhood does not support OTC stocks, so HGRAF cannot be bought there.",
      "The company makes ultra-pure graphene with a patented explosion synthesis process, and it is scaling up production with new Hyperion reactors and a planned Texas facility.",
      "The shares are volatile and the company is still loss making, with no dividend. HGRAF closed at $2.88 on 30 November 2026, and fees and wide spreads can add to the cost of an OTC trade.",
    ],
    sections: [
      {
        heading: "Can you buy HGRAF stock?",
        paragraphs: [
          "You can. HGRAF is the ticker for HydroGraph Clean Power Inc. on the OTCQB Venture Market, the middle tier of the US over-the-counter market. Its home listing is on the Canadian Securities Exchange under the ticker HG, and it also trades in Frankfurt under M98. It is not listed on the NYSE or Nasdaq, so it trades through a network of broker-dealers rather than on a central exchange.",
          "The price has moved a long way in 2026. HGRAF closed at $2.88 on 30 November 2026, after closing at $3.00 on 27 November, and market data shows the shares traded as high as $11.34 in March 2026. That range is normal for a small OTC stock, and it is a warning as much as a fact: a price you saw yesterday may already be out of date, so check a live quote before you place an order.",
          "One point of confusion is worth clearing up. Search results often show the Canadian ticker HG and the US ticker HGRAF side by side, with prices in different currencies. HG trades in Canadian dollars on the CSE, while HGRAF trades in US dollars over the counter. They represent the same company, but they are separate listings, so make sure you are looking at the one your broker can trade.",
        ],
      },
      {
        heading: "What HydroGraph Clean Power does",
        paragraphs: [
          "HydroGraph makes graphene, a single layer of carbon atoms arranged in a hexagonal lattice, prized for its strength, conductivity and light weight. Its patented explosion synthesis process produces what the company calls pristine graphene, and its Hyperion reactors are the production units. The company says the process uses little energy and produces no waste, and it sells its Fractal Graphene under the FGA-1 name.",
          "The customer story is industrial. Graphene goes into coatings, composites and resins, concrete and cement, elastomers, lubricants, energy storage, printed electronics and thermoplastics. HydroGraph lists aerospace, defence, biosensors and data centres among its target industries, and it has signed technical work with large manufacturers, including a February 2025 collaboration with a major synthetic fibre maker and a March 2026 letter of intent with Sparc Technologies on protective coatings.",
          "HydroGraph is certified as a Verified Graphene Producer by the Advanced Carbons Council, which inspects production facilities and checks production methods and quality control. The company says it is the only certified graphene producer in the Americas. Its head office is in Austin, Texas, and it is planning a new production facility in Texas, which would put manufacturing closer to its US customers.",
        ],
      },
      {
        heading: "How to buy HGRAF stock, step by step",
        paragraphs: [
          "Start with a brokerage account that offers OTC trading. Fidelity, Schwab, E*TRADE and Interactive Brokers all offer OTCQB stocks. Check the broker's fee schedule before you open the account, because OTC trades are not always free even where listed stocks are. Fidelity charges $0 commission on most OTC trades online, while Schwab and E*TRADE charge $6.95 per online OTC trade under their current pricing guides, with E*TRADE cutting that to $4.95 for accounts placing 30 or more trades a quarter. Interactive Brokers charges per share. Fees change, so confirm the current figure on the broker's own pricing page.",
          "Fund the account by bank transfer and wait for the money to clear. Then search for the ticker HGRAF and check that the company name reads HydroGraph Clean Power Inc. and the market reads OTCQB. That check matters because the Canadian listing uses the ticker HG, and a search for the company name can show both listings at once.",
          "Choose the size of the order and the order type. A market order buys at the best available price right away, while a limit order only buys if the price reaches the level you set. For an OTC stock, a limit order is usually the safer choice: trading can be thin, and the gap between the buying and selling price can be wide, so a market order can fill at a worse price than the one on screen. Decide the amount in dollars or whole shares. Fractional shares are generally not available for OTC stocks, so you will be buying whole shares.",
          "Place the order during market hours, then check the confirmation. The shares should appear in your account once the trade settles, normally the next business day. After that, follow the company rather than the ticker: read its news releases, check the filings on SEDAR+ for the Canadian disclosure, and watch the production milestones. Nothing in this guide is financial advice, and a licensed adviser can help you judge whether a pre-profit OTC stock fits your position.",
        ],
      },
      {
        heading: "What the latest news shows",
        paragraphs: [
          "In August 2026 HydroGraph raised fresh capital through a bought deal offering that was upsized on strong demand, from C$50 million to C$61.2 million. The underwriter, Canaccord Genuity, agreed to buy 9,000,000 units at C$6.80 each, with each unit made up of one common share and half a warrant exercisable at C$8.16 for 60 months. The company said the money would go to business development, expanding its American facilities, working capital and general corporate purposes. The offering was expected to close on or about 25 August 2026.",
          "Production is scaling up. In January 2026 the company started building two more Hyperion reactors, each expected to produce about 10 tons a year of its FGA-1 graphene. In April 2025 it signed a strategic relationship with a North American industrial gas supplier and started planning a new production facility in Texas under a letter of intent. In March 2026 it signed a letter of intent with Sparc Technologies to test its Fractal Graphene in ecosparc additives for protective coatings.",
          "The financial picture is still early stage. The company reported an annual loss per share of $0.031 for the financial year ended 30 September 2025, and it pays no dividend, so any return has to come from the share price. Revenue grew sharply in the latest reported quarter, but from a small base, and the business is not yet profitable. The capital raise and the new reactors show the plan is to grow into the demand, not to harvest profits yet.",
        ],
      },
      {
        heading: "Risks and checks before you buy",
        paragraphs: [
          "The main risk is the OTC market itself. HGRAF trades through dealers rather than on an exchange, so liquidity can be thin and the spread between the bid and the ask can be wide. A small order can move the price, and selling in a hurry can mean accepting a lower price than the last trade suggests. Check the bid-ask spread and recent volume before you place an order, and use a limit order.",
          "Dilution is a second point. The August 2026 offering added 9,000,000 shares plus warrants, and a growing company that needs capital may raise again. Each new issue spreads future earnings across more shares. That is normal for a company at this stage, but it is worth knowing that your percentage of the company can shrink even if the business grows.",
          "Then there is the business risk. Graphene has been promised as a wonder material for years, and turning laboratory performance into steady commercial orders has been slow across the whole industry. HydroGraph has real production and real customers testing its material, but it is still loss making, and the timetable for large-scale orders is uncertain. That uncertainty is a large part of why the shares have swung so widely in 2026.",
          "Finally, there is no dividend to fall back on. The company pays none, and it is not likely to start while it is still investing in production capacity. Returns from HGRAF, if they come, will have to come from the share price. That makes it a growth bet, not an income holding, and the position size should reflect that. Our guide to buying Beta Technologies stock covers a similar question for a young listed company, and the checks there apply here too: read the filings, follow the milestones, and size the position for a stock that can fall sharply.",
        ],
        subsections: [
          {
            heading: "A short checklist before you buy",
            paragraphs: [
              "Confirm the ticker is HGRAF on the OTCQB and the company name is HydroGraph Clean Power Inc. Check that your broker offers OTC trading and what it charges per trade. Read the latest news releases and the offering documents on SEDAR+. Check the current price, the bid-ask spread and recent volume, and decide the position size on the basis that the money could fall sharply or be tied up for years. Keep a note of why you bought it, so you can judge later whether the reasons still hold.",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is HGRAF publicly traded?",
        a: "Yes. HGRAF trades on the OTCQB Venture Market in the United States. Its home listing is HG on the Canadian Securities Exchange, and it also trades in Frankfurt under M98. It is not listed on the NYSE or Nasdaq.",
      },
      {
        q: "What is the HGRAF stock price?",
        a: "HGRAF closed at $2.88 on 30 November 2026, after closing at $3.00 on 27 November. The shares traded as high as $11.34 in March 2026. Prices change every trading day, so check a live quote before you buy.",
      },
      {
        q: "Can I buy HGRAF stock on Robinhood?",
        a: "No. Robinhood does not support over-the-counter stocks, and HGRAF trades on the OTCQB. You need a broker that offers OTC trading, such as Fidelity, Schwab, E*TRADE or Interactive Brokers.",
      },
      {
        q: "Does HGRAF pay a dividend?",
        a: "No. HydroGraph Clean Power is still loss making and pays no dividend. Any return from HGRAF would have to come from the share price.",
      },
      {
        q: "What does HydroGraph Clean Power do?",
        a: "It makes ultra-pure graphene using a patented explosion synthesis process, produced in its Hyperion reactors. Its graphene is used in coatings, composites, concrete, elastomers, lubricants, energy storage and printed electronics, and the company is certified as a Verified Graphene Producer by the Advanced Carbons Council.",
      },
    ],
    sources: [
      { label: "HydroGraph Clean Power: company site", url: "https://hydrograph.com/" },
      { label: "GlobeNewswire: HydroGraph announces upsize of bought deal offering, 18 August 2026", url: "https://marketwirenews.com/stock/hgraf/news/hydrograph-announces-upsize-of-previously-announced--6028789375224344.html" },
      { label: "GlobeNewswire: HydroGraph strategic relationship and new Texas facility, 30 April 2025", url: "https://marketwirenews.com/stock/hgraf/news/hydrograph-announces-strategic-relationship-and-new--7203889955278841.html" },
      { label: "Finnhub: HGRAF market data, November 2026 closes", url: "https://finnhub.io/?q=%22HGRAF%22" },
      { label: "Robinhood: Why can't I buy or sell some stocks?", url: "https://robinhood.com/us/en/support/articles/why-no-buy-or-sell/" },
      { label: "FedLaws: Where can I trade OTC stocks, brokers, fees and tiers", url: "https://fedlaws.org/where-can-i-trade-otc-stocks-brokers-fees-and-tiers/" },
    ],
    status: "published",
  },
  {
    slug: "sage-stock-management",
    title: "Sage Stock Management: What Sage 50, Sage 200 and Sage Accounting Do With Stock",
    excerpt:
      "Sage stock management depends on which Sage product you run. Here is what Sage 50, Sage 200 and Sage Accounting each do with stock, and where each one stops.",
    category: "stock-management",
    primaryKeyword: "sage stock management",
    secondaryKeywords: ["sage stock control", "sage 50 stock management", "sage 200 inventory management", "sage accounting stock"],
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-03",
    readingMinutes: 8,
    image: "/images/sage-stock-management.svg",
    imageAlt:
      "Warehouse shelves with labelled stock bins, a clipboard showing stock levels and a reorder point",
    intro:
      "Sage stock management is not one feature in one product. Sage is a family of accounting and business systems, and the stock features change a lot between them. Sage Accounting keeps simple stock records, Sage 50 Accounts adds reorder levels and a simple bill of materials, and Sage 200 adds warehouses, bins, picking lists and batch and serial tracking. This guide explains what each product does with stock, how they differ, and when the answer is to look outside Sage altogether.",
    takeaways: [
      "Sage is a family of products, not one system. Stock control ranges from simple records in Sage Accounting to multi-warehouse control in Sage 200.",
      "Sage 50 Accounts tracks stock levels, reorder levels and a simple bill of materials in one location. It has no warehouses, bins or batch and serial numbers.",
      "Sage 200 adds warehouses and bins, picking lists, back-to-back ordering and three costing methods. Batch and serial tracking need the Professional edition.",
      "None of the three is a warehouse management system. If you need barcode scanning on the warehouse floor or advanced picking, you will need an add-on or a dedicated system.",
    ],
    sections: [
      {
        heading: "What people mean by Sage stock management",
        paragraphs: [
          "Sage is a name, not a product. The company sells several accounting and business systems, and each one handles stock differently. Sage Accounting is the lighter cloud product for small businesses. Sage 50 Accounts is the desktop accounting package with cloud-connected features, aimed at small businesses with an in-house bookkeeper. Sage 200 is the mid-market system for growing businesses that need more than bookkeeping, and it is sold mainly in the UK and Ireland. In the United States the mid-market option is Sage 100, and Sage X3 sits above that for larger enterprises.",
          "That matters because a search for sage stock management can mean almost any of these. The stock features sit inside an accounting product in Sage Accounting and Sage 50, and inside a wider business management system in Sage 200, where stock control is tied into sales orders and purchase orders. None of the three is a warehouse management system, and none of them is built for running a large warehouse floor on its own.",
          "Product names also differ by country. Sage 50 in the UK is Sage 50 Accounts, while the US product carries the name Sage 50 Accounting and has its own editions. Prices, plans and exact features vary by country too, so this guide sticks to the features Sage documents on its own help pages and product pages, and it says where a feature belongs to one edition rather than the whole range.",
        ],
      },
      {
        heading: "Sage 50 Accounts: stock control for a small business",
        paragraphs: [
          "Sage 50 Accounts tracks stock through the product record. Each product shows the quantity in stock, the free stock available to sell, the quantity allocated to sales orders and the quantity on order from suppliers. Stock moves in through purchase orders and manual adjustments, and out through sales invoices, sales orders and adjustments out. Adjustments use the first-in-first-out rule, so the oldest stock is treated as used first.",
          "Reorder levels are the main control. Set a reorder level on a product record and, when the quantity in stock falls below it, the product appears in the shortfall window, which lists everything that needs ordering. The Professional edition adds purchase order and sales order processing, so stock can be allocated to a customer order and reserved for it, and purchase orders can be raised from the shortfall list. A simple bill of materials is included, for products built from other stock items, and the product record carries a barcode field with barcode label printing.",
          "The limits are clear. Sage 50 keeps stock in one location only: the product record has a single free-text location field, so there are no warehouses or bins, and no batch or serial numbers. There are no picking lists, so warehouse staff work from the sales order itself, and there is no back-to-back ordering, because the sales and purchase ledgers do not link. For a small business holding stock in one place, that is usually enough. For a business with two sites or a warehouse that needs picking routes, it is not.",
        ],
      },
      {
        heading: "Sage 200: warehouses, bins and full order control",
        paragraphs: [
          "Sage 200 is where stock control becomes a proper part of the system. Stock is held in warehouses and bins: a warehouse is a whole location, such as a building, and a bin is an area inside it, such as a bay, shelf or aisle. A Home warehouse is created by default, so a business that does not need multiple locations can ignore the feature, but a business with several sites can track actual and free stock quantities at each location, set reorder levels per location, and print stocktake sheets by warehouse or by bin.",
          "Stock control in Sage 200 is fully integrated with invoicing, sales orders and purchase orders, so stock levels update at each stage of a sale or a purchase. Entering a sales order allocates free stock to it, which reserves the items so they cannot be promised to another order, and printing a picking list shows warehouse staff the location and bin of each item to collect. Despatching the order reduces the stock level. On the buying side, goods received updates the stock level at the warehouse on the order, and Sage 200 can raise a purchase order automatically from a sales order, which is back-to-back ordering.",
          "The Professional edition adds batch and serial numbers, so individual batches and serialised items can be traced to the customer they were sold to. Costing is a choice rather than a fixed rule: Sage 200 offers first-in-first-out, standard costing at a fixed cost price, and average costing, and all items in a product group must use the same costing method. Product groups also carry shared settings, so grouping products well at the start matters, because it is hard to change later. The trade-off is complexity and cost: Sage 200 is a bigger system to set up and run than Sage 50, and its pricing is quoted per business rather than published as a flat monthly figure.",
        ],
      },
      {
        heading: "Sage Accounting and the lighter end",
        paragraphs: [
          "Sage Accounting is the cloud product for the smallest businesses, and its stock features are the simplest of the three. Stock records are available on the Plus plan, where they hold cost and selling prices, quantities in stock and a reorder level and reorder quantity for each item. Levels update from sales and purchase invoices, and the product reports on sales, profit, movements and stock value.",
          "There is no stocktake screen in Sage Accounting, and counts are entered as stock adjustments. There is no bill of materials, no multiple locations and no batch or serial tracking. That is fine for a business that sells a short list of products and wants its stock value in the accounts without running a separate inventory system. It is not enough for a business that assembles products, stores stock in more than one place or needs to trace batches.",
          "The step up from Sage Accounting is usually Sage 50 rather than Sage 200. Sage 50 adds the reorder shortfall list, the simple bill of materials and, in the Professional edition, purchase and sales order processing. The step from Sage 50 to Sage 200 is the bigger one, and it is driven by location and traceability needs: more than one warehouse, picking lists, batch and serial numbers, and deeper reporting.",
        ],
      },
      {
        heading: "How the three products compare",
        paragraphs: [
          "The table below sums up the stock features of each product, based on Sage's own help pages and product documentation. Prices are left out on purpose: Sage prices by plan and by country, and they change with introductory offers, so the figure on a pricing page today may not be the figure next quarter. Check Sage's own pricing page for the plan you are considering.",
          "One pattern runs through the table. Each step up the range adds locations and traceability, and each step adds work. A business that buys Sage 200 for a stock list Sage 50 could have handled will spend more time setting up product groups, warehouses and costing methods than it saves. A business that stays on Sage 50 while its warehouse grows will spend the same time working around the missing features with spreadsheets.",
          "Add-ons fill some of the gaps. Sage lists third-party products in its marketplace that extend stock control, such as manufacturing modules that add batch and serial tracking to Sage 50, and order management tools that keep stock levels in step across online stores and Sage 50. Those can be cheaper than moving to Sage 200, but they add another supplier and another integration to look after. Our guides to barcode stock management software and to accounting and stock management software cover the wider choice, including dedicated inventory systems that sit beside an accounting package rather than inside it.",
        ],
        subsections: [
          {
            heading: "Sage stock control compared",
            paragraphs: [
              "Sage Accounting on the Plus plan keeps stock item records with cost and selling prices, and a reorder level and reorder quantity on each item. It has no stocktake screen, no bill of materials, no multiple locations and no batch or serial numbers. Sage 50 Accounts tracks stock levels with in stock, free stock, allocated and on order quantities, a reorder level with a shortfall list, and a simple bill of materials. It has one location per product, a barcode field with label printing, and a stocktake option. Sage 200 Standard adds warehouses and bins, minimum, maximum and reorder levels per location, stocktake sheets by warehouse or bin, picking lists and back-to-back ordering. Sage 200 Professional adds batch and serial numbers and more than one supplier per stock item.",
            ],
          },
        ],
      },
      {
        heading: "Setting stock up well in Sage",
        paragraphs: [
          "The features matter less than the setup. Sage 200's own help pages list the decisions to make before entering any stock: which costing method to use, how to group products, whether more than one location is needed, and whether purchase order processing will be used. Those choices are hard to change once stock is moving, so they deserve an afternoon of thought rather than a quick guess. The same applies on a smaller scale in Sage 50: decide the reorder levels from real usage and lead times, not from a round number, and review them every quarter.",
          "Clean product records are the foundation. One record per item, one name for it, and a bill of materials that links each finished product to its components. Our guide to spare parts stock management covers the same ground from the storeroom side: sort by criticality, set reorder points from usage and lead time, and count on a schedule so the system figure matches the shelf.",
          "Finally, decide who owns the numbers. Stock in Sage only stays true if receipts, despatches and adjustments are recorded when they happen, by the people doing the work. A weekly count of the fastest-moving items and a monthly count of the rest will catch drift early, and the shortfall list is only useful if someone checks it. Sage can keep the record, but it cannot count the shelf.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can Sage manage stock and inventory?",
        a: "Yes, but how much depends on the product. Sage Accounting keeps simple stock records with a reorder level. Sage 50 Accounts adds reorder levels with a shortfall list, a simple bill of materials and stocktake. Sage 200 adds warehouses and bins, picking lists, batch and serial numbers in the Professional edition, and three costing methods. None of the three is a warehouse management system.",
      },
      {
        q: "What is the difference between Sage 50 and Sage 200 for stock control?",
        a: "Sage 50 tracks stock in one location, with reorder levels, a simple bill of materials and, in the Professional edition, purchase and sales order processing. Sage 200 adds multiple warehouses and bins, picking lists, back-to-back ordering, minimum and maximum stock levels per location, and batch and serial tracking in the Professional edition. Sage 200 is the clear choice when stock sits in more than one place or needs tracing.",
      },
      {
        q: "Does Sage 50 have a reorder level?",
        a: "Yes. You can set a reorder level on a product record in Sage 50 Accounts, and when the quantity in stock falls below it the product appears in the shortfall window. The Professional edition adds a reorder quantity and can raise purchase orders from the shortfall list.",
      },
      {
        q: "Does Sage 200 track batch and serial numbers?",
        a: "Yes, in the Professional edition. Batch and serial tracking gives traceability, so you can see which batch was sold to which customer. The Standard edition does not include it.",
      },
      {
        q: "Is Sage a warehouse management system?",
        a: "No. Sage products keep stock records inside an accounting or business management system, but they are not built to run a warehouse floor. If you need barcode scanning at the shelf, advanced picking or a warehouse app, you will need an add-on or a dedicated warehouse management system alongside Sage.",
      },
    ],
    sources: [
      { label: "Sage 200 help: Managing stock", url: "https://desktophelp.sage.co.uk/sage200/sage200standard/Content/Concepts/Stock%20Managing.htm" },
      { label: "Sage 200 help: Stock locations, warehouses and bins", url: "https://desktophelp.sage.co.uk/sage200/professional/content/SC/WarehouseList.htm" },
      { label: "Sage knowledgebase: Managing stock in Sage 50 Accounts", url: "https://gb-kb.sage.com/portal/app/portlets/results/viewsolution.jsp?solutionid=200427112409986" },
      { label: "Sage Accounting developer docs: Inventory", url: "https://developer.sage.com/accounting/docs/v1.0.0/guides/learning/key-concepts/inventory?tab=llms-index" },
      { label: "OpsMavix: Sage Stock Control, what Sage 50 and Sage 200 can do", url: "https://opsmavix.com/blog/sage-stock-control/" },
      { label: "CPiO: Comparing Sage 50 and Sage 200", url: "https://www.cpio.co.uk/resources/comparing-sage-50-and-sage-200" },
    ],
    status: "published",
  },
  {
    slug: "how-to-buy-achr-stock",
    title: "How to Buy ACHR Stock: Archer Aviation on the NYSE and What to Check First",
    excerpt:
      "ACHR is Archer Aviation on the NYSE. Here is how to buy it through a brokerage, and what to check first about the air taxi maker.",
    category: "stocks",
    primaryKeyword: "achr stock buy",
    secondaryKeywords: ["achr stock", "Archer Aviation stock", "buy ACHR stock", "ACHR stock price"],
    publishedAt: "2026-12-04",
    updatedAt: "2026-12-04",
    readingMinutes: 8,
    image: "/images/how-to-buy-achr-stock.svg",
    imageAlt:
      "Simple illustration of an electric air taxi flying above a city skyline at dusk, with a rising chart line below",
    intro:
      "Yes, you can buy ACHR stock. It is the New York Stock Exchange listing of Archer Aviation Inc., a California company building Midnight, a piloted all-electric air taxi. You buy it through any brokerage that offers NYSE stocks, which covers most large US brokers, and this guide covers the buying steps, the fees and the checks worth running first.",
    takeaways: [
      "ACHR is Archer Aviation on the New York Stock Exchange. It is an ordinary listed stock, so most large US brokers offer it, and you can buy whole or fractional shares.",
      "Archer is building Midnight, a piloted all-electric air taxi. The aircraft is in the fourth and final phase of FAA type certification, and Archer received a Market Survey certificate in November 2026 that allows piloted operations in Los Angeles.",
      "The company is still pre-revenue in any real sense. Third quarter 2026 revenue was $5.1 million against a net loss of $274.6 million, and it ended the quarter with about $1.4 billion in liquidity.",
      "ACHR closed at $3.55 on 3 December 2026, down from $7.51 at the start of the year, and it pays no dividend. Any return has to come from the share price, so the position size should reflect that.",
    ],
    sections: [
      {
        heading: "Can you buy ACHR stock?",
        paragraphs: [
          "You can. ACHR is the ticker for Archer Aviation Inc. on the New York Stock Exchange, and it trades as ordinary common stock. That makes it easy to buy: any brokerage that offers NYSE stocks can trade it, which covers the large US brokers and most trading apps. There is no special market to reach, no over-the-counter tier, and no foreign listing to work around.",
          "The price has fallen a long way in 2026. ACHR closed at $3.55 on 3 December 2026, after starting the year at $7.51. The 52-week range runs from $2.67 to $9.29, and the market value of the company sits near $2.75 billion at that price. Those figures move every trading day, so check a live quote before you place an order, and treat any price in this guide as a dated snapshot rather than a current figure.",
          "One point of confusion is worth clearing up. Archer is sometimes mixed up with other companies that share part of its name, and the air taxi field has several listed rivals, including Joby Aviation. The ticker to check is ACHR, and the company name on the quote should read Archer Aviation Inc. If the quote shows a different company, you are looking at the wrong stock.",
        ],
      },
      {
        heading: "What Archer Aviation does",
        paragraphs: [
          "Archer is building an electric air taxi business. Its aircraft is Midnight, a piloted, all-electric vertical takeoff and landing aircraft designed for short trips across congested cities. Archer describes it as a way to turn a long drive across town into a short flight, with rapid back-to-back trips between landing sites in a city. The aircraft is still in testing and certification, and it has not yet carried paying passengers.",
          "Certification is the milestone that matters most. Midnight is in the fourth and final phase of the Federal Aviation Administration type certification process, having closed phase three in April 2026. On 9 November 2026 Archer said Midnight had received a Market Survey Special Airworthiness Certificate from the FAA, which allows piloted operations in Los Angeles as the company prepares for passenger flights under the Department of Transportation eVTOL Integration Pilot Program and the LA28 Olympic Games. The chief executive, Adam Goldstein, has said he expects passenger flights to begin in 2027, but that is an expectation, not a guarantee, and it depends on certification finishing on time.",
          "Archer is also building a defence business alongside the air taxi. It is working with Anduril on a hybrid autonomous aircraft platform called Halo/Thunder, and it delivered the first engines for Anduril's Omen platform in the third quarter of 2026. In August 2026 Archer agreed to buy Wisk, Insitu and SkyGrid from Boeing, a deal that would add autonomy and unmanned aircraft technology, and Archer said in November that the close was imminent. United Airlines holds a conditional order for up to 200 Midnight aircraft, with an option for 100 more. Conditional means the order depends on conditions being met, so it is not the same as a firm backlog.",
        ],
      },
      {
        heading: "How to buy ACHR stock, step by step",
        paragraphs: [
          "Start with a brokerage account. Because ACHR is listed on the NYSE, most large US brokers offer it, including Fidelity, Schwab, E*TRADE, Interactive Brokers and Robinhood. If you already have a brokerage account, you probably do not need a new one. If you are opening one, check the fee schedule and the account minimums first, and confirm the broker offers the account type you want, such as an individual taxable account or an IRA.",
          "Fund the account by bank transfer and wait for the money to clear. Then search for the ticker ACHR and check that the company name reads Archer Aviation Inc. and the exchange reads NYSE. That check matters because similar names exist in the market, and a search for the company name can show more than one result.",
          "Choose the size of the order and the order type. A market order buys at the best available price right away, while a limit order only buys if the price reaches the level you set. A limit order is usually the safer choice for a volatile stock: it stops you paying more than you planned if the price jumps between the quote and the fill. Decide the amount in dollars or whole shares. Many brokers now offer fractional shares, so you can invest a set dollar amount rather than buying whole shares, but check that your broker offers that for ACHR before you rely on it.",
          "Place the order during market hours, then check the confirmation. The shares should appear in your account once the trade settles, normally the next business day. After that, follow the company rather than the ticker: read its news releases, check the filings on SEC EDGAR, and watch the certification milestones. Nothing in this guide is financial advice, and a licensed adviser can help you judge whether a pre-profit growth stock fits your position.",
        ],
      },
      {
        heading: "What the latest results show",
        paragraphs: [
          "Archer reported third quarter 2026 results on 9 November 2026. Revenue was $5.1 million, the net loss was $274.6 million, and adjusted EBITDA was a loss of $178.5 million, at the favourable end of the company's guided range. The revenue came mostly from the Hawthorne Airport fixed base operator and the first engine deliveries to Anduril, not from aircraft sales. Archer guided fourth quarter revenue of $5 million to $6 million and an adjusted EBITDA loss of $185 million to $205 million.",
          "The cash position is the other half of the story. Archer ended the quarter with about $1.4 billion in cash, cash equivalents and short-term investments, down about $207 million in the quarter. That gives the company room to keep funding certification and flight testing without raising money at once, but the burn rate means the cash will not last forever at this pace. The company raised no new cash equity in the first nine months of 2026.",
          "The operating picture moved forward in the quarter. Midnight completed more than 118 test flights, including a Northern California tour of more than 300 miles of piloted flights across the Bay Area, and Archer delivered its first Midnight aircraft to Los Angeles. Nine Midnight aircraft were in production for flight testing and passenger trials. Those are real milestones, but they are still testing milestones: the business does not yet earn money from flying passengers.",
        ],
      },
      {
        heading: "Risks and checks before you buy",
        paragraphs: [
          "The main risk is certification. Midnight cannot carry paying passengers until the FAA grants type certification, and the process has four phases, with the last one still open. Delays are common in aircraft certification, and a delay would push back revenue and add cost. The Market Survey certificate allows piloted operations in Los Angeles, but it is not type certification, and the two should not be confused.",
          "Dilution is a second point. Archer settled $122.8 million of vendor obligations in 19.4 million shares during the third quarter of 2026, and the Boeing deal involves issuing shares to Boeing. A growing company that needs capital may raise again. Each new issue spreads future earnings across more shares, so your percentage of the company can shrink even if the business grows.",
          "Then there is the business risk. Archer lost $274.6 million in the third quarter on $5.1 million of revenue, and its air taxi has no paying customers yet. The market for urban air taxis is unproven at scale, and Archer is competing with other funded companies for the same certification and the same launch cities. The shares have fallen by more than half in 2026, which shows how fast sentiment can turn. Our guide to buying Beta Technologies stock covers a similar question for another young listed company, and the checks there apply here too: read the filings, follow the milestones, and size the position for a stock that can fall sharply.",
        ],
        subsections: [
          {
            heading: "A short checklist before you buy",
            paragraphs: [
              "Confirm the ticker is ACHR on the NYSE and the company name is Archer Aviation Inc. Check that your broker offers NYSE stocks and what it charges per trade, if anything. Read the latest shareholder letter and the filings on SEC EDGAR. Check the current price, the 52-week range and recent volume, and decide the position size on the basis that the money could fall sharply or be tied up for years. Keep a note of why you bought it, so you can judge later whether the reasons still hold.",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is ACHR publicly traded?",
        a: "Yes. ACHR is Archer Aviation Inc. on the New York Stock Exchange. It is an ordinary listed common stock, so most large US brokers offer it.",
      },
      {
        q: "What is the ACHR stock price?",
        a: "ACHR closed at $3.55 on 3 December 2026, after starting the year at $7.51. The 52-week range is $2.67 to $9.29. Prices change every trading day, so check a live quote before you buy.",
      },
      {
        q: "Can I buy ACHR stock on Robinhood?",
        a: "Yes. ACHR is listed on the NYSE, and Robinhood offers NYSE-listed stocks. Most large US brokers offer it too, including Fidelity, Schwab and E*TRADE.",
      },
      {
        q: "Does ACHR pay a dividend?",
        a: "No. Archer Aviation is still loss making and pays no dividend. Any return from ACHR would have to come from the share price.",
      },
      {
        q: "When will Archer start flying passengers?",
        a: "Archer's chief executive has said he expects passenger flights to begin in 2027, as part of the Department of Transportation eVTOL Integration Pilot Program and the LA28 Olympic Games. That depends on the FAA granting type certification for Midnight, which is still in its final phase, so there is no firm date.",
      },
    ],
    sources: [
      { label: "Archer: Q3 2026 results press release, 9 November 2026", url: "https://archer.com/news/archer-announces-q3-2026-results-receives-faa-market-survey-certificate" },
      { label: "Archer: Midnight aircraft page", url: "https://archer.com/aircraft" },
      { label: "Archer: Investor relations", url: "https://investors.archer.com/" },
      { label: "Finnhub: ACHR market data", url: "https://finnhub.io/?q=%22ACHR%22" },
      { label: "Motley Fool: Archer Aviation's Air Taxi Is Flying, but I'm Still Not Buying, 3 December 2026", url: "http://www.fool.com/investing/2026/12/03/archer-aviation-s-air-taxi-is-flying-but-i-m-still-not-buying/" },
    ],
    status: "published",
  },
  {
    slug: "pickleball-stocks",
    title: "Pickleball Stocks: Public Companies With Real Pickleball Exposure",
    excerpt:
      "There is no pure-play pickleball stock. Here are the listed companies with real pickleball exposure, and the big names you cannot buy.",
    category: "stocks",
    primaryKeyword: "pickleball stocks",
    secondaryKeywords: ["pickleball stock", "stocks to play pickleball", "LTH stock", "ESCA stock", "Amer Sports stock"],
    publishedAt: "2026-12-05",
    updatedAt: "2026-12-05",
    readingMinutes: 8,
    image: "/images/pickleball-stocks.svg",
    imageAlt:
      "Simple illustration of a pickleball court seen from above with a net, a paddle and a ball, and a rising chart line below",
    intro:
      "There is no listed company that is only about pickleball. The sport's best-known brands are private, so anyone looking for exposure has to buy shares in larger companies where pickleball is one line of business among many. This guide names the public companies with a real pickleball link, explains what each one actually sells or operates, and flags the names that look buyable but are not.",
    takeaways: [
      "There is no pure-play pickleball stock. The biggest paddle brands, Selkirk, JOOLA and Franklin, are private, and Pickleball Inc., which owns the PPA Tour and Major League Pickleball, is private too.",
      "Life Time Group (NYSE: LTH) is the clearest courts play. It operates more than 890 pickleball courts across 150 clubs, and its 2025 annual report counts over 800 courts and 5.9 million pickleball participations.",
      "Escalade (NASDAQ: ESCA) owns ONIX, a leading paddle and ball brand, and Amer Sports (NYSE: AS) owns Wilson, whose Vesper paddle was called out in its 2025 results. In both cases pickleball is a small part of a much larger business.",
      "Skechers, the best-known pickleball shoe brand, is no longer listed. 3G Capital took it private in September 2025, so SKX cannot be bought on the NYSE any more.",
    ],
    sections: [
      {
        heading: "Is there a pickleball stock?",
        paragraphs: [
          "There is no pure-play pickleball stock on a US exchange. No listed company earns most of its money from pickleball, and the brands players know best are private. Selkirk, JOOLA, Franklin and Paddletek are all privately held, so their shares cannot be bought by the public at all.",
          "The same is true of the sport's biggest commercial business. Pickleball Inc. owns the PPA Tour, Major League Pickleball, Pickleball Central, Pickleball.com and the tournament platform Pickleball Play Solutions. In May 2026 Apollo Sports Capital led a $225 million investment into the company and rolled those assets together with the two pro leagues. The combined business generated more than $140 million in revenue in 2025, according to Sports Business Journal, but it is still a private company, and Apollo's investment did not create a public listing.",
          "That leaves investors with a narrower choice than the headlines suggest. The listed names with a real pickleball link are larger companies where pickleball is one product line, one service, or one reason people walk through the door. The rest of this guide works through them in turn, starting with the size of the sport itself.",
        ],
      },
      {
        heading: "How big pickleball has become",
        paragraphs: [
          "The participation numbers explain why investors keep asking. The Sports and Fitness Industry Association counted 24.3 million Americans playing pickleball in 2025, up from 4.2 million in 2020. That is growth of about 479 percent in five years, and SFIA has called pickleball America's fastest-growing sport for five years running. About 7.5 million of those players are core players, meaning they played eight or more times in the year.",
          "The growth is not endless, and the latest data shows it cooling. SFIA's mid-year 2026 figures put participation growth at 1.3 percent in the first half of 2026, the first sign of moderation after years of sharp rises. One market research estimate puts global pickleball equipment retail sales at $1.2 billion in 2025, rising to $2.5 billion by 2034, but that is a forecast, not a fact, and it covers the whole equipment market, not any one company.",
          "Participation and spending are also different things. A player who joins a club, buys one paddle and plays with friends for a year spends far less than a player who buys new shoes, enters tournaments and takes lessons every month. The companies below earn money from different parts of that spending, which is why the same sport can be a big deal for one of them and a footnote for another.",
        ],
      },
      {
        heading: "Life Time Group: the courts business",
        paragraphs: [
          "Life Time Group Holdings, listed on the New York Stock Exchange as LTH, is the most direct way to buy into pickleball through a public company. Life Time runs athletic country clubs across the United States and Canada, and it has made pickleball a central part of what its clubs offer. The company says it operates more than 890 pickleball courts at 150 of its clubs, and its 2025 annual report counts over 800 courts and 5.9 million pickleball participations during the year.",
          "Life Time has gone further than adding courts. It designed its own ball, the LT Pro 48, for players at all skill levels. Courts bring members in, and members then spend on coaching, leagues, food and other club services, so pickleball feeds the wider club business rather than standing alone as a product.",
          "The catch is scale. Pickleball is a growth driver inside a gym and leisure business, not the business itself. Life Time's revenue comes mostly from membership dues, and its results depend on new club openings, membership numbers and the cost of building large clubs. An investor buying LTH for pickleball is really buying a premium health club operator that happens to be good at pickleball, and the share price will move on club economics more than on the sport.",
        ],
      },
      {
        heading: "Escalade and Amer Sports: the equipment makers",
        paragraphs: [
          "Escalade Inc., listed on the Nasdaq as ESCA, is the closest thing to a listed paddle company. Its Escalade Sports division owns ONIX, a pickleball brand founded in 2005 that sells paddles, balls and accessories for beginners through to tournament players. Its Dura Fast-40 ball is used in more professional tournaments than any other pickleball ball, according to Escalade Sports, and the range runs from entry-level paddles to the Raw Carbon performance line.",
          "Amer Sports, listed on the New York Stock Exchange as AS, reaches pickleball through Wilson. Wilson has sold racquet sports equipment for more than a century and is part of Amer Sports, which listed on the NYSE in February 2024. Wilson's Vesper pickleball paddle was called out by Amer's chief executive in its 2025 results as a product with a strong response. Amer reported full-year 2025 revenue of $6.566 billion, up 27 percent, and its Ball and Racquet Sports segment, which holds Wilson, grew 13 percent to $1.307 billion.",
          "The difference between the two is size. Escalade is a small sporting goods company, so a good year for ONIX can show up in its results. Amer Sports is a large group built around Arc'teryx, Salomon and Wilson, so pickleball is a small slice of a much bigger business, and its share price will move far more on its outdoor and apparel brands than on paddles. Both are genuine pickleball exposure, but they are not the same kind of exposure.",
          "Retailers are a third angle. Dick's Sporting Goods stocks pickleball equipment across its stores, so a rise in pickleball spending helps its sporting goods sales, but pickleball is one category among hundreds in a large retail chain. That makes it the weakest link of the three, and it is best treated as a general sporting goods holding rather than a pickleball play.",
        ],
      },
      {
        heading: "The names you cannot buy, and the small ones to handle with care",
        paragraphs: [
          "The most common mistake in this corner of the market is buying a name that no longer trades. Skechers built the best-known pickleball shoe line, the Viper Court range, and sponsored the US Open Pickleball Championships, so many lists of pickleball stocks still include it. But 3G Capital completed its acquisition of Skechers on 12 September 2025, paying $63 per share in cash, and Skechers shares stopped trading on the NYSE the same day. SKX is gone from the public market, and no order for it can be placed now.",
          "The private paddle brands are in the same position. Selkirk took a $30 million investment from Bluestone Equity Partners in January 2026, but it remains private. Franklin and JOOLA are private too. News about funding rounds and sponsorship deals for these brands is interesting, but it does not create a share to buy.",
          "Then there are the micro-caps, which need more care than the larger names. J-Star Holding, listed on the Nasdaq as YMAT, is a small manufacturer of composite materials that has launched its own pickleball paddle brand, YMA Paddles. Agassi Sports Entertainment, traded over the counter as AASP, is building a racket sports facilities business around the Andre Agassi and Stefanie Graf brands, including a subsidiary called Let's Play, and it owns the World Series of Pickleball trademark. A research summary of its SEC filings puts its cash at about $273,000 at 30 September 2026, against a net loss of about $2.7 million for the first nine months of the year. These are early-stage companies with thin finances, and their share prices can move sharply on little news.",
        ],
        subsections: [
          {
            heading: "A short checklist before you buy",
            paragraphs: [
              "Confirm the ticker and the exchange first, and check the company name on the quote matches the company you mean. Read the latest annual report or SEC filing and look for how much of the revenue pickleball really accounts for, because a brand name on a website is not the same as a material line of business. Ask whether the story is growth in pickleball or growth in a much larger business that happens to sell pickleball gear. Check the current price and recent trading volume, and decide the position size on the basis that a theme stock can fall sharply if the theme cools. Our guides to buying ACHR stock and Beta Technologies stock use the same checks for other young listed companies, and they apply here too.",
            ],
          },
        ],
      },
    ],
    faqs: [
      {
        q: "Is there a pickleball stock?",
        a: "There is no pure-play pickleball stock on a US exchange. The listed companies with real exposure are Life Time Group (LTH), Escalade (ESCA) and Amer Sports (AS), and in each case pickleball is one part of a larger business.",
      },
      {
        q: "What is the best pickleball stock?",
        a: "There is no single best pick, because the companies do different things. Life Time is the clearest courts play, Escalade is the clearest equipment play, and Amer Sports offers the broadest sporting goods business with a pickleball line. Which fits depends on what kind of exposure you want, and nothing here is financial advice.",
      },
      {
        q: "Can I buy Skechers stock?",
        a: "No. 3G Capital completed its acquisition of Skechers on 12 September 2025, paying $63 per share in cash, and Skechers shares stopped trading on the NYSE the same day. The company is now private.",
      },
      {
        q: "Is Pickleball Inc. publicly traded?",
        a: "No. Pickleball Inc. owns the PPA Tour, Major League Pickleball, Pickleball Central and Pickleball.com, and Apollo Sports Capital led a $225 million investment into it in May 2026. It remains a private company with no public listing.",
      },
      {
        q: "Is pickleball still growing?",
        a: "Participation reached 24.3 million Americans in 2025, according to SFIA, but growth slowed to 1.3 percent in the first half of 2026, the first sign of moderation. The sport is still growing, just much more slowly than in 2020 to 2024.",
      },
    ],
    sources: [
      { label: "Sports and Fitness Industry Association: US pickleball participation statistics", url: "https://www.sfia.org/u-s-pickleball-participation" },
      { label: "Life Time: Is there a Life Time pickleball court near me?", url: "https://experiencelife.lifetime.life/article/is-there-a-life-time-pickleball-court-near-me/" },
      { label: "Escalade Sports: ONIX pickleball collection", url: "https://www.escaladesports.com/collections/pickleball" },
      { label: "Skechers: 3G Capital completes acquisition of Skechers, 12 September 2025", url: "https://about.skechers.com/press-release/3g-capital-completes-acquisition-of-skechers" },
      { label: "Sports Business Journal: Apollo Sports Capital leads $225M investment into pickleball roll-up, 1 May 2026", url: "https://www.sportsbusinessjournal.com/Articles/2026/05/01/apollo-sports-capital-invests-225m-into-pickleball-roll-up" },
      { label: "Pickleball.bz: The Pickleball Economy, where the money is made", url: "https://pickleball.bz/articles/pickleball-money-report.html" },
      { label: "TalkMarkets: How to invest in pickleball, teams, stocks and a 10.19% CAGR", url: "https://talkmarkets.com/article/how-to-invest-in-pickleball?post=396594" },
    ],
    status: "published",
  },
  {
    slug: "stock-management-software-mac",
    title: "Stock Management Software for Mac: What Runs Well on macOS and What Does Not",
    excerpt:
      "Most stock software runs on a Mac in the browser. Here is which tools have a real Mac app, which need a workaround, and which to avoid.",
    category: "stock-management",
    primaryKeyword: "stock management software mac",
    secondaryKeywords: ["inventory software for mac", "mac inventory management software", "stock management software for mac", "inventory app for mac"],
    publishedAt: "2026-12-06",
    updatedAt: "2026-12-06",
    readingMinutes: 8,
    image: "/images/stock-management-software-mac.svg",
    imageAlt:
      "A Mac laptop showing a stock list with levels and reorder markers, beside warehouse shelves and a barcode label",
    intro:
      "Most stock management software runs fine on a Mac, because most of it now lives in a browser. The choice is rarely about macOS at all: it is about what you track, whether you need a till, and how much you sell. Zoho Inventory is the only major cloud tool with a Mac App Store app, while a few well-known desktop programs are Windows-only and need a workaround or a different tool.",
    takeaways: [
      "Most stock software runs on a Mac in a browser, so macOS is rarely the problem. The real question is what you track: equipment, orders, or shop sales.",
      "Zoho Inventory is the only major cloud tool with a Mac App Store app, for macOS 13 or later. Its free plan covers 50 orders a month for one user.",
      "Sortly is the easiest start for equipment and stockrooms, free up to 100 items, and it runs as a web app on the Mac with an iPhone and iPad app for scanning.",
      "inFlow's desktop app is Windows-only, so Mac users run it in the browser, and QuickBooks Desktop Enterprise needs Windows too. Fishbowl runs on macOS with limited support, and its QuickBooks Desktop link still needs a Windows machine.",
    ],
    sections: [
      {
        heading: "What running on a Mac actually means",
        paragraphs: [
          "Stock software reaches a Mac in three ways, and they are not equal. Most of it runs in a browser tab, in Safari or Chrome, with nothing to install. A few tools have a real Mac app from the App Store, which sits in the Dock and opens the same cloud account. And on a Mac with Apple Silicon, some iPad apps run on the desktop too, which is how inFlow's mobile app ends up on a Mac even though inFlow has no Mac app.",
          "For most small businesses the browser is the honest answer. A web app syncs with a phone app for scanning, needs no install or backup routine, and raises no question about Apple Silicon or Intel. The trade-off is that it needs an internet connection: offline work happens on the phone app, not in the browser. Sortly's help pages say offline mode is available on the mobile apps only.",
          "One thing to rule out first is home inventory software. Much of what ranks for this search catalogues personal belongings for insurance, not business stock. Those apps track a sofa and a television, not purchase orders and reorder points. This guide is about business stock: items, quantities, locations and reordering.",
        ],
      },
      {
        heading: "The tools that work well on a Mac",
        paragraphs: [
          "Zoho Inventory is the strongest fit for a business that sells online or wholesale, and it is the only major cloud tool here with a Mac App Store app. The listing reads Only for Mac and asks for macOS 13 or later, and it signs in to the same Zoho account as the web version. The system is built around orders: sales orders, purchase orders, shipments and stock across warehouses. Its free plan covers 50 orders a month for one user in one location, verified on Zoho's own pricing page. Paid plans are priced per organisation rather than per user, and the figures change often, so read the current pricing page before deciding.",
          "Sortly is the easiest start if you track things you own rather than things you sell: tools, equipment, parts, a stockroom. It is visual inventory. You photograph an item, put it in a folder, print a label and scan it later. On a Mac you use the web app; the App Store listing covers iPhone and iPad only. Its free plan covers 100 unique items for one user, verified on Sortly's pricing page. The limit that catches people is purchase orders, which start on the Ultra plan, so a business that buys stock to resell will outgrow the cheaper plans faster than the item count suggests.",
          "inFlow Inventory is the heavier option, and it works on a Mac through the web app. It handles purchase orders, sales orders, reorder points, stock across more than one location, and assembling products from parts. The desktop app is Windows-only, but the iPad app runs on Apple Silicon Macs: the App Store listing says it needs macOS 12.0 or later and a Mac with an Apple M1 chip or later. It is also the most expensive tool here, with a paid onboarding package on most plans, so it suits a business that has outgrown a free tier rather than one just starting.",
          "Makers have their own answer. Katana tracks raw materials, bills of materials, production orders and finished stock in one system, which answers the question general tools cannot: what do I need to buy to build twelve of these. It runs in the browser on a Mac, its free plan covers 30 SKUs, and the only paid plan is a custom annual contract, so treat the free plan as a way to test it. For a shop, stock usually lives inside the till: Square for Retail keeps inventory in the Square Dashboard in the browser, and Lightspeed Retail runs its whole register in a Mac browser on macOS Mojave or later. Our guides to barcode stock management software and to accounting and stock management software cover the wider choice of systems that sit beside an accounting package.",
        ],
      },
      {
        heading: "The Mac apps you can put in the Dock",
        paragraphs: [
          "If you want an app in the Dock rather than a browser tab, the list is short. Zoho Inventory is the only major cloud tool with a Mac App Store app, for macOS 13 or later, and it opens the same account as the web version. That is what a Mac app means here: a native window on the same cloud data, not a separate system.",
          "Inventoria, from NCH Software, is the other kind of Mac app: a desktop program that keeps everything on one machine. Its product page offers a Mac download, and the program creates purchase orders, sets low-stock warnings, scans barcodes, tracks stock by location and imports items from a CSV file. It is sold as a one-off purchase rather than a subscription. The catch is the stated minimum of macOS 10.5, from 2007, which says nothing about Apple Silicon, and there is no web or phone access, so it suits one desk, not a team.",
          "Nano Inventory is a smaller Mac-only App Store app from an independent developer. It records goods received and issued and prints barcode and QR price labels, and its listing says a database can sit on web hosting in multi-user mode. inFlow's iPad app is the third route: the App Store lists it as running on a Mac with Apple M1 or later, on macOS 12.0 or later, which gives Mac users a native-feeling app for stocktakes even though inFlow ships no Mac desktop program.",
        ],
      },
      {
        heading: "What does not run on a Mac, or only just",
        paragraphs: [
          "inFlow is the name that surprises people. Its download page says, Use inFlow on web, iOS, Android, and Windows, with no Mac app listed. The on-premise version was built for Windows, and the page tells Mac visitors to use Parallels to run Windows on the Mac. On a Mac, inFlow means the web app, which is fine for most businesses, but anyone expecting a desktop program will be disappointed.",
          "QuickBooks Desktop Enterprise is the sharper trap, because it carries Advanced Inventory that many small manufacturers rely on. Intuit's specifications list only 64-bit Windows 10 and Windows 11 for the client, with Windows Server for the server, and no macOS, so on a Mac it needs a Windows virtual machine. QuickBooks Online is web-based, so it works from any browser, and Fishbowl's integration with it does not depend on the operating system.",
          "Fishbowl sits in between. Its system requirements list Apple macOS 11 or newer with limited support, and its own Mac guide says both the Fishbowl Client and the Fishbowl Server can run on a Mac. The catch is the accounting link: QuickBooks Desktop only runs on Windows, so a Mac-based Fishbowl server that needs to talk to it has to do so through a Windows machine or a virtual machine. Fishbowl Drive, the cloud version, avoids the whole question by opening in a browser from any device. Finale Inventory is a simpler no: it does not support Mac or iOS browsers, so an Apple-only shop cannot use it at all.",
        ],
      },
      {
        heading: "How to choose, in order",
        paragraphs: [
          "Start with what you track, not with the Mac. Things you own, like tools and equipment, point to Sortly. Things you sell through orders point to Zoho Inventory. Things you build point to Katana. Shop stock points to the till you already use, Square or Lightspeed. A business that buys a general tool for a maker's job, or a maker's tool for a shop, will fight it every week.",
          "Then check the free tier against how you actually work, because every free tier ends at a count, not a date. Zoho Inventory's free plan stops at 50 orders a month, which is under two a day. Sortly's stops at 100 items. Katana's stops at 30 SKUs. Pick the limit that matches your volume, and read the paid plan's limits before you build a business on the free one. Sortly's purchase orders start on a higher plan than its item count suggests.",
          "Finally, test before you pay, on a copy of real data. Check the vendor's own system requirements page, not a review roundup, and confirm three things: that the Mac form you want is really offered, that barcode scanning works the way your staff will use it, and that the accounting link you need runs on your setup. Our guide to spare parts stock management covers the same ground from the storeroom side: set reorder points from usage and lead time, and count on a schedule so the system figure matches the shelf. The software only keeps the record. Counting the shelf is still your job.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is there stock management software made for Mac?",
        a: "Yes, but the list is short. Zoho Inventory has a Mac App Store app for macOS 13 or later, and Inventoria and Nano Inventory are Mac desktop programs. Most other tools run on a Mac as web apps in Safari or Chrome, which works well for most businesses, and several have iPhone and iPad apps for scanning.",
      },
      {
        q: "Does inFlow work on a Mac?",
        a: "Yes, through the web app in a browser. Its desktop app is Windows-only: the download page lists web, iOS, Android and Windows, with no Mac app. The inFlow iPad app also runs on Apple Silicon Macs, on macOS 12.0 or later.",
      },
      {
        q: "What is the best free stock software for Mac?",
        a: "It depends on what you track. Zoho Inventory's free plan covers 50 orders a month and suits sellers. Sortly's free plan covers 100 items and suits equipment and stockrooms. Loyverse's free till covers a small shop, and Katana's free plan covers 30 SKUs for makers.",
      },
      {
        q: "Does QuickBooks Desktop inventory work on a Mac?",
        a: "No. Intuit's specifications list only 64-bit Windows 10 and Windows 11 for QuickBooks Desktop Enterprise, so on a Mac it needs a Windows virtual machine. QuickBooks Online is web-based and works from any browser.",
      },
      {
        q: "Can I scan barcodes with my iPhone into Mac stock software?",
        a: "Yes. Sortly, Zoho Inventory, inFlow and others have iPhone apps with built-in barcode scanners that sync with the Mac. Check whether scanning works offline, because offline mode is often limited to the mobile apps.",
      },
    ],
    sources: [
      { label: "Lifli: Inventory software for Mac", url: "https://lifli.com/inventory-software-for-mac/" },
      { label: "Sortly: Pricing plans", url: "https://www.sortly.com/pricing/" },
      { label: "Zoho Inventory: Plans and pricing", url: "https://www.zoho.com/us/inventory/pricing/" },
      { label: "inFlow Inventory: App Store listing", url: "https://apps.apple.com/in/app/inflow-inventory/id1397589892?l=en-GB" },
      { label: "inFlow: Download inFlow Inventory", url: "https://onpremise.inflowinventory.com/software-download" },
      { label: "Fishbowl: System requirements", url: "https://help.fishbowlinventory.com/s/article/System-Requirements?nocache=https%3A%2F%2Fhelp.fishbowlinventory.com%2Fs%2Farticle%2FSystem-Requirements" },
      { label: "Fishbowl: Fishbowl Advanced on Mac", url: "https://help.fishbowlinventory.com/advanced/s/article/Fishbowl-for-Mac" },
      { label: "Lightspeed: Supported hardware, Retail POS", url: "https://retail-support.lightspeedhq.com/hc/en-us/articles/229131008-Supported-hardware" },
    ],
    status: "published",
  },
  {
    slug: "buy-stocks-with-debit-card",
    title: "Buy Stocks With a Debit Card: Which Brokers Allow It and How It Works",
    excerpt:
      "You can buy stocks with a debit card at Robinhood and Webull, but most brokers do not take one. Here is how it works, the limits and the catches.",
    category: "investing",
    primaryKeyword: "buy stocks with debit card",
    secondaryKeywords: ["buy stocks with debit card robinhood", "buy stocks with debit card webull", "fund brokerage account with debit card", "debit card stock purchase"],
    publishedAt: "2026-12-08",
    updatedAt: "2026-12-08",
    readingMinutes: 8,
    image: "/images/buy-stocks-with-debit-card.svg",
    imageAlt:
      "Simple illustration of a debit card beside a rising stock chart and a brokerage account balance",
    intro:
      "Yes, you can buy stocks with a debit card, but only at a few brokers. Robinhood and Webull both accept debit card deposits, and the money is usually ready to trade within 30 minutes. Most large traditional brokers do not take debit cards at all, and ask you to fund the account by bank transfer or wire instead.",
    takeaways: [
      "Robinhood and Webull accept debit card deposits. The larger traditional brokers, including Fidelity and Schwab, list bank transfer, wire and check as their funding methods and do not offer debit card deposits.",
      "Robinhood allows debit card deposits up to $25,000 with no deposit fee, and the money usually arrives within 30 minutes. Webull allows up to $10,000 a day and $70,000 a week, also free.",
      "A debit card deposit cannot be cancelled once it starts at Webull, and withdrawing to a debit card at Robinhood costs 1.75 percent, so use a bank transfer for withdrawals.",
      "A debit card suits small, urgent deposits. For larger sums or regular investing, a free bank transfer is usually better, even though it takes longer to settle.",
    ],
    sections: [
      {
        heading: "Can you buy stocks with a debit card?",
        paragraphs: [
          "Yes, with one point to clear up first. You do not pay for shares at a checkout with your card. You use the card to move money into a brokerage account, then buy shares with the cash balance. The card is a funding method, not a payment method for the shares themselves, and most brokers do not accept card deposits at all.",
          "The brokers that do accept them are the app-first ones. Robinhood lists debit card deposits on its own transfers page: a limit of $25,000, no deposit fee, and money available within 30 minutes. Webull's help page says debit card deposits are free, with a daily limit of $10,000 and a weekly limit of $70,000, and the funds are usually settled cash the same day.",
          "Credit cards are a different story, and brokers do not accept them. A debit card moves money you already hold, while a credit card would mean investing with borrowed money. If a site promises to let you buy stocks on a credit card, check the broker's own funding page first.",
        ],
      },
      {
        heading: "Which brokers accept debit card deposits",
        paragraphs: [
          "Two large US brokers publish debit card deposits as a funding option, and the rest of the big names do not. Limits and rules differ, so the right choice depends on how much you want to move and how fast you need it.",
        ],
        subsections: [
          {
            heading: "Robinhood",
            paragraphs: [
              "Robinhood's transfers page lists four ways to move money in: bank transfer, wire, debit card and real-time payments. A debit card deposit can be up to $25,000, carries no fee, and is processed within 30 minutes. Withdrawals back to a debit card are capped at $15,000 and cost 1.75 percent, with a minimum fee of $1 and a maximum of $150, so the card is a good way in and a poor way out. The limits count across all of your Robinhood accounts together, including investing, spending and retirement accounts.",
              "Robinhood also offers Instant Deposits on bank transfers, which people often confuse with a card deposit. It lets you trade with part of a pending bank transfer straight away, up to $1,000 without Gold, or up to $5,000 with Gold. The transfer itself still takes up to five business days to arrive, and you cannot withdraw the money until it settles. A debit card deposit is different: the money is settled cash, not an advance on a pending transfer.",
            ],
          },
          {
            heading: "Webull",
            paragraphs: [
              "Webull's help page on debit card deposits is plain about the terms. You link one debit card to the account, then choose the card as the source in the transfer screen, enter an amount, review and submit. There is no minimum deposit, no fee, a daily limit of $10,000, a maximum of 50 debit card deposits a day, and a weekly limit of $70,000. Deposits are typically near-instant, and once complete the funds are available as settled cash the same day.",
              "Two warnings on that page are worth reading before you tap submit. A debit card deposit cannot be cancelled once it has started, because the transaction happens in real time. And if your account has restrictions or an open margin call, the money will not be available until the next business day. A rejected deposit usually means your own bank declined it, and Webull says to contact the bank for the reason.",
            ],
          },
          {
            heading: "The traditional brokers",
            paragraphs: [
              "Fidelity, Charles Schwab and SoFi do not list debit card deposits among their funding methods. Their published options are bank transfer, wire transfer, check and mobile check deposit. The pattern is the same across the established brokers: cards are a feature of the newer app-first firms, and the older firms still run on bank rails. If you already hold an account at one of them and want to use a card, you would need a second account at a broker that accepts one, or fund by bank transfer instead.",
              "Our guide to shorting a stock on E*TRADE walks through funding and trading at another large broker. The same point applies there: check the broker's own funding page before you assume a method is offered, because the lists change and review sites go stale.",
            ],
          },
        ],
      },
      {
        heading: "How to fund an account with a debit card",
        paragraphs: [
          "The steps are similar at both brokers. Open the app or website and go to the transfers or deposit screen, and choose the debit card as the source of the money. If you have not linked a card yet, add it first: the card number, expiry date and security code, and the card must be in your own name. Then enter the amount, review and submit. The money should show in the account within 30 minutes.",
          "A few checks before you start will save a failed deposit. Make sure the card is a debit card, not a credit card, which the deposit screen will reject. Check that the account holds enough to cover the amount. And check your own bank's daily card limit, because the broker's limit is only half the story: your bank may cap card payments lower than the broker allows, and a deposit above that cap will be declined.",
          "Keep the confirmation. Both brokers record the deposit in the account activity, and a screenshot helps if the money does not arrive in 30 minutes. If a deposit fails, the usual cause is the issuing bank declining the transaction, so call the bank rather than trying again, which can trigger a fraud hold.",
        ],
      },
      {
        heading: "Limits, fees and timing side by side",
        paragraphs: [
          "The numbers decide whether a card is worth it. Robinhood allows debit card deposits up to $25,000, with no deposit fee, processed within 30 minutes. Webull allows $10,000 a day and $70,000 a week, with a maximum of 50 deposits a day, no fee, no minimum, and the same 30-minute window. Those are the highest figures either broker publishes, and your own limit can be lower, so check the transfers screen in your account.",
          "Compare that with the other ways in. A bank transfer is free at every major broker, but it takes up to five business days to arrive at Robinhood, and three to four at Webull. A wire is typically same-day and has no practical deposit limit, but your bank will usually charge $15 to $30 to send one, and Robinhood charges $25 for an outgoing wire. So the card wins on speed for small sums, the bank transfer on cost for regular deposits, and the wire for large sums.",
          "The cost that catches people is on the way out. Robinhood charges 1.75 percent to withdraw to a debit card, with a minimum of $1 and a maximum of $150, and caps debit card withdrawals at $15,000. A bank transfer withdrawal is free and takes a day on Robinhood's side. So deposit by card when speed matters, and withdraw by bank transfer always.",
        ],
      },
      {
        heading: "When a debit card helps, and when it does not",
        paragraphs: [
          "A debit card earns its place in three situations. You want to buy a stock today and your bank transfer would take days. You are making your first deposit and have not linked a bank account yet. Or you invest small amounts irregularly and the card is the fastest way to move a few hundred dollars. In each case the amount is small, the need is immediate, and the limits stay out of the way.",
          "It is the wrong tool for the rest. Regular monthly investing belongs on a bank transfer or a recurring deposit, because the money arrives free and daily caps never come into it. Large sums belong on a wire or a bank transfer, because a daily card cap turns one deposit into several, and each one is a separate chance to be declined. And anything you might need back quickly should not go in by card, because the withdrawal fee makes the round trip expensive.",
          "A short checklist covers the decision. Is the amount under the broker's daily card limit and under your bank's daily card limit. Is the card a debit card in your own name. Do you need the money to trade today, or can it wait for a bank transfer. And do you have a free withdrawal route, a linked bank account, for getting the money back out. If any answer is no, use the bank transfer.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I buy stocks directly with a debit card?",
        a: "No. You use the card to deposit money into a brokerage account, then buy shares with the cash balance. No broker sells shares at a card checkout. Robinhood and Webull accept debit card deposits; most other large brokers ask you to fund by bank transfer or wire.",
      },
      {
        q: "Which brokers accept debit card deposits?",
        a: "Robinhood and Webull accept debit card deposits. Robinhood allows up to $25,000 per deposit with no fee, and Webull allows up to $10,000 a day and $70,000 a week, also free. Fidelity, Schwab and SoFi do not list debit card deposits, offering bank transfer, wire and check instead.",
      },
      {
        q: "Is there a fee to deposit with a debit card?",
        a: "Robinhood and Webull charge no fee for debit card deposits, though your own bank could charge a fee in some cases, so check the card's terms. Withdrawing to a debit card is different: Robinhood charges 1.75 percent, from $1 to $150, so withdraw by bank transfer instead.",
      },
      {
        q: "How much can I deposit with a debit card?",
        a: "Robinhood allows up to $25,000, and Webull allows $10,000 a day, up to 50 deposits a day, and $70,000 a week. Your bank may set a lower daily card limit of its own, and that limit applies too.",
      },
      {
        q: "Can I fund a brokerage account with a credit card?",
        a: "Generally no. Brokers accept debit cards, bank transfers and wires, not credit cards, because a debit card moves money you already hold while a credit card would mean investing with borrowed money. Robinhood's deposit screen rejects credit card numbers.",
      },
    ],
    sources: [
      { label: "Robinhood: Transfer types", url: "https://robinhood.com/us/en/support/articles/transfer-types/" },
      { label: "Webull: Debit Card Deposits", url: "https://www.webull.com/help/faq/11061-Debit-Card-Deposit" },
      { label: "StockBrokerReview: Broker Account Funding Methods", url: "https://stockbrokerreview.com/blog/broker-account-funding-methods-deposit-and-withdrawal-options/" },
      { label: "Syntaqx: Funding and Account Transfers", url: "https://www.syntaqx.com/books/investing-and-digital-assets/funding-and-transfers" },
    ],
    status: "published",
  },
  {
    slug: "truck-stock-inventory-app",
    title: "Truck Stock Inventory App: How Field Service Teams Track Van Stock",
    excerpt:
      "A truck stock app treats each van as its own stock location. Here is what to carry, how to set par levels, and which apps field teams actually use.",
    category: "stock-management",
    primaryKeyword: "truck stock inventory app",
    secondaryKeywords: ["trunk stock inventory", "truck stock inventory", "van stock inventory app", "trunk stock"],
    publishedAt: "2026-12-09",
    updatedAt: "2026-12-09",
    readingMinutes: 9,
    image: "/images/truck-stock-inventory-app.svg",
    imageAlt:
      "A service van with labelled parts bins, a phone scanning a barcode, and a stock list with reorder markers",
    intro:
      "Truck stock is the parts a field technician carries in the van so common jobs finish on the first visit. The names vary: truck stock, van stock, trunk stock and bin stock all mean the same thing. An app earns its place by treating each van as its own stock location, with a set list, a count, and a restock routine, instead of leaving it to memory.",
    takeaways: [
      "Truck stock, van stock, trunk stock and bin stock are the same thing: the parts a technician carries to finish common jobs on the first visit.",
      "Build the stock list from your own job history, set a par level and a reorder point for each part, and give every van the same core list in the same bins.",
      "The apps that do this well treat each van as a stock location, record transfers from the warehouse, scan parts onto jobs, and work offline.",
      "Small teams usually do best with a dedicated inventory app such as Sortly alongside their scheduling tool, while larger shops get truck stock inside a full field service platform such as ServiceTitan or FieldPulse.",
    ],
    sections: [
      {
        heading: "What truck stock is, and why the names vary",
        paragraphs: [
          "Truck stock is the stock a field technician carries in the service vehicle: the fittings, filters, valves and consumables needed to finish the common jobs of the day without a trip to the supply house. The trade calls it several names. Truck stock and van stock describe the vehicle. Trunk stock is the older term, from the days when parts rode in the boot of a car. Bin stock describes how the parts are stored, in labelled bins and drawers inside the van. They all mean the same thing, and the search terms in this cluster point at the same question: how do you know what is on each van, and how do you keep it that way.",
          "The reason it matters is the second visit. When the part a job needs is not on the van, the technician drives to the supply house or books a return visit, and the job costs twice the time for the same revenue. A stocked van finishes the job on the first visit, and field service guides call first-visit completion one of the biggest drivers of profit.",
          "The losses run the other way too. Parts go missing when nobody records what left the van. Stock sits forgotten in a bin until it is obsolete. And ten vans each carrying too much of the same slow-moving part tie up cash that could be used elsewhere. The fix is the same in each case: know what is on each truck, set a target for each part, and replenish to that target on a rhythm. An app helps only if it supports those three habits.",
        ],
      },
      {
        heading: "What belongs on the truck",
        paragraphs: [
          "Start from your own job history, not from a supplier catalogue. Pull the last six to twelve months of invoices or job records and list every part that was fitted, ranked by how often it was used. The parts at the top of that list belong on every truck. The parts used a few times a year belong on one or two trucks, or stay in the shop until a job calls for them.",
          "Split the list into three groups. Fast movers are the parts you fit every week: filters for an HVAC technician, common fuses for an electrician, fill valves for a plumber. Slow movers are needed now and then, so carry a small number and watch the usage. Obsolete stock is anything that has not moved in ninety days or more: pull it back to the warehouse, move it to a van that can use it, or write it off.",
          "Give every van the same core list, stored in the same bins in the same place. A technician who borrows another van should be able to find a part without looking. Specialist vans, for drains, installs or commercial work, get the core list plus their own additions.",
        ],
        subsections: [
          {
            heading: "A sample par sheet for a plumbing van",
            paragraphs: [
              "A par level is the target quantity of a part you want on the truck at all times. The plumbing example below comes from a field service guide, and it shows the shape of a par sheet rather than a list to copy. Your numbers come from your own job history. Wax rings, six on board with a reorder point of two. Supply lines, ten with a reorder point of four. Fill valves, four with a reorder point of two. Common flappers, twelve with a reorder point of four. P-traps, four with a reorder point of two. Quarter-turn shutoff valves, eight with a reorder point of three. Pipe thread tape, ten with a reorder point of three.",
            ],
          },
        ],
      },
      {
        heading: "Set par levels and reorder points",
        paragraphs: [
          "The par level answers how many should be on the truck. The reorder point answers at what count you restock. The simple rule is to set the reorder point at the average usage during the time a restock takes, plus a small safety buffer. A truck that uses about two fill valves a week, restocked weekly, sets its reorder point around two or three, so the technician is never down to nothing before the next replenishment. Cheap fast movers get a generous buffer. Slow, expensive or bulky parts get a lean one.",
          "A second rule of thumb covers the same ground from the other side: the quantity to carry is the average daily usage multiplied by the lead time in days, plus safety stock. The numbers come from what your technicians actually use, and they change as the work changes, so review the list every quarter and adjust the parts that keep running out or never move.",
          "Set the levels per item, per van. Six wax rings and one specialty pump are not the same decision, and a van that works a different territory may need a different mix. The point of writing the numbers down is that restocking stops being a judgement call: when a part hits its number, it goes on the restock list.",
        ],
      },
      {
        heading: "What a truck stock inventory app should do",
        paragraphs: [
          "An app is worth paying for when it does four things. It treats each van as its own stock location, with its own count, rather than one big pile for the whole company. It records every move between the warehouse and a van, so both counts stay right. It lets a technician log a part to a job in seconds, ideally by scanning a barcode, so the van count drops and the job gets its material cost at the same time. And it works offline, because vans spend their days in basements and on roofs where the signal is poor.",
          "Two kinds of product do this. Dedicated inventory apps sit alongside whatever scheduling tool you already use. Full field service platforms bundle truck stock with dispatch, quoting and invoicing. Which kind fits depends on the size of the team and whether the scheduling side already works.",
        ],
        subsections: [
          {
            heading: "Sortly, the dedicated inventory app",
            paragraphs: [
              "Sortly is the best known dedicated option, and it is a good fit for a small team that already likes its scheduling tool. It is visual and phone-first: photograph an item, put it in a folder that mirrors a van or a warehouse shelf, print a QR label and scan it later. It supports barcode and QR scanning, low stock alerts, custom fields for serial numbers and costs, and offline access on the phone. Its free plan covers 100 unique items for one user, which is enough to test it on one van before paying. Our guide to stock management software for Mac covers Sortly in more detail.",
            ],
          },
          {
            heading: "ServiceTitan and FieldPulse, the full platforms",
            paragraphs: [
              "ServiceTitan has the most complete truck and warehouse inventory of the big field service platforms. Each truck and warehouse is a separate stock location, each item gets minimum and maximum reorder points at each location, and the system builds restock recommendations from what technicians use on jobs, which turn into replenishment purchase orders. Pricing is by quote, so it suits shops with eight or more vans rather than a two-van outfit.",
              "FieldPulse takes a similar approach on a smaller scale. Its help centre describes inventory hubs that keep a separate count for each truck, van or warehouse, with each user tied to one hub so parts are deducted from the right vehicle when a job is invoiced, and purchase orders created when stock hits its reorder level. It is also priced by quote. A demo of either tool should show the truck count, the automatic deduction and a purchase order before you sign anything.",
            ],
          },
          {
            heading: "Jobber, Housecall Pro and the add-on route",
            paragraphs: [
              "Jobber and Housecall Pro are the scheduling tools most small trade businesses start with, and their inventory is thinner. A recent comparison of field service software found that Jobber, Housecall Pro and Kickserv document no full stock module: they handle materials on jobs, which helps with job costing, but they do not keep a live count per van. Jobber's Core plan is listed from $29 a month billed annually, with job costing on the higher Grow tier.",
              "The usual answer for a small shop on Jobber or Housecall Pro is to add a dedicated inventory app rather than change the scheduling tool. Sortly pairs with either, and specialist tools such as Ply or Opsler are built for exactly this gap: they track stock across warehouses, trucks and job sites, set usage-based minimum and maximum levels with low-stock alerts, and connect to Jobber, Housecall Pro and QuickBooks. Service Fusion is the other published-price option, with inventory on its Plus plan, listed at $339 a month billed annually. Prices change, so read the vendor's own pricing page before deciding.",
            ],
          },
        ],
      },
      {
        heading: "Running it day to day",
        paragraphs: [
          "The app is the easy half. The routine is the hard half, and it has three parts. Restock to par every week, as the backbone: each van is topped back up from the warehouse, fast movers stay stocked, and the counts reset to a known state. Count on a schedule between restocks: cycle counts spot-check a handful of items per van each week, so over a month the whole van has been counted without ever stopping work for a full inventory. And log every part to the job it went on, at the moment it is used, so the count drops in real time and the restock list builds itself.",
          "Charge every part to a job. A part that leaves the van without a job attached is a cost nobody sees, and a job that shows no material cost looks more profitable than it is. When the part is logged to the job, the truck count drops and the part's cost lands on that job at the same time, so the margin you see is the margin you made.",
          "Start with one van. Build its par sheet from your top twenty parts, set a par level and a reorder point for each, restock to par, and record every transfer from the warehouse. Run that van for a month and compare it with the others: fewer second visits, fewer supply house runs, and a count you can trust. Then roll the same list and the same routine out to the rest of the fleet. Our guide to barcode stock management software covers the scanning side of the same routine, and our guide to spare parts stock management covers reorder points and cycle counts from the storeroom side.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is trunk stock?",
        a: "Trunk stock is the inventory a field service technician carries in the vehicle, so common jobs can be finished without a trip to the supply house. It is the same thing as truck stock, van stock or bin stock. It usually covers the fastest-moving parts for the trade, plus consumables such as screws, wire nuts and tape.",
      },
      {
        q: "What is the best truck stock inventory app?",
        a: "It depends on the size of the team. A small team that already likes its scheduling tool usually does best with a dedicated inventory app such as Sortly, which tracks stock per van with barcode scanning and a free plan for 100 items. A larger shop with eight or more vans usually gets more from a full platform such as ServiceTitan or FieldPulse, where truck stock, dispatch and invoicing sit in one system.",
      },
      {
        q: "Can I track truck stock in a spreadsheet?",
        a: "You can, for one van, for a while. A spreadsheet answers how many parts you own, but it cannot say which van holds them, it cannot record a transfer from the warehouse, and it cannot deduct a part when a technician fits it on a job. Once stock moves between a warehouse and more than one van, the spreadsheet goes stale. That is the point where an app earns its keep.",
      },
      {
        q: "How often should I count van stock?",
        a: "Restock to par every week as the backbone, and cycle count a handful of items per van each week so the whole van is counted over a month. The best case is logging parts as they are used, so counts stay current in real time. A full count of every van is worth doing when the numbers drift, or at least once a quarter.",
      },
      {
        q: "How much does truck stock software cost?",
        a: "Dedicated inventory apps start low: Sortly has a free plan for 100 items and one user, with paid plans from around $24 a month. Full field service platforms cost more and are usually priced by quote, with Service Fusion the cheapest published-price option at $339 a month billed annually for its Plus plan. Jobber's Core plan is listed from $29 a month billed annually, but its inventory is limited to materials on jobs rather than live counts per van.",
      },
    ],
    sources: [
      { label: "CRMb: How to Manage Truck Stock Inventory for Field Techs", url: "https://www.crmb.io/blog/truck-stock-inventory-for-field-techs" },
      { label: "Field Service Software: Bin Stock and Van Inventory", url: "https://fieldservicesoftware.io/glossary/bin-stock-van-inventory/" },
      { label: "Switchboard: How to Manage Van Inventory (Truck Stock)", url: "https://www.theswitchboard.io/resources/how-to-manage-van-inventory" },
      { label: "Field Service Software: Trunk Stock Optimization", url: "https://fieldservicesoftware.io/glossary/trunk-stock-optimization/" },
      { label: "Sortly: 5 Best Field Service Inventory Management Software for 2026", url: "https://www.sortly.com/blog/field-service-inventory-management-software/" },
      { label: "Field Software Guide: Field Service Inventory Management Software (2026) Compared", url: "https://fieldsoftwareguide.com/guides/field-service-inventory-management-software" },
    ],
    status: "published",
  },
  {
    slug: "can-international-students-invest-in-stocks",
    title: "Can International Students Invest in Stocks? F-1 Rules, Taxes and Brokers",
    excerpt:
      "Yes, international students can buy US stocks. Investing is passive income, not work. Here are the visa rules, the taxes and the brokers that accept students.",
    category: "investing",
    primaryKeyword: "can international students invest in stocks",
    secondaryKeywords: ["can international student invest in stocks", "f-1 visa invest in stocks", "international student stock market taxes", "invest in us stocks without ssn"],
    publishedAt: "2026-12-10",
    updatedAt: "2026-12-10",
    readingMinutes: 9,
    image: "/images/can-international-students-invest-in-stocks.svg",
    imageAlt:
      "A passport and a student ID card beside a rising stock chart and a brokerage account balance",
    intro:
      "Yes, international students can buy stocks in the United States. Buying shares for your own account counts as passive investing, not employment, so it does not break the work limits on an F-1 or J-1 visa. The part that needs care is tax. Your tax status decides how dividends and gains are taxed, and the broker you choose decides what ID you need to open an account.",
    takeaways: [
      "International students can legally buy US stocks. Investing is passive income, not employment, so it fits within F-1 and J-1 visa rules.",
      "Most F-1 students are nonresident aliens for tax in their first five calendar years, which changes how dividends and capital gains are taxed.",
      "Dividends from US companies are usually withheld at 30 percent, or a lower treaty rate, while gains from selling shares are often untaxed if you spent under 183 days in the US that year.",
      "You can open a brokerage account with an SSN or an ITIN, and some brokers accept a passport with a W-8BEN form. Keep it passive and file the right tax forms each year.",
    ],
    sections: [
      {
        heading: "Yes, you can invest. Here is why the rules allow it",
        paragraphs: [
          "No US law stops a non-citizen from owning shares in a public company. The Securities and Exchange Commission regulates how markets work and how securities are sold. It does not set rules about the immigration status of the buyer. The barrier most students hit is not a law. It is a brokerage application that asks for a tax number they do not have yet.",
          "The visa side is just as clear. An F-1 visa limits the work you can do, on campus jobs, curricular practical training and optional practical training, and it bars unauthorised off-campus employment. Those limits cover services and labour. Buying shares, holding them and collecting dividends involves no service to anyone, so immigration rules treat the returns as passive income rather than work.",
          "The tax code backs that up. Under 26 U.S.C. section 864(b)(2), trading stocks or securities for your own account is excluded from the definition of a trade or business in the United States, even if you place the trades yourself or through a broker. IRS Publication 519, the tax guide for aliens, restates the same point in plain terms. If your only US business activity is trading shares for your own account, you are not engaged in a US trade or business.",
          "The same logic applies across student visa types. F-1, J-1 and M-1 students all hold passive investment rights, and those rights do not change when you move onto curricular or optional practical training. What can change over time is your tax status, which is a separate question from your visa, and it is covered below.",
        ],
      },
      {
        heading: "Where the line sits: passive investing versus work",
        paragraphs: [
          "The safe ground is easy to describe. Buying shares in a company or a fund, holding them for months, and making an occasional trade is passive investing. Broad index funds and ETFs fit here naturally, because they need few trades and no daily attention. That is the pattern the rules are built around.",
          "The risk starts when trading looks like a job. Dozens of trades a day, hours spent watching charts, and trading income as your main source of support can lead an immigration officer to see self-employment rather than investing. There is no published number of trades that marks the line. Officers look at how often and how systematically you trade, how much time it takes, and whether the activity resembles a business.",
          "Two habits keep you on the safe side. First, keep the volume low, a few trades a month or a quarter rather than a few a day. Second, never offer trading services to other people, even for free. Advertising a service or managing someone else's money crosses from personal investing into work, and that is where visa trouble starts.",
          "If an officer asks about your income at a visa renewal or a green card interview, be ready to explain it plainly. Investment income from a personal brokerage account is a normal answer. Keep your trade records and tax filings so the explanation is easy to back up.",
        ],
      },
      {
        heading: "Work out your tax status before you trade",
        paragraphs: [
          "Tax status and immigration status are two different things, and the tax side decides what you owe. The IRS sorts foreign nationals into resident aliens and nonresident aliens, and the test it uses is the substantial presence test. You meet it if you were in the US for at least 31 days in the current year and 183 days over a three-year window, counting all days this year, a third of last year's days and a sixth of the year before.",
          "Students get a long head start. People on F, J, M or Q student visas are exempt individuals for their first five calendar years, so those days do not count toward the test at all. Any part of a calendar year counts as a full year for this purpose, so a student who arrived in December still uses up one of the five years. Most F-1 students are therefore nonresident aliens for tax in their first years in the US.",
          "After the five years run out, your days start counting, and many long-term students become resident aliens. That changes the tax picture completely. A resident alien is taxed much like a US citizen, files Form 1040, and gives the broker a W-9. A nonresident alien files Form 1040-NR, files Form 8843 as an exempt individual while the exemption lasts, and gives the broker a W-8BEN instead.",
          "Get this step right before you open an account, because the broker will ask for the matching form. Your university's international student office can usually confirm which category you fall in, and a tax adviser is worth the cost if your history is complicated, for example if you studied in the US before, changed visa types, or spent years here already.",
        ],
      },
      {
        heading: "How dividends and capital gains are taxed",
        paragraphs: [
          "Dividends and capital gains are taxed in very different ways for a nonresident alien, and the split catches many new investors by surprise. Dividends from US companies are US-source income, taxed at a flat 30 percent, or at a lower rate if your home country has a tax treaty with the US. For many treaty countries the rate is 15 percent. Your broker withholds the tax before the money reaches you and reports it on Form 1042-S, so you usually never handle the payment yourself.",
          "Gains from selling shares are treated far more lightly. If you were in the United States for less than 183 days during the tax year, capital gains are generally exempt, unless they are connected with a US trade or business. A student who arrived in August and sold shares in December would normally owe no US tax on the gain. The exemption comes from the sourcing rules: a gain on personal property such as shares is generally sourced to the seller's country of residence, not to where the trade happened.",
          "The picture flips at 183 days of presence in the tax year. Your net gain from sales of capital assets, gains minus losses, is then taxed at 30 percent, or at a lower treaty rate. Note that this 183-day capital gains rule is a separate test from the 183-day substantial presence test, even though the number is the same. A student can be a nonresident alien for tax and still trip the capital gains rule by spending most of the year in the US.",
          "Federal tax is only half the picture. Some states tax investment income as well, and state rules do not follow the federal exemptions, so check the rules in the state where you live and study. And remember that your home country may tax the same income too. A treaty can reduce double taxation, but the US rules in this article are only the US side of the story.",
        ],
        subsections: [
          {
            heading: "The split at a glance",
            paragraphs: [
              "Dividends from US companies: taxed at 30 percent, or a lower treaty rate, withheld by your broker. Gains from selling shares, under 183 days in the US that year: generally exempt for a nonresident alien. Gains from selling shares, 183 days or more in the US that year: net gain taxed at 30 percent, or a lower treaty rate. Interest-related dividends and some short-term capital gain dividends from US mutual funds can also escape the 30 percent tax, and the fund says so in writing when that applies.",
            ],
          },
        ],
      },
      {
        heading: "Opening a brokerage account without an SSN",
        paragraphs: [
          "Every US broker has to collect a tax identification number before opening an account. If you have work authorisation, an on-campus job, curricular practical training or optional practical training, you can get a Social Security number, and that opens the door at almost every broker. Without work authorisation, the route is an Individual Taxpayer Identification Number, an ITIN, which you apply for from the IRS with Form W-7 and your passport. It takes several weeks, so start it early.",
          "As a nonresident alien you will also complete Form W-8BEN, which certifies your foreign status to the broker and claims any lower treaty withholding rate. The form is normally completed during the application, online or on paper, and it needs renewing every three years. A resident alien fills in a W-9 instead, so getting your tax status right first really does matter.",
          "Broker policies vary, and they change, so treat this as a starting point rather than a guarantee. Interactive Brokers is the most widely recommended option for students without an SSN. It accepts non-resident applicants with a passport and a W-8BEN, and its cash accounts have a zero minimum deposit. Fidelity accepts an ITIN in place of an SSN. Charles Schwab runs an international account for non-US residents, also on a W-8BEN. Robinhood and several other popular apps generally require an SSN, so they are usually out of reach until you have one.",
          "If an online application will not accept your ITIN, do not take that as a final answer. Call the broker or ask for a paper application, which often works when the web form does not. You will fund the account from a US bank account by ACH transfer, or by international wire transfer if your bank is abroad. Our guide to buying stocks with a debit card covers funding a brokerage account from a card, and the limits that come with it.",
        ],
      },
      {
        heading: "A simple way to start",
        paragraphs: [
          "Start small, with money you can afford to leave invested for a year or more. Tuition, rent and living costs come first, and the market can fall as well as rise, so money you need next semester should never be in shares. A broad ETF or index fund is the usual first step for a beginner, because one purchase spreads your money across hundreds of companies and needs little attention after that.",
          "Keep a record of every trade, every dividend and every form you file. Your broker will send a 1099 or a 1042-S each year, and you will need those numbers at tax time. File a tax return every year you have US income, even if you owe nothing, and file Form 8843 while you are an exempt individual. The forms are the proof that your investing was above board.",
          "Tell your broker your correct tax status and keep the W-8BEN current. If your status changes, after five years in the US for example, tell the broker and switch to the matching form. And if anything about your situation is unusual, a second visa, a previous stay, or income from your home country, ask your university's international office or a tax adviser before you trade. A short conversation now is cheaper than a tax or visa problem later.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need a Social Security number to invest as an international student?",
        a: "Not always. An SSN makes it easiest, and you can get one if you have work authorisation such as an on-campus job, CPT or OPT. Without one, apply for an ITIN from the IRS with Form W-7, or choose a broker that opens accounts for non-residents with a passport and a W-8BEN form, such as Interactive Brokers.",
      },
      {
        q: "Will investing affect my F-1 visa status?",
        a: "No, as long as it stays passive. Buying and holding shares for your own account is not employment, so it does not break the work limits on an F-1 visa. It becomes a risk only if trading turns into something that looks like a job, with frequent trades, long hours and trading as your main income, or if you start offering trading services to others.",
      },
      {
        q: "Do international students pay tax on stocks?",
        a: "It depends on the type of income and your tax status. As a nonresident alien, dividends from US companies are usually withheld at 30 percent, or a lower treaty rate. Gains from selling shares are generally exempt if you spent under 183 days in the US that year, and taxed at 30 percent on the net gain if you spent 183 days or more. File Form 1040-NR each year you have US investment income.",
      },
      {
        q: "Can I use Robinhood as an international student?",
        a: "Usually not without an SSN, because Robinhood's application generally requires one. Brokers with more flexible requirements for international students include Interactive Brokers, which accepts a passport and a W-8BEN, Fidelity, which accepts an ITIN, and Charles Schwab's international account. Check the broker's current requirements before applying, because policies change.",
      },
      {
        q: "What tax forms do international student investors need?",
        a: "Give your broker a W-8BEN if you are a nonresident alien, or a W-9 if you are a resident alien. Each year, file Form 8843 while you are an exempt individual, and file Form 1040-NR if you have US investment income. Your broker will send a 1042-S showing dividends and withholding, or a 1099 if you are a resident alien.",
      },
    ],
    sources: [
      { label: "IRS Publication 519 (2025), U.S. Tax Guide for Aliens", url: "https://www.irs.gov/publications/p519" },
      { label: "ISOA: Can International Students Invest in the U.S. Stock Market?", url: "https://www.isoa.org/blog/can-international-students-invest-in-the-us-stock-market" },
      { label: "LegalClarity: Can F1 Students Invest in Stocks? Rules and Taxes", url: "https://legalclarity.org/can-f1-students-invest-in-stocks-in-the-u-s/" },
      { label: "UC San Diego: Taxes, Residency for Tax Purposes", url: "https://blink.ucsd.edu/sponsor/hr/divisions-units/data/hr-payroll/foreign/visitors/residency.html" },
      { label: "ITIN.net: U.S. Stock Taxes for Nonresidents, Dividends vs Capital Gains", url: "https://www.itin.net/blog/us-stock-dividends-capital-gains-tax-nonresidents" },
    ],
    status: "published",
  },
  {
    slug: "stock-barcode-system",
    title: "Stock Barcode System: Labels, Scanners and Software Explained",
    excerpt:
      "A stock barcode system is labels, scanners, a printer and software working together. Here is what each part does and how to set one up without waste.",
    category: "stock-management",
    primaryKeyword: "stock barcode system",
    secondaryKeywords: ["barcode system for stock", "stock barcode scanner", "barcode labels for stock", "inventory barcode system"],
    publishedAt: "2026-12-11",
    updatedAt: "2026-12-11",
    readingMinutes: 10,
    image: "/images/stock-barcode-system.svg",
    imageAlt:
      "A warehouse shelf with barcode labels on boxes, a handheld scanner, and a label printer printing a fresh stock label",
    intro:
      "A stock barcode system is four parts working together: a code for each product or location, labels that carry the code, scanners that read them, and software that keeps the count. Most businesses do not need all of it on day one. Start with the codes and labels you already have, add scanning where stock moves most, and let the software record each move as it happens.",
    takeaways: [
      "A barcode is only a printed number. The system around it, the product record, the scan points and the routine, is what keeps the stock count right.",
      "Use the manufacturer barcode already on a product where you can. You only need your own codes for unlabelled stock, shelf locations, cases and items you make or pack yourself.",
      "For new scanners, a 2D handheld imager is the safe default. It reads ordinary barcodes, QR codes and codes on phone screens, where a 1D laser scanner cannot.",
      "Match the label to how long it must last. Direct thermal suits short-life shipping labels, while thermal transfer suits stock, bin and asset labels that stay in place.",
    ],
    sections: [
      {
        heading: "What a stock barcode system actually is",
        paragraphs: [
          "People often use the phrase to mean the scanner, or the software, but a working system has four parts. First, a code that stands for each product, and often for each shelf, bin or van as well. Second, a label that carries that code in a form a scanner can read. Third, a scanner, which may be a handheld device, a counter scanner or a phone camera. Fourth, software that holds the product record and updates the count every time a code is scanned.",
          "The barcode itself holds very little. As GS1 US puts it, a linear barcode such as a UPC is a pattern of lines and spaces representing a number, the Global Trade Item Number, or GTIN. The scanner reads the number, and the software looks the number up in its database to find the product name, price, location and quantity. That is why the same label can drive a till, a stock count and a reorder list at once: all three are reading the same number and asking the database a different question.",
          "This also explains where systems fail. A perfect label on the wrong box, a product record with the wrong code typed in, or a scan point that staff skip when they are busy will all put the count wrong, and no scanner can fix that. Our guide to barcode stock management software covers the software side in detail. This article covers the whole setup, hardware and labels included, so the parts match each other before you spend money.",
        ],
      },
      {
        heading: "The codes: use what is on the product first",
        paragraphs: [
          "Most packaged goods already carry a manufacturer barcode, usually a UPC-A in the United States and Canada or an EAN-13 in most other countries. If your software can record that number against the product, you may not need to label those items at all. Receiving, selling and counting can all scan the code that is already there. Relabelling everything is slow, and every new label is a chance to put the right code on the wrong product.",
          "You need your own codes for the gaps: loose or unlabelled stock, items you make, assemble or pack yourself, shelf and bin locations, cases and pallets, and individual items you track by serial number. For labels only your own team will scan, a simple internal code in Code 128, or a QR code where labels are small or phones do the scanning, is usually enough. Nobody outside the business needs to recognise those numbers, so there is nothing to register.",
          "Registering matters when the product leaves your building under your own brand and other shops or marketplaces must recognise it. That is where GS1 comes in. GS1 US licenses a single GTIN for $30 with no annual renewal fee, for businesses with only a few products, and a GS1 Company Prefix from $250 plus $50 a year for 10 numbers, rising with the number of products you need to identify. Each size, colour and pack count is a separate product and needs its own number, so count variants, not product lines, before choosing. Prices can change, so check the GS1 US page before you buy.",
        ],
        subsections: [
          {
            heading: "Which barcode type for which job",
            paragraphs: [
              "A short guide to the types you will meet. UPC-A and EAN-13 are the retail product codes, read at tills everywhere. Code 128 is the general purpose choice for internal stock, shelf and asset labels, because it holds letters and numbers in a compact label. GS1-128 is its structured cousin for cartons and pallets, where the label also carries batch numbers, dates or a pallet identity. QR codes and GS1 DataMatrix are 2D codes: they hold more data in a small square, read well from phone cameras, and suit small labels, serialised items and anything a customer might scan. ITF-14 appears on outer cases, including cases printed directly onto cardboard.",
            ],
          },
        ],
      },
      {
        heading: "Scanners: the choice that shapes the routine",
        paragraphs: [
          "The first decision is 1D or 2D. A 1D laser scanner reads ordinary barcodes and nothing else. It cannot read a QR code, and laser models cannot read codes shown on a phone or tablet screen. A 2D imager reads 1D barcodes as well as QR codes and DataMatrix, reads screens, and usually copes better with damaged or poorly printed labels. For a new purchase the price gap is small, so a 2D imager is the sensible default unless you are certain you will only ever scan retail barcodes.",
          "The second decision is how the scanner is held and connected. A corded handheld suits a till, a packing bench or a receiving desk where the operator stays in one place, and it needs no charging. A cordless handheld, connected by Bluetooth, suits stockrooms and warehouses where staff walk to the stock. A presentation scanner sits on the counter and reads items passed in front of it, which suits busy checkouts. Wearable ring scanners leave both hands free for picking and packing. A mobile computer, a rugged handheld with its own screen and apps, suits stock counts and picking where staff need to see quantities and locations, not just scan.",
          "Zebra's DS2200 series shows what a general purpose handheld looks like in practice: the DS2208 is corded, the DS2278 is the Bluetooth version, both are 2D imagers, and Zebra states a scanning range of about 0.5 to 14.5 inches with no need to line the scanner up with the barcode. The DS2278 can pair with a Bluetooth computer, tablet or phone, and charge from a cable or a presentation cradle that also allows hands-free scanning. You do not need that exact model. You need to check the same points on any model: code types read, range, corded or cordless, drop and dust protection for your building, and whether your software accepts it.",
          "Phones deserve an honest mention. A phone camera with your stock app is fine for light use, a small stockroom, a van, or a weekly count. It is slower than a dedicated scanner at a busy bench, it ties up a phone, and it struggles in poor light. Many businesses start with phones, prove the routine, then buy handheld scanners for the two or three places where scans happen all day. Our guide to truck stock inventory apps covers the phone-first route for field teams.",
        ],
      },
      {
        heading: "Labels and printers: match the label to its life",
        paragraphs: [
          "Label printing comes in two thermal types, and the difference is how long the label stays readable. Direct thermal printing darkens heat-sensitive label stock, with no ink or ribbon to load. It is simple and cheap to run, and it suits shipping labels, receipts and anything thrown away within weeks. Zebra warns that direct thermal labels are sensitive to heat, sunlight and rubbing, and are not used for lifetime identification, because overexposure can darken the label until the barcode cannot be read.",
          "Thermal transfer printing melts ink from a ribbon onto the label. With the right label material and ribbon matched together, Zebra describes the result as the most durable label available, resistant to heat and moisture, with an image that cannot be rubbed off. That is the right choice for stock labels, bin and shelf labels, asset tags and anything that goes outdoors, into a freezer or near chemicals. It costs more per label, because you buy ribbon as well as labels, and the ribbon and label material must suit each other.",
          "Size and placement matter as much as print type. A barcode needs clear space around it, a flat surface where possible, and print dark and sharp enough for the scanner at the distance staff will use. Put the human-readable code and product name on the label too, so a damaged label can still be typed in and replaced. Then test before you commit: print a small batch, stick labels on real stock in real places, and scan them with the actual scanners and phones your team will use, in the actual light of the stockroom.",
        ],
      },
      {
        heading: "Setting the system up, in a sensible order",
        paragraphs: [
          "Start with the product list, not the hardware. Clean up names, remove duplicates, and record the barcode number against each product, starting with the manufacturer codes already on your stock. Decide your own code pattern for unlabelled items and locations, and write it down so new products follow the same pattern. A tidy list is dull work, but every later step depends on it.",
          "Next, choose your scan points: the moments when stock changes. For most businesses that is goods arriving, stock moving to a shelf or another site, items picked or sold, and items written off or returned. Each scan point needs a scanner or phone within reach and a screen that makes the right action the easy action. If recording a move takes longer than the move itself, staff will batch it, guess it or skip it, and the count will drift.",
          "Then pilot it in one area. One aisle, one product range or one van, labelled and scanned properly for a few weeks, will show you the label sizes that peel, the codes that will not read, and the steps staff find slow, while the cost of fixing them is small. Count that area by hand at the start and again after a month. If the system count and the shelf agree more closely than before, roll the same pattern out to the rest of the stock. Our stock management section has related guides for pharmacies, grocery stores and spare parts, where the same system is set up around expiry dates, fast turnover or storeroom bins.",
        ],
      },
      {
        heading: "What it costs, and where people overspend",
        paragraphs: [
          "The honest answer is that cost follows scope. A small shop can start with phone scanning, a basic stock app and a roll of labels for very little. A warehouse with several scan points, cordless rugged scanners, a thermal transfer printer and location labels for every bin is a different budget. The parts to price are the software subscription, scanners for each scan point plus a spare, the printer, labels and ribbon as running costs, and GS1 numbers if you sell own-brand products through other retailers or marketplaces.",
          "The common overspends are easy to avoid. Buying rugged warehouse scanners for a quiet stockroom. Relabelling products that already carry a usable manufacturer barcode. Printing shelf labels in direct thermal, then reprinting them when they fade. And buying hardware before checking that the software reads the code types and connects to the scanner models you chose. Price the whole system on paper, pilot one area, and let the pilot tell you where the money earns its keep.",
        ],
      },
    ],
    faqs: [
      {
        q: "What do I need for a stock barcode system?",
        a: "Four parts: a code for each product and location, labels carrying those codes, scanners or phones to read them, and stock software that updates the count with each scan. Many businesses already have part of this, because packaged goods carry a manufacturer barcode and staff carry phones that can scan.",
      },
      {
        q: "Do I need to register barcodes with GS1 for my own stock?",
        a: "Not for internal use. Codes your own team scans, for stock, shelves and bins, can be your own numbers in Code 128 or QR form. GS1 registration matters when products under your brand must be recognised by other retailers or marketplaces. GS1 US licenses a single GTIN for $30 with no annual fee, and company prefixes from $250 plus $50 a year for 10 numbers.",
      },
      {
        q: "Should I buy a 1D or 2D barcode scanner?",
        a: "For most new purchases, buy a 2D imager. It reads ordinary 1D barcodes, QR codes and DataMatrix, reads codes on phone screens, and handles damaged labels better. A 1D laser scanner is cheaper but reads only linear barcodes and cannot read screens, which limits you later.",
      },
      {
        q: "Can staff use phones instead of barcode scanners?",
        a: "Yes, for light use. A phone camera with a stock app suits a small stockroom, a van or a weekly count. At a busy till, packing bench or receiving door, a dedicated handheld scanner is faster, works in poorer light and does not tie up a phone.",
      },
      {
        q: "Direct thermal or thermal transfer labels for stock?",
        a: "Thermal transfer for stock, bin and asset labels that must stay readable for months or years, or face heat, moisture, sunlight or chemicals. Direct thermal suits short-life labels such as shipping labels and receipts, because heat and light can darken it until the barcode will not scan.",
      },
    ],
    sources: [
      { label: "GS1 US: Create a Barcode, GTINs and Company Prefix pricing", url: "https://www.gs1us.org/upcs-barcodes-prefixes/create-a-barcode" },
      { label: "GS1: Ten Steps to GS1 Barcode Implementation", url: "https://www.gs1.org/sites/default/files/ten_steps_to_barcode_implementation.pdf" },
      { label: "Zebra: DS2200 Series Handheld Imagers specification sheet", url: "https://www.zebra.com/gb/en/products/spec-sheets/scanners/general-purpose-scanners/handheld/ds2200-series.html" },
      { label: "Zebra: Direct Thermal vs Thermal Transfer Printing", url: "https://www.zebra.com/ap/en/resource-library/faq/difference-between-direct-thermal-and-thermal-transfer-printing.html" },
    ],
    status: "published",
  },
  {
    slug: "canadian-stock-brokers-for-non-residents",
    title: "Canadian Stock Brokers for Non-Residents: Who Will Open an Account?",
    excerpt:
      "Most Canadian brokers want Canadian residents. Questrade may open a margin account for some non-residents, and international brokers reach the TSX from abroad.",
    category: "investing",
    primaryKeyword: "canadian stock brokers for non residents",
    secondaryKeywords: ["can non-residents open a brokerage account in canada", "questrade non-resident account", "buy canadian stocks from outside canada", "canadian brokerage account non-resident tax"],
    publishedAt: "2026-12-12",
    updatedAt: "2026-12-12",
    readingMinutes: 11,
    image: "/images/canadian-stock-brokers-for-non-residents.svg",
    imageAlt:
      "A Canadian flag beside a Toronto skyline, a passport, and a stock chart showing Canadian shares bought from abroad",
    intro:
      "Most Canadian stock brokers are built for people who live in Canada, so a non-resident often hits a residency wall before reaching any fees or features. There are still workable routes. Questrade says international residents can in most cases open a margin account only, while a large international broker can usually give you Toronto Stock Exchange access from your home country. Which route fits depends on where you live now, whether you used to live in Canada, and whether you need Canadian registered accounts.",
    takeaways: [
      "Wealthsimple is clear that it is not licensed to hold accounts for people living outside Canada, including Canadian citizens living abroad, and it requires a valid Social Insurance Number.",
      "Questrade is the main Canadian exception worth checking. International residents can in most cases open a margin account only, and US residents in most cases cannot open an account at all, apart from possible exemptions for Canadian expats with an active RRSP.",
      "If you simply want Canadian shares, an international broker that accepts your country of residence and offers Toronto Stock Exchange and TSX Venture trading is often the simpler route.",
      "Canadian dividends paid to a non-resident face 25 percent Part XIII withholding tax before any treaty reduction, so your tax residence and the broker paperwork matter as much as the account itself.",
    ],
    sections: [
      {
        heading: "Start with residency, not with fees",
        paragraphs: [
          "Search results for Canadian brokers usually rank commissions, apps and account types. For a non-resident, none of that matters until the broker confirms it can legally hold an account for someone with your address and tax residence. Canadian investment dealers are regulated in Canada, and many are only set up to serve clients in Canadian provinces and territories. A Canadian passport does not fix that. Citizenship and residency are different tests, and brokers generally apply the residency one.",
          "Wealthsimple states the position plainly. To open an account you must live in Canada as a Canadian citizen or with a valid Canadian visa, meet the age rule for your province or territory, and have a valid Social Insurance Number. It also says it is not licensed to hold accounts for individuals living outside Canada, including Canadian citizens living abroad. If you already hold an account there and move abroad, tell the firm and expect the account to be updated or closed rather than quietly carried on.",
          "Bank-owned brokers and other Canadian platforms follow the same broad pattern, even when their pages talk to newcomers, students and foreign workers. Those offers are for people who now live in Canada, usually with a work permit, study permit or permanent residence and a Social Insurance Number. They are not an invitation to open an account from another country with a foreign address. Read the eligibility page, not the marketing headline, and ask the broker in writing if your country is not named.",
        ],
      },
      {
        heading: "Questrade: the Canadian broker that may take non-residents",
        paragraphs: [
          "Questrade publishes more detail than most Canadian brokers, and it is the first Canadian name a non-resident should check. Its account guidance says international residents, in most cases, are only able to open margin accounts. Special exemptions may apply for Canadian expats, or active military personnel with active RRSP accounts. That is a narrow door, not a general welcome, and margin is a borrowing account, so you should understand margin interest and the risk of a margin call even if you never plan to borrow.",
          "US residents face a harder line. Questrade says US residents, in most cases, are unable to open Questrade accounts, with special exemptions that may apply for Canadian expats with active RRSP accounts. So a Canadian who has moved to the United States should not assume a new Questrade account is available. An existing account, an existing RRSP and a move to a third country are each different cases, and the firm decides them on its own rules.",
          "The paperwork is the practical hurdle. For non-residents with a foreign permanent address, Questrade asks for valid identification and, if available, a financial document from a Canadian financial institution. That document must be dated within the last three months, match the account name exactly, show a visible account number or other unique identifier, and not be an investment account. A chequing or savings statement, a credit card statement, or a loan or mortgage statement with recent activity can work. If you cannot provide a Canadian financial document, Questrade says your passport will need to be attested by one of its agency lawyers around the world, and that agent may charge a fee paid directly to the agent.",
          "Identification rules are strict as well. Foreign passports are accepted, while foreign driver licences and foreign identity cards are not accepted on their own unless reviewed and attested by an authorised agent in the country where the ID was issued. Before you spend time on an application, contact the new accounts team with your country of residence, citizenship, tax residence and account type, and ask whether you are eligible at all. A short written answer saves a long failed application.",
        ],
      },
      {
        heading: "The international broker route to Canadian shares",
        paragraphs: [
          "Many non-residents do not need a Canadian broker. They need Canadian shares. A large international broker that accepts residents of your country and offers Canadian market access can buy Toronto Stock Exchange and TSX Venture listings without a Canadian address. Interactive Brokers is the usual example. It says it accepts applications from citizens and residents of most countries, apart from sanctioned or higher-risk places, and the Interactive Brokers company that carries your account is generally based on your country of legal residency. That means a non-resident of Canada is normally served by another Interactive Brokers company, not by Interactive Brokers Canada.",
          "Check the market list before you apply. You want the Toronto Stock Exchange for large Canadian companies, TSX Venture if you buy smaller resource and early-stage companies, and Canadian dollar cash handling so you are not forced into a currency conversion on every trade. Interactive Brokers also confirms trading on the TSX Venture Exchange. Market data can cost extra, and delayed quotes may be enough for a long-term investor, but confirm what you will see before you place orders.",
          "There is a second shortcut for large companies. Many major Canadian banks, railways, energy companies and miners also list in the United States, so a broker with US market access may already reach them. The trade-off is currency and tax paperwork. A US listing is priced in US dollars, dividends may pass through US withholding rules, and the share class may not be identical in every detail. For a company listed only in Toronto, or for a Canadian ETF, you still need proper Canadian market access.",
          "Protection also changes with the route. A Canadian investment dealer sits inside Canadian regulation, with the Canadian Investment Regulatory Organization and the Canadian Investor Protection Fund in the background. An account with a broker in your home country sits under that country's regulator and compensation scheme instead. Neither is automatically better. Read which legal company holds your account, where cash and securities are held, and what compensation applies if the firm fails. Our investing section covers account basics, and the guide for international students shows how residency and tax status can pull in different directions.",
        ],
      },
      {
        heading: "Registered accounts are the hard limit",
        paragraphs: [
          "The accounts non-residents ask about most are usually the ones they cannot use in the normal way. A TFSA, RRSP, FHSA and RESP are Canadian tax accounts. They are built around Canadian residence, Canadian tax reporting and a Social Insurance Number. A foreign broker cannot offer them, and a Canadian broker that accepts a non-resident margin account is not thereby offering you a new TFSA or FHSA.",
          "If you already have a TFSA and become a non-resident, the Canada Revenue Agency says you may keep the existing TFSA and withdraw funds without Canadian tax on the withdrawal. The trap is putting money back in. Only residents of Canada may contribute to a TFSA tax-free, and a contribution made while you are a non-resident is subject to a 1 percent tax for each month it remains in the account, with a possible extra 1 percent monthly tax if it also exceeds your contribution room. You also do not build new contribution room for a year in which you are a non-resident for the whole year.",
          "An RRSP needs separate advice. Canadians who move abroad often keep an existing RRSP in Canada, and some brokers support that, which is why Questrade mentions expats with active RRSP accounts. But contributions, withdrawals, withholding tax and recognition in your new country all depend on the treaty and on local rules. In the United States, for example, treaty treatment and reporting have their own conditions. Do not collapse, contribute to or move a registered account on the strength of a broker marketing page. Get cross-border tax advice first, especially before a move.",
        ],
      },
      {
        heading: "Tax on dividends, gains and paperwork",
        paragraphs: [
          "Canada taxes many investment payments to non-residents at source. Part XIII tax is a withholding tax on certain amounts paid or credited to non-residents, and the standard rate is 25 percent. Dividends from a Canadian corporation are the common example for a stock investor. A tax treaty between Canada and your country of residence often reduces the rate, commonly to 15 percent for a portfolio investor, but the reduction is not automatic. The payer or broker needs recent and sufficient information showing that you are the beneficial owner, resident in the treaty country and eligible for treaty benefits.",
          "Form NR301 is the declaration an individual non-resident uses for that purpose, with NR302 for partnerships and NR303 for hybrid entities. The Canada Revenue Agency notes that these forms are not prescribed forms, and equivalent information can be accepted, but the information still has to be there before a reduced rate is applied. If the paperwork is missing, expect 25 percent to be withheld and a refund claim to be your problem later. Keep the NR4 slip or other tax slip the broker issues, because your home country will usually want proof of Canadian tax withheld when you claim a foreign tax credit.",
          "Capital gains are different. A non-resident is generally taxed in Canada on taxable Canadian property, a defined category that is narrower than every Canadian share. Ordinary listed shares held by a small portfolio investor usually fall outside it, while Canadian real property, certain unlisted shares and large holdings in companies whose value comes mainly from Canadian real or resource property can fall inside it. Your home country may still tax the gain in full. Keep purchase records, sale records and exchange rates, because a foreign broker may not produce the exact slips your tax return needs.",
          "Currency is part of the return as well. A Canadian share can rise in Canadian dollars and still disappoint in your home currency. Decide whether you will hold Canadian dollars in the account, convert before each trade, or accept the broker conversion spread. Small conversion costs are easy to ignore and hard to recover. For a long-term holder, a clean currency routine matters more than saving a small commission.",
        ],
      },
      {
        heading: "A practical order to apply in",
        paragraphs: [
          "First, write down your position in one line: country of residence, tax residence, citizenship, whether you have a Social Insurance Number, whether you already hold Canadian accounts, and whether you want a taxable account or a registered one. That one line decides most of the answer. Then check Questrade if you want a Canadian broker and can accept a margin account, and check an international broker that serves your country if you mainly want Toronto-listed shares. If you live in the United States, start from the assumption that new Canadian accounts will be difficult and ask about expat exemptions directly.",
          "Second, confirm the details that cost money later: account fees for non-residents, transfer-out fees, currency conversion spreads, market data charges, minimums, and how you withdraw cash to a bank in your country. Some Canadian brokers list a separate non-resident account fee, so do not rely on a headline commission. Ask how tax slips are delivered, which withholding rate will be applied to Canadian dividends, and what form the broker needs from you to apply a treaty rate.",
          "Third, keep the account honest. Use your real residential address and tax residence, update the broker when you move, and never borrow a Canadian address to pass an eligibility check. A broker that discovers a false residency claim can restrict or close the account, and a forced transfer at a bad time is worse than a refusal at the start. If your situation involves a move, a US person status, a large RRSP or a company account, take advice before you apply. The right broker is the one that can hold your account openly, in your own name, from the country where you actually live.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can a non-resident open a brokerage account in Canada?",
        a: "Sometimes, but the choice is narrow. Most Canadian brokers serve people who live in Canada. Questrade says international residents can in most cases open a margin account only, with extra identification and financial document checks. US residents in most cases cannot open a Questrade account, apart from possible exemptions for Canadian expats with an active RRSP. Always confirm eligibility for your country before applying.",
      },
      {
        q: "Can I use Wealthsimple if I live outside Canada?",
        a: "No. Wealthsimple says you must live in Canada to open an account, with a valid Social Insurance Number, and that it is not licensed to hold accounts for individuals living outside Canada, including Canadian citizens living abroad.",
      },
      {
        q: "How can I buy Canadian stocks from another country?",
        a: "Use a broker that accepts residents of your country and offers Toronto Stock Exchange and TSX Venture access, such as an international broker, or buy the US listing of a large Canadian company if one exists. Check Canadian dollar handling, market data costs and dividend withholding before you trade.",
      },
      {
        q: "Can a non-resident open a TFSA or RRSP in Canada?",
        a: "Do not plan on it. TFSAs, RRSPs and similar accounts are Canadian tax accounts built for Canadian residents. If you already have a TFSA and become a non-resident, you may keep it and withdraw without Canadian tax, but contributions while non-resident face a 1 percent tax for each month they stay in the account. Existing RRSPs need treaty and tax advice before you contribute, withdraw or move them.",
      },
      {
        q: "How much tax is withheld on Canadian dividends for non-residents?",
        a: "The standard Part XIII withholding rate is 25 percent. A tax treaty often reduces it, commonly to 15 percent for a portfolio investor, but the broker or payer needs information proving beneficial ownership, treaty residence and eligibility, often through Form NR301 or equivalent information. Without that paperwork, expect the full 25 percent to be withheld.",
      },
    ],
    sources: [
      { label: "Questrade: Photo ID, non-residents and ID requirements", url: "https://www.questrade.com/learning/using-questrade/photo-id" },
      { label: "Wealthsimple: Eligibility requirements to open an account", url: "https://help.wealthsimple.com/hc/en-ca/articles/4404721755287-Eligibility-requirements-to-open-an-account-with-Wealthsimple" },
      { label: "Interactive Brokers: Assistance with application, applicants by country", url: "https://www.interactivebrokers.com/support/faq/articles/28216814" },
      { label: "Canada Revenue Agency: Part XIII tax, treaty benefits and forms NR301, NR302 and NR303", url: "https://www.canada.ca/en/revenue-agency/services/forms-publications/pending-updates-ic76-12-applicable-rate-part-xiii-tax-on-amounts-paid-credited-persons-countries-which-canada-a-tax-convention-related-forms-nr301.html" },
      { label: "Canada Revenue Agency: How non-residency affects your TFSA", url: "https://www.canada.ca/en/revenue-agency/services/tax/individuals/topics/tax-free-savings-account/non-resident.html" },
    ],
    status: "published",
  },
  {
    slug: "stock-labeling",
    title: "Stock Labeling: Label Types, Materials, Printers and Placement",
    excerpt:
      "Stock labeling works when the label type, material, adhesive and printer match the job. Here is how to choose stock labels that stay readable.",
    category: "stock-management",
    primaryKeyword: "stock labeling",
    secondaryKeywords: ["stock labelling", "stock label", "inventory stock labels", "shelf and bin labels"],
    publishedAt: "2026-12-13",
    updatedAt: "2026-12-13",
    readingMinutes: 10,
    image: "/images/stock-labeling.svg",
    imageAlt:
      "Warehouse bins and boxes with stock labels showing product names and barcodes, beside a roll of blank labels",
    intro:
      "Stock labeling is the practice of putting a clear, durable label on every product, box, shelf and bin so staff can identify stock at a glance and scan it without guessing. The label itself is simple. Getting it right means matching four things to the job: what the label says, the material it is printed on, the adhesive that holds it, and the printer that produces it. A label that fades, peels or will not scan costs more than a better label would have.",
    takeaways: [
      "Label the location as well as the product. A shelf or bin label that never moves is often worth more than a fresh label on every item.",
      "Paper labels suit dry, indoor, short-life jobs. Polyester and other plastic films suit moisture, chemicals, cold stores and labels that must last for years.",
      "Permanent adhesive is for labels that should stay put. Removable adhesive suits pricing, temporary bins and anything that changes often.",
      "Print method decides label life. Direct thermal suits short-life labels, while thermal transfer with a matched ribbon and material suits long-life stock, bin and asset labels.",
    ],
    sections: [
      {
        heading: "What stock labeling covers",
        paragraphs: [
          "Stock labeling, spelled stock labelling in the UK, covers every label a business puts on its physical stock and the places that stock lives. That includes product labels on individual items, case and carton labels, shelf edge and bin labels, location labels on racking, asset tags on equipment, and temporary labels for counts, quarantine areas and goods awaiting inspection. Each one answers a simple question for the person standing in front of it: what is this, where does it belong, and what should happen to it next.",
          "Good labeling is quiet infrastructure. It shortens picking time because staff stop reading handwriting and opening boxes to check contents. It makes stock counts faster and more accurate, because each item and location can be identified the same way by every person. It also protects the count in your software. Our guide to barcode stock management software explains the software side, and the stock barcode system guide covers scanners and codes. This article stays with the labels themselves, because they are the part staff touch every day.",
          "Start by listing the jobs your labels do, not by shopping for a printer. A small shop may need shelf labels and price labels only. A warehouse may need location labels on every rack position, case labels at goods in, and pallet labels at dispatch. A workshop may need bin labels that survive oil and dust. The list decides the sizes, materials and quantities, and it stops you buying one label type and forcing it into every job.",
        ],
      },
      {
        heading: "The main types of stock label",
        paragraphs: [
          "Product labels identify the item itself. They carry the product name, your stock code, and usually a barcode or QR code. Use the manufacturer barcode already printed on packaged goods where you can, and print your own product label only for unlabelled stock, items you make or pack, and products where the original code is damaged or hidden. Every extra label is labour, and a label put on the wrong product is worse than no label at all.",
          "Shelf and bin labels identify the location, and they earn their keep because they do not move. A clear location label lets a new starter find stock, lets pickers confirm they are at the right bin before they scan, and shows at once when something has been put back in the wrong place. Keep the location code large, add the product name in smaller text if the bin holds one product, and use a barcode so the location can be scanned during counts and putaway.",
          "Case, carton and pallet labels identify a group of items moving together. They usually carry the product, quantity, batch or expiry date where that matters, and a code the receiving team can scan without opening the box. Asset labels identify equipment, tools and returnable containers rather than stock for sale. Temporary labels cover the short jobs: count tags, price changes, quarantine, returns awaiting a decision, and boxes in transit between sites. Temporary labels should look temporary, in a different colour or size, so nobody treats a count tag as a permanent record.",
        ],
        subsections: [
          {
            heading: "What to print on a stock label",
            paragraphs: [
              "Keep it short and consistent. A product label needs the product name, stock code, and barcode, with size, colour or variant where products look alike. A location label needs the location code first and largest. Add batch, expiry or serial numbers only where staff act on them. Print the human-readable code under every barcode, so a damaged label can still be typed in and replaced. GS1 makes the same point in its barcode implementation guide: the text under the symbol is the backup when the barcode itself is damaged or poor quality. Colour can help, for example one colour per zone or product family, but colour should support the text, never replace it, because colours fade and not every member of staff sees colour the same way.",
            ],
          },
        ],
      },
      {
        heading: "Label materials: paper, polyester and other films",
        paragraphs: [
          "Material decides where a label can live. Brady, which makes industrial labels, puts it plainly in its label material guide: paper labels are cost-effective and suit indoor use and temporary labeling, while polyester labels resist moisture and chemicals and suit product labeling and outdoor settings. Polypropylene balances durability and cost and resists water and chemicals, and vinyl is flexible, resists moisture, and adheres well to curved surfaces. Those four materials cover most stock labeling jobs.",
          "Paper is the right default for dry indoor stock that turns over quickly: carton labels, shelf labels in a clean stockroom, and labels on packaging that leaves the building. It is cheap, prints well, and is easy to write on. Its limits are water, grease, tearing and time. A paper bin label in a damp warehouse, a cold store or a workshop will curl, stain and become unreadable, and reprinting it three times costs more than one film label.",
          "Choose a plastic film when the label must last or the conditions are hard. Polyester suits asset tags, equipment labels, outdoor stock and anything exposed to moisture or cleaning chemicals. Polypropylene suits bottles, jars and packaging that gets wet. Vinyl suits curved surfaces and signage. Avery makes the same split in its material comparison for sheet labels: plain matt paper for everyday labels, waterproof plastic for bottles, jars and outdoor use, and heavy duty waterproof film for tools and equipment in tougher environments. Match the material to the worst week the label will face, not the average day.",
        ],
      },
      {
        heading: "Adhesive: permanent, removable and the surface underneath",
        paragraphs: [
          "Adhesive is where labels quietly fail. Permanent adhesive creates a strong, lasting bond and suits shelf, bin, asset and product labels that should stay in place for months or years. Brady notes that permanent adhesives resist chemicals, water and solvents and hold up through temperature extremes and washdowns. Removable adhesive holds securely, then peels away cleanly without residue, which suits pricing labels, temporary bins, seasonal locations and anything that changes often. It is designed for stable indoor conditions, not extremes.",
          "The surface matters as much as the adhesive type. Labels stick best to clean, dry, flat, smooth surfaces. Dust, oil, frost, textured plastic and powder-coated metal all weaken the bond, and some plastics, such as polypropylene storage boxes, are hard for ordinary adhesives to grip. Curved surfaces need a flexible material and a label small enough not to lift at the edges. In a freezer, check whether the label and adhesive are rated to be applied cold, or whether they must be applied at room temperature and then chilled. Those are different products, and the wrong one peels off in the first week.",
          "Test before you commit to a roll of thousands. Apply sample labels to the real boxes, bins and shelves, in the real building, and leave them for a week or two. Check the edges, try to scan them, and try to remove one if it is meant to come off. A short test with the actual surface and temperature tells you more than any product description.",
        ],
      },
      {
        heading: "Printers: sheet labels, roll labels and thermal printing",
        paragraphs: [
          "There are two broad ways to print stock labels. Sheet labels go through an office laser or inkjet printer, a page at a time. They suit small quantities, shelf labels printed in batches, and businesses that already own a printer. The catch is matching material to printer. Avery's comparison table shows why: some materials are laser only, some inkjet only, and waterproof and heavy duty films are made for one printer type or the other. The wrong pairing gives smudged print, labels peeling inside the printer, or a jam that wastes the sheet.",
          "Roll labels go through a dedicated label printer, one label at a time, which suits goods in, packing benches and anywhere labels are printed as stock moves. Most roll printers are thermal. Direct thermal printing darkens heat-sensitive label stock with no ink or ribbon, so it is simple and cheap to run. Zebra warns that direct thermal labels are sensitive to heat, sunlight and rubbing, and are not used for lifetime identification, because overexposure can darken the label until the barcode cannot be read. That makes direct thermal right for shipping labels and short-life carton labels, and wrong for bin and asset labels.",
          "Thermal transfer printing melts ink from a ribbon onto the label. With the label material and ribbon matched together, Zebra describes the result as the most durable label available, resistant to heat and moisture, with an image that cannot be rubbed off. It costs more per label because you buy ribbon as well as labels, and the ribbon must suit the material. For stock, shelf, bin and asset labels that must stay readable for years, it is usually the right choice. Whichever route you choose, print a test batch and scan every label type with the scanners and phones your team actually uses, in the light of the actual stockroom.",
        ],
      },
      {
        heading: "Size, placement and keeping labels readable",
        paragraphs: [
          "Size follows reading distance. A bin label read at arm's length can be small. A rack location label read from the floor, or from a forklift, needs large text and a barcode big enough to scan at that distance. Leave clear space around the barcode, keep it on a flat area away from folds, seams and box edges, and print dark bars on a light background. A barcode squeezed against a border or wrapped around a corner is a barcode staff will type in by hand, and hand typing is where errors enter.",
          "Placement should be boring and consistent. Same corner of every box, same position on every bin, same height on every rack upright. Consistency is what lets staff scan without hunting, and it makes a missing or damaged label obvious. Clean the surface before applying, press the label down firmly from the centre out, and avoid covering vents, seams, expiry dates or the manufacturer barcode you still rely on. Where an old label carries wrong information, remove it or cover it fully with an opaque label. Two barcodes on one box will eventually be scanned in the wrong order.",
          "Finally, treat labeling as maintenance, not a one-off project. Keep spare labels and ribbon where the work happens, replace damaged labels during counts rather than noting them for later, and review label types when you change packaging, bins or buildings. Our stock management section has related guides on barcode systems, spare parts bins and pharmacy and grocery stock, where the same labeling rules apply around expiry dates, fast turnover and small parts. A label that is easy to read, hard to peel and quick to replace will quietly keep your stock count honest.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is stock labeling?",
        a: "Stock labeling is putting clear, durable labels on products, boxes, shelves and bins so staff can identify stock quickly and scan it accurately. It covers product labels, shelf and bin labels, location labels, case and pallet labels, asset tags and temporary labels for counts or quarantine. It is spelled stock labelling in the UK.",
      },
      {
        q: "What should a stock label include?",
        a: "The product name, your stock code and a barcode for product labels, and the location code in large text for shelf and bin labels. Add size, variant, batch or expiry date only where staff act on it. Always print the human-readable code under the barcode so a damaged label can be typed in and replaced.",
      },
      {
        q: "Paper or polyester labels for stock?",
        a: "Paper suits dry, indoor, short-life jobs such as carton labels and clean stockroom shelf labels, and it is the cheapest option. Polyester and other plastic films suit moisture, chemicals, cold stores, outdoor stock and labels that must last for years, such as bin, asset and equipment labels.",
      },
      {
        q: "Permanent or removable adhesive?",
        a: "Permanent adhesive for labels that should stay put, such as shelf, bin, asset and long-life product labels. Removable adhesive for pricing, temporary bins and locations that change often, because it peels away cleanly without residue. Removable labels suit stable indoor conditions rather than heat, cold or washdowns.",
      },
      {
        q: "Which printer is best for stock labels?",
        a: "Sheet labels through a laser or inkjet printer suit small batches, as long as the material matches the printer type. A roll label printer suits labels printed as stock moves. Direct thermal suits short-life labels such as shipping labels, while thermal transfer with a matched ribbon suits long-life stock, bin and asset labels.",
      },
    ],
    sources: [
      { label: "Brady: Label Material Types, Guide to Choosing the Proper One", url: "https://www.bradyid.com/labels/label-material-guide" },
      { label: "Zebra: Direct Thermal vs Thermal Transfer Printing", url: "https://www.zebra.com/ap/en/resource-library/faq/difference-between-direct-thermal-and-thermal-transfer-printing.html" },
      { label: "Avery: Blank Labels and Label Material Comparison Guide", url: "https://www.avery.co.uk/blank-labels" },
      { label: "GS1: Ten Steps to GS1 Barcode Implementation", url: "https://www.gs1.org/sites/default/files/ten_steps_to_barcode_implementation.pdf" },
    ],
    status: "published",
  },
  {
    slug: "ubisoft-stock-where-to-buy",
    title: "Ubisoft Stock: Where to Buy It in the US and Europe",
    excerpt:
      "Ubisoft stock trades in Paris as UBI. US buyers can use a broker with Euronext access, or the thinner OTC lines UBSFF and UBSFY.",
    category: "stocks",
    primaryKeyword: "ubisoft stock where to buy",
    secondaryKeywords: ["ubisoft stock ticker", "ubi euronext paris", "ubsff ubsfy otc", "how to buy ubisoft shares from the us"],
    publishedAt: "2026-12-14",
    updatedAt: "2026-12-14",
    readingMinutes: 9,
    image: "/images/ubisoft-stock-where-to-buy.svg",
    imageAlt:
      "A game controller beside a Paris skyline and a stock chart, showing Ubisoft shares bought through Euronext Paris or a US OTC line",
    intro:
      "Ubisoft stock is listed in Paris, not in New York. The main listing is Ubisoft Entertainment on Euronext Paris under the ticker UBI, priced in euros, with ISIN FR0000054470. If you are in the United States, you generally have two routes: buy the Paris line through a broker that offers Euronext access, or buy one of the US over-the-counter lines, UBSFF or UBSFY, through a US broker that allows OTC trading. The Paris line is where most trading happens, so it is usually the cleaner price to judge the others against.",
    takeaways: [
      "Ubisoft Entertainment trades on Euronext Paris as UBI, in euros, under ISIN FR0000054470. Data sites often show it as UBI.PA.",
      "A broker with Euronext Paris access lets you buy the main Paris line directly. Interactive Brokers is one example, and it notes that delayed French market data is free when available and you can still trade without a real-time subscription.",
      "In the US, UBSFF is the OTC line for the foreign ordinary shares and UBSFY is an unsponsored ADR line. Both can be far less liquid than Paris, with wider spreads, so check the live bid and ask before ordering.",
      "An ADR is not the same as the Paris share. The SEC notes that an ADR may represent a fraction of a share or several shares, and depositary banks charge custody fees, so check the ratio and fees for UBSFY before you compare its price with UBI.",
    ],
    sections: [
      {
        heading: "The listing to look for: UBI on Euronext Paris",
        paragraphs: [
          "Ubisoft Entertainment SA is the French video game company behind Assassin's Creed, Far Cry, Just Dance, Rainbow Six and The Division. Its shares trade on Euronext Paris, the main French stock exchange, under the symbol UBI. Euronext lists the security under ISIN FR0000054470, and Ubisoft's own announcements carry the same identifiers: Euronext Paris, symbol UBI, ISIN FR0000054470. If a quote site shows UBI.PA, the PA suffix simply marks the Paris listing.",
          "That ISIN is the most useful check you have. Tickers repeat across countries and data feeds, but an ISIN identifies one security. When you search inside a broker app, confirm the result shows Ubisoft Entertainment, Euronext Paris, euros, and ISIN FR0000054470 before you place an order. It takes a few seconds and prevents the common mistake of buying a similarly named fund, a bond, or a line on a different exchange with thin trading.",
          "Ubisoft is a real operating company with real scale, and also a company under financial pressure. In its 9 December 2026 announcement, Ubisoft said it generated net bookings of 1.53 billion euros in the 2025-26 fiscal year. The same announcement described a 448 million euro investment from Tencent, aimed at strengthening liquidity and addressing upcoming debt maturities, with completion expected in the coming months subject to regulatory review. None of that tells you whether the shares are cheap or dear. It does tell you to read the latest results and announcements on the Euronext page before treating this as a simple games story. Our stocks section covers how to check listings like this one, and the same habit applies here: start with the exchange page, not a social media post.",
        ],
      },
      {
        heading: "Route one: buy the Paris line through a broker with Euronext access",
        paragraphs: [
          "The direct route is a brokerage account that lets you trade on Euronext Paris. Many large international brokers offer this, and some US brokers offer foreign market access on request or through a specific international trading feature. Interactive Brokers is the example most often used for this kind of purchase. Its help pages confirm that French stocks sit under the Euronext market data subscription, and that if you do not subscribe to real-time data, you receive free delayed data when available and can still trade. In plain terms, you may need to enable French or Euronext trading permissions in your account settings, but you do not always need a paid data package to place an order.",
          "Expect to deal in euros. You will either convert dollars to euros in the account first, or the broker will convert for you at its exchange rate and possibly a conversion fee. Holding euros in the account makes the cost clearer, because you can see the rate you got and keep sale proceeds in euros if you plan to buy European shares again. Either way, currency is part of your return. Ubisoft can rise in euros and still disappoint in dollars if the euro weakens, and the reverse is also true.",
          "Order type matters more on a foreign line than on a large US stock. Paris trading hours run on Central European time, so the market is open in the US morning and closed by the US afternoon. A market order placed while Paris is closed can fill at the next open, after overnight news. A limit order, where you set the highest price in euros you are willing to pay, gives you control over that risk. Check the commission for Euronext trades, any minimum fee, and any foreign settlement or custody charge, because a small order can carry costs that look large as a percentage.",
        ],
      },
      {
        heading: "Route two: the US OTC lines, UBSFF and UBSFY",
        paragraphs: [
          "If your US broker does not offer Euronext access, you may still see Ubisoft quoted in dollars over the counter. Two symbols come up. UBSFF is the OTC line linked to the foreign ordinary shares, so its price should track the Paris share converted into dollars. UBSFY is an American depositary receipt, or ADR, line. Quote sites describe UBSFY as an unsponsored ADR, which means a depositary bank set it up without a formal agreement with Ubisoft. Neither line trades on the New York Stock Exchange or Nasdaq, and some US brokers restrict or charge extra for OTC orders, so the symbol appearing in a search does not guarantee your account can buy it.",
          "The ADR point needs care. The SEC explains that an ADR is a security representing shares of a non-US company held by a US depositary bank, and that an ADR may represent the underlying shares one for one, or a fraction of a share, or several shares. That is why the UBSFY price can look far lower than the Paris price without being a bargain. The ratio is different. Depositary banks also charge custody fees, sometimes called depositary services fees, for holding the shares and handling registration, dividends and recordkeeping. Before comparing prices, check the ratio and fees your broker shows for UBSFY, and compare like with like against UBI in euros converted at the current exchange rate.",
          "Liquidity is the other catch. OTC lines in foreign shares often trade in small volume, with a wide gap between the bid price buyers offer and the ask price sellers want. A quote that looks close to the Paris price can still fill poorly if you use a market order. If you use the OTC route, look at the live bid and ask, check recent volume, and use a limit order. If the spread is wide, the Paris route through a broker with Euronext access may cost less overall even after currency conversion. This is general information about how the routes work, not a recommendation to buy Ubisoft shares by any route.",
        ],
      },
      {
        heading: "A simple order of checks before you buy",
        paragraphs: [
          "First, decide which line you are buying and write down its identifiers: UBI on Euronext Paris with ISIN FR0000054470, or UBSFF, or UBSFY in the US OTC market. Second, confirm your broker can actually trade that line from your account type, and ask what commission, currency conversion cost, OTC fee or ADR custody fee applies. Third, check the live quote in the right currency and, for the OTC lines, the spread and recent volume. Fourth, read the latest Ubisoft announcement on Euronext, including results and any financing news, so you know what has changed since the last headline you saw.",
          "Tax and account type deserve a short check as well. Shares bought in Paris are held under French market rules, and any future dividend could face French withholding tax before it reaches you, with treaty relief depending on your country and paperwork. In a US retirement account, foreign shares and OTC lines may be limited by the broker even where a taxable account allows them. Keep records of the euro price, the exchange rate and the dollar cost, because your broker statement may not present all three in the form your tax return needs.",
        ],
        subsections: [
          {
            heading: "Which route suits which buyer",
            paragraphs: [
              "If you already hold an account with Euronext access, or you plan to buy European shares more than once, the Paris line is the straightforward choice. You get the main market, the euro price, and no ADR ratio to untangle. If you only have a US broker and want a small position in dollars, UBSFF or UBSFY may be available, but only after you check spreads, volume, fees and, for UBSFY, the ADR ratio. If neither route is available in your account, the honest answer is that your broker cannot sell you Ubisoft stock, and a different broker is the fix, not a different ticker with a similar name.",
            ],
          },
        ],
      },
      {
        heading: "Risks and recent context worth knowing",
        paragraphs: [
          "Ubisoft shares have been volatile, and the company has been restructuring around its main franchises. The December 2026 Tencent agreement is a good example of why the details matter. Ubisoft said the 448 million euro investment is split across Vantage Studios, the unit holding Assassin's Creed, Far Cry and Rainbow Six, and a convertible bond issued by Ubisoft Entertainment itself. Tencent's stake in Vantage Studios would rise on completion, and the convertible bond carries limits linked to a standstill undertaking running until September 2030. A buyer who only reads the headline misses that much of the money is tied to a subsidiary and to convertible instruments, not simply to buying ordinary shares on the market.",
          "For a small investor, the practical risks are simpler. The share price can move sharply on results, game delays or financing news. The euro can move against the dollar. An OTC line can be hard to sell quickly at a fair price. And a foreign listing means French disclosure rules and announcements, mostly in English from Ubisoft and Euronext, but on a French timetable. Read the half-year and full-year results, check the debt and cash position in plain terms, and size any position as money you can afford to see fall. If you are comparing Ubisoft with other game publishers, our investing section and the guide to buying Canadian stocks from abroad cover the same foreign market checks in a different setting.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the Ubisoft stock ticker?",
        a: "The main ticker is UBI on Euronext Paris, priced in euros, with ISIN FR0000054470. Quote sites often show it as UBI.PA. In the United States, Ubisoft also appears over the counter as UBSFF for the foreign ordinary shares and UBSFY for an unsponsored ADR line.",
      },
      {
        q: "Can I buy Ubisoft stock in the US?",
        a: "Yes, if your broker allows it. You can buy the Paris line, UBI, through a broker that offers Euronext Paris access, or buy the US OTC lines UBSFF or UBSFY through a US broker that permits OTC trading. Check spreads, volume and fees first, because the OTC lines can be much less liquid than Paris.",
      },
      {
        q: "Why is UBSFY priced so much lower than UBI?",
        a: "Because UBSFY is an ADR, and an ADR may represent a fraction of a share rather than one whole share. The SEC notes that ADRs can represent shares one for one, a fraction, or several shares. Check the UBSFY ratio and any depositary custody fee before comparing its dollar price with the euro price of UBI.",
      },
      {
        q: "Is Ubisoft listed on Nasdaq or the New York Stock Exchange?",
        a: "No. Ubisoft Entertainment's main listing is Euronext Paris under UBI. The US symbols UBSFF and UBSFY trade over the counter, not on Nasdaq or the New York Stock Exchange, and some brokers restrict OTC orders.",
      },
      {
        q: "What should I check before buying Ubisoft shares?",
        a: "Confirm the exact line and ISIN, your broker's commission and currency conversion cost, the live bid and ask spread, and the latest Ubisoft results and announcements on Euronext. In December 2026 Ubisoft announced a 448 million euro Tencent investment tied to refinancing and its Vantage Studios unit, so recent financing news is part of the picture.",
      },
    ],
    sources: [
      { label: "Euronext: Ubisoft Entertainment, FR0000054470, Euronext Paris", url: "https://live.euronext.com/en/product/equities/FR0000054470-xpar" },
      { label: "Ubisoft via Euronext, 9 December 2026: c.450 million euro investment from Tencent", url: "https://live.euronext.com/en/products/equities/company-news/2026-12-09-ubisoft-announces-ceu450-million-investment-tencent" },
      { label: "Interactive Brokers: market data for French stocks and Euronext", url: "https://www.interactivebrokers.com/support/faq/content/market-data-package-need-see-35796985" },
      { label: "SEC Investor Bulletin: American Depositary Receipts", url: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins-88" },
    ],
    status: "published",
  },
  {
    slug: "replenish-stock",
    title: "Replenish Stock: Reorder Points, Safety Stock and Methods That Work",
    excerpt:
      "To replenish stock well, set a reorder point for each item: daily use times lead time, plus safety stock. Here is the method in plain terms.",
    category: "stock-management",
    primaryKeyword: "replenish stock",
    secondaryKeywords: ["replenishing stock", "stock replenishment", "reorder point formula", "safety stock"],
    publishedAt: "2026-12-15",
    updatedAt: "2026-12-15",
    readingMinutes: 11,
    image: "/images/replenish-stock.svg",
    imageAlt:
      "Warehouse shelves with full and low stock boxes beside a chart showing stock falling to a reorder point and rising again after delivery",
    intro:
      "To replenish stock without running out or overbuying, give each item a reorder point and order when stock reaches it. The basic sum is average daily use multiplied by supplier lead time in days, plus a safety stock buffer for busy days and late deliveries. SAP and Oracle NetSuite both describe the reorder point in the same way, which is reassuring: the method is simple, and the hard part is honest numbers for use and lead time.",
    takeaways: [
      "Reorder point equals average daily use times lead time in days, plus safety stock. Order when available stock plus stock already on order falls to that level.",
      "Safety stock covers excess demand and late delivery during the lead time. It is part of the reorder point, not a separate pile you add afterwards.",
      "Count what you can actually sell or use. Committed, damaged and incoming stock are not the same as available stock, and mixing them up causes both stockouts and double orders.",
      "Review the numbers on a rhythm. Sales, suppliers and lead times change, so a reorder point set once and forgotten will drift out of date.",
    ],
    sections: [
      {
        heading: "What replenishing stock means in practice",
        paragraphs: [
          "Replenishing stock means replacing what has been sold or used, in time for the next sale or job, without tying up cash in shelves of slow-moving goods. It sounds obvious. In practice it is where small businesses lose money in both directions: empty shelves and missed sales on one side, and stockrooms full of items nobody wants on the other. A clear replenishment method turns the decision from a guess, or a panic when the last box is opened, into a routine that any member of staff can follow.",
          "The routine has three parts. First, know how much you hold and where it is. Second, decide in advance the level that triggers a new order for each item. Third, decide how much to order when that trigger is hit. Software can help with all three, and our stock management section covers the tools in detail, including barcode stock management software and stock labeling. But the method works on paper or in a spreadsheet too, as long as the counts are honest and someone owns the routine.",
          "Start with your fastest-moving and most important lines. A shop, pharmacy, grocery store or workshop may hold hundreds of items, but a small share of them usually drives most sales and most stockouts. Set reorder points for those first, get the habit working, then extend it. Trying to set perfect levels for every screw and sachet on day one is how replenishment projects stall.",
        ],
      },
      {
        heading: "The reorder point formula, with a worked example",
        paragraphs: [
          "The reorder point is the stock level at which you place the next order, set high enough that the stock you still hold lasts until the delivery arrives. SAP defines it plainly in its reorder point planning material: the reorder point is the expected demand during the replenishment lead time, plus safety stock. In formula form, reorder point equals safety stock plus expected daily demand multiplied by replenishment lead time. Oracle NetSuite uses the same structure in its inventory calculations: reorder point equals safety stock level plus average lead time multiplied by average daily demand, rounded up to a whole number.",
          "Take a simple example. A product sells about 6 units a day. The supplier takes 5 days from order to delivery on the shelf. Expected demand during that wait is 6 times 5, which is 30 units. You keep 12 units of safety stock, about two extra days of sales, for a busy spell or a late van. The reorder point is 30 plus 12, which is 42. When your available stock, plus anything already on order, falls to 42, you order again. If sales run at the average and the supplier delivers on time, the new stock arrives just as you reach the safety buffer, and the buffer stays untouched.",
          "Two details make the formula work. Lead time means the full wait until stock is ready to sell or use, not just the supplier's quoted shipping time. Include the day you spend raising the order, weekends, goods-in checks and putting stock away. Daily use should come from recent sales or usage, not from hope. If an item was out of stock for part of the period, its recorded sales understate real demand, so note that before you set the level. A reorder point built on a stockout period will order too late again.",
        ],
        subsections: [
          {
            heading: "How much to order when you hit the point",
            paragraphs: [
              "The reorder point answers when to order. A separate decision answers how much. A common approach is to order enough to cover a set number of days, for example two or four weeks of average use, then round up to the supplier's case size or minimum order. NetSuite calls the target a preferred stock level: safety stock plus a chosen number of days of average daily demand. It also warns that the preferred level should sit above the reorder point, which makes sense, because ordering only back up to the reorder point would trigger another order almost at once. Balance the order size against shelf space, cash, expiry dates and how fast the item goes out of date or out of fashion. Bigger orders may earn a discount and save delivery fees, but only if the stock will sell.",
            ],
          },
        ],
      },
      {
        heading: "Safety stock: how much buffer is enough",
        paragraphs: [
          "Safety stock is the buffer inside the reorder point. SAP describes its job clearly: it covers excess demand during the replenishment lead time, and it can be used if a delivery is late. In a normal cycle you should not touch it. If you dip into safety stock every week, either demand has risen, lead times have slipped, or the buffer was set too low. If you never touch it and the item is expensive, the buffer may be larger than it needs to be.",
          "The simplest way to set safety stock is days of cover. Decide how many extra days you want to withstand, and multiply by average daily use. Three days of cover on an item selling 6 a day is 18 units. Cheap, fast-moving, must-never-run-out items deserve a generous buffer. Expensive, slow, bulky or short-dated items deserve a lean one. Pharmacy and grocery stock, for example, often needs care with expiry dates, so a large buffer can turn into waste. Our guides to pharmacy stock management software and grocery stock management software cover those trade-offs in their own settings.",
          "Larger businesses set safety stock from variability and a service level, meaning how often they accept running out. NetSuite calculates it from the variation in daily demand and lead time, scaled by a factor tied to the chosen service level. Its documentation notes that a 95 percent service level uses a factor of about 1.65, and higher service levels produce higher safety stock. It also warns that the maths assumes demand follows a normal pattern, so results are approximate for intermittent, promotional, strongly seasonal or skewed demand. For most small businesses, days of cover, reviewed against real stockouts, is enough. The key is to choose the buffer on purpose, item by item, rather than adding a flat percentage to everything.",
        ],
      },
      {
        heading: "Count the right stock before you order",
        paragraphs: [
          "Replenishment decisions go wrong when the count mixes up different kinds of stock. Shopify's inventory states are a useful plain-English model, whatever system you use. On hand is everything physically at a location. Available is what you can sell. Committed stock is set aside for unfulfilled orders. Unavailable stock is damaged, in quality checks, or held as safety stock. Incoming stock is on its way from a transfer or purchase order, and it is not available to sell until it has been received. A shelf can look full while available stock is nearly gone, and a low shelf can be fine if a delivery is already incoming.",
          "So compare the reorder point with the right figure: available stock plus stock already on order, minus anything already promised to customers. Ordering from the on-hand figure alone double-counts committed stock. Ordering without checking incoming stock is how businesses end up with two deliveries of the same item in one week. If several locations hold the same item, set levels per location or be clear about which location the reorder point covers. Stock in another branch does not help a customer standing in yours, unless transfers are fast and routine.",
          "Accuracy matters more than clever maths. A reorder point of 42 is useless if the system says 50 and the shelf holds 20. Cycle counting, where staff count a small set of items each day or week, keeps records honest without closing for a full stocktake. Clear labels help too, because staff can identify and scan the right item and location. Our stock labeling guide and stock barcode system guide cover that side. When a count and the system disagree, fix the record and ask why, rather than quietly adjusting and moving on.",
        ],
      },
      {
        heading: "Replenishment methods: which one fits your business",
        paragraphs: [
          "The reorder point method, also called a min and max system when paired with a maximum level, suits most shops, stores and workshops. Stock is checked continuously or daily, and an order is placed when an item hits its minimum. The order brings stock back up towards the maximum. It works well when demand is fairly steady and suppliers deliver in days rather than months. Most inventory software supports it with low-stock alerts and suggested purchase orders, so staff act on a list instead of walking the shelves looking for gaps.",
          "Periodic review suits businesses that order on a fixed rhythm, for example a weekly supplier order or a monthly van round. At each review, you order enough to cover demand until the next review, plus the lead time, plus safety stock. Because the wait between reviews adds risk, levels need to be higher than in a continuous system. Par levels are a simpler cousin, common in hospitality and field service: each item has a set level, and staff top it back up to par on a schedule. Our truck stock inventory app guide shows par levels at work in vans, where the same idea applies in miniature.",
          "Two-bin and visual methods suit small parts, consumables and workshop stock. Stock sits in two bins, or behind a marked line on the shelf. When the first bin empties, or stock falls to the line, that is the signal to order, and the second bin covers the wait. It is low technology and hard to misunderstand, which is its strength. Whatever method you choose, write it down in one page: who checks, how often, what triggers an order, who approves it, and what to do when a supplier is late. A method that lives in one person's head stops working when that person is away.",
        ],
      },
      {
        heading: "Keeping replenishment levels up to date",
        paragraphs: [
          "Reorder points are not set once. Review fast movers monthly and slower lines each quarter, or whenever something material changes: a supplier changes lead time, a product is promoted, a season turns, or a line is discontinued. Watch for the warning signs. Repeated stockouts mean the level or the buffer is too low, or counts are wrong. Repeated overstock means demand has fallen or order quantities are too large. Safety stock that is always untouched on an expensive item is cash sitting still.",
          "Keep a short record of lead times as they actually happen, from order date to shelf-ready date, for each main supplier. A supplier who quotes three days and delivers in six will break every reorder point based on the quote. The same record helps in supplier conversations, because you can show dates rather than argue from memory. Where a supplier is unreliable and the item matters, the honest fixes are a larger buffer, a second supplier, or a different product, in that order of cost.",
          "Finally, treat replenishment as part of customer service, not back-office housekeeping. Every stockout is a sale handed to a competitor or a job delayed. Every overstocked shelf is cash that cannot be spent on staff, marketing or better stock. A simple reorder point for each important item, an honest count, and a regular review will not make stock management perfect. It will make it predictable, and predictable is what lets a small business grow without the stockroom running the show.",
        ],
      },
    ],
    faqs: [
      {
        q: "What does replenish stock mean?",
        a: "It means replacing stock that has been sold or used, in time for the next sale or job, without overbuying. In practice it means setting a reorder point for each item, ordering when stock reaches that level, and ordering enough to cover a sensible period until the next cycle.",
      },
      {
        q: "How do you calculate a reorder point?",
        a: "Reorder point equals average daily use multiplied by lead time in days, plus safety stock. For example, an item selling 6 a day with a 5-day lead time and 12 units of safety stock has a reorder point of 42. SAP and Oracle NetSuite both define the reorder point this way.",
      },
      {
        q: "What is safety stock?",
        a: "Safety stock is a buffer held inside the reorder point to cover excess demand or a late delivery during the lead time. A simple way to set it is days of cover: average daily use multiplied by the extra days you want to withstand. Cheap, critical items get a larger buffer than expensive, slow or short-dated ones.",
      },
      {
        q: "How often should you replenish stock?",
        a: "It depends on the method. With reorder points, you order whenever an item hits its level, which may be daily for fast movers. With periodic review or par levels, you order on a fixed rhythm, such as weekly, and set levels high enough to cover the gap between reviews plus lead time.",
      },
      {
        q: "Why do businesses still run out of stock with software?",
        a: "Usually because the inputs are wrong, not the software. Common causes are inaccurate counts, lead times based on supplier quotes rather than real deliveries, demand figures taken from a period when the item was out of stock, and reorder points that were set once and never reviewed as sales changed.",
      },
    ],
    sources: [
      { label: "SAP Learning: Understanding the Net Requirements Calculation for Reorder Point Planning", url: "https://learning.sap.com/courses/consumption-based-planning-and-forecasting-in-sap-cloud-erp/understanding-the-net-requirements-calculation-for-reorder-point-planning" },
      { label: "Oracle NetSuite: Inventory Optimization Calculations", url: "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/article_0702045810.html" },
      { label: "Shopify Help Center: How inventory states work", url: "https://help.shopify.com/en/manual/inventory-and-locations/fundamentals/inventory-states" },
    ],
    status: "published",
  },
  {
    slug: "borrow-against-private-stock",
    title: "Borrow Against Private Stock: How Pledged Share Loans Work",
    excerpt:
      "You can sometimes borrow against private stock without selling it, but only a fraction of its paper value, and company rules may block a pledge.",
    category: "investing",
    primaryKeyword: "borrow against private stock",
    secondaryKeywords: ["loan against private company shares", "pledged private stock", "non-recourse stock loan", "private share liquidity"],
    publishedAt: "2026-12-16",
    updatedAt: "2026-12-16",
    readingMinutes: 12,
    image: "/images/borrow-against-private-stock.svg",
    imageAlt:
      "A private company share certificate pledged as collateral beside a loan document, a cash advance and a warning about transfer restrictions",
    intro:
      "Yes, it is sometimes possible to borrow against private stock, but it is nothing like borrowing against shares in a brokerage account. A specialist lender or funding provider values your vested shares, advances a fraction of that value, and takes a claim on the shares or a share of the future proceeds. Whether it works at all depends on your company documents, because many private companies restrict pledging shares just as they restrict selling them.",
    takeaways: [
      "Private shares are illiquid and often restricted. The SEC notes that securities of privately held companies may not be freely traded, and restricted shares usually carry a legend setting out the resale limits.",
      "A bank or broker securities-backed line of credit is built for listed shares in an investment account. FINRA describes eligible collateral as stocks, bonds and mutual funds in fully paid cash accounts, which private shares are not.",
      "Specialist providers use different structures. Some take a pledge over the shares and charge interest, while non-recourse funding providers advance cash and take their money back plus a percentage of the equity value only if there is a successful exit.",
      "The key question is recourse. A recourse loan can reach your other assets if the shares fall short, while a non-recourse arrangement limits the lender to the shares or their proceeds, usually in exchange for a larger share of the upside.",
    ],
    sections: [
      {
        heading: "Why private stock is hard to borrow against",
        paragraphs: [
          "A lender wants collateral it can value today and sell tomorrow if you do not repay. Listed shares meet that test. They have a live price, a ready market, and a broker who can sell them in minutes. Private company shares meet none of it. There is no exchange price, no standing buyer, and often no right to transfer the shares at all without the company agreeing first.",
          "The SEC puts the point plainly in its guidance on private secondary markets. Companies that raise capital through exempt, private offerings issue securities that are often illiquid, and unlike securities of publicly traded companies, they may not be freely traded by investors. Depending on how the shares were issued, they may be restricted securities, not freely tradeable, and typically marked with a restrictive legend that notes the resale limitations. Shares from private placements and many employee benefit plans fall into that group.",
          "On top of securities law, your own paperwork may say no. A charter, bylaws, shareholder agreement, stock restriction agreement or equity plan document can require company consent, give the company or other shareholders a right of first refusal, or define a transfer broadly enough to include a pledge, lien or encumbrance. That last point catches people out. You may think you are only borrowing, not selling, but if the agreement treats a pledge as a transfer, the company can object before any lender gets involved. Read the documents you signed, or ask the company, before you sign anything with a lender.",
        ],
      },
      {
        heading: "Route one: a normal securities-backed line will not take private shares",
        paragraphs: [
          "People often start with their bank or broker, because securities-backed lines of credit, known as SBLOCs, are marketed as an easy way to borrow against an investment account without selling. FINRA explains how they work. The line is revolving, you make monthly interest-only payments, and a typical agreement permits borrowing from 50 to 95 percent of the value of the assets in the account, depending on what you hold. Firms often require a portfolio worth 100,000 dollars or more.",
          "The catch is the collateral. FINRA says securities eligible for an SBLOC are generally stocks, bonds and mutual funds held in fully paid-for cash accounts. Private shares sitting on a company cap table are not in a brokerage account, have no market price the lender can monitor, and cannot be sold quickly to meet a maintenance call. So an SBLOC is useful if you also hold listed investments, and those listed holdings can be the collateral instead. It is not a route to borrowing against the private shares themselves.",
          "FINRA's warnings about SBLOCs still matter if you go that way. If the pledged securities fall in value, you can receive a maintenance call and typically have two or three days to post more collateral or repay, and if you cannot, the firm can sell your securities. SBLOCs are also demand loans, which means the lender may call the loan at any time, and the proceeds cannot be used to purchase or trade securities. Borrowing against listed holdings to avoid selling private shares is possible, but it swaps one risk for another.",
        ],
      },
      {
        heading: "Route two: a pledged loan from a specialist lender",
        paragraphs: [
          "Where private shares are accepted as collateral, it is usually by a specialist lender that understands startup equity. The mechanics are simple to describe. The lender values your vested shares, often starting from the company's most recent funding round or valuation work, then applies its own discount for illiquidity and risk. It advances a fraction of that value, called the loan-to-value ratio. You sign a promissory note and a pledge agreement, and the shares stand as security until you repay.",
          "Expect the fraction to be conservative, and expect the lender to be choosy. Unvested shares and unexercised options are weak collateral because you do not fully own them yet, and options may expire if you leave. A company with no recent funding, no clear path to an exit, or documents that ban pledging may not qualify at any price. The lender is taking the risk that the shares can never be sold, so it prices that risk into a lower advance, a higher interest rate, fees, or all three. Interest may be paid monthly, or added to the balance, in which case the amount owed grows while you wait for an exit that may be years away.",
          "Two terms decide how much danger you are in. The first is recourse. With a recourse loan, if the shares are worth less than the debt at the end, the lender can pursue your other assets. With a non-recourse loan, the lender's recovery is limited to the shares themselves. The second is what happens before the end. Some agreements let the lender demand more collateral or repayment if the company's value falls, and some set a fixed maturity date whether or not the company has exited. A loan that comes due before any liquidity event can force you to repay from savings, refinance, or hand over shares you wanted to keep.",
        ],
        subsections: [
          {
            heading: "A simple example",
            paragraphs: [
              "Suppose you hold vested shares that a lender values at 400,000 dollars on paper, after its own discount. At a 25 percent loan-to-value ratio, the advance is 100,000 dollars. If interest and fees add up over several years, you may owe well above 100,000 dollars by the time the company is sold or lists. If your shares then realise 300,000 dollars, you repay the debt and keep the rest. If they realise 60,000 dollars and the loan is recourse, you still owe the shortfall. If it is non-recourse, the lender takes the shares or their proceeds and you owe nothing further, but you have also lost the shares. The numbers are illustrative only, because every lender sets its own valuation and terms.",
            ],
          },
        ],
      },
      {
        heading: "Route three: non-recourse funding that is not quite a loan",
        paragraphs: [
          "A related structure is common for startup employees. Instead of a traditional loan with interest, a funding provider advances cash against your shares and is paid only if the company reaches a liquidity event such as an IPO, acquisition, tender offer or secondary sale. ESO Fund describes its version on its own site. It provides non-recourse funding against private company shares, the shares remain in your name with no transfer, and instead of interest or upfront fees it takes its money back plus a percentage of your equity value only if there is a successful exit. If the company never exits, you owe nothing.",
          "That structure solves two problems. Because the shares stay in your name, the provider says no board or company approval is needed, unlike a secondary sale, which typically requires company approval and a qualified buyer. And because it is non-recourse, a failed company does not leave you with a debt. The cost shows up in a different place. Giving up a percentage of your equity value at exit can cost far more than loan interest if the company does very well, and the percentage is set by the provider based on your company, your equity and the amount you take.",
          "Providers in this market differ on pricing, eligibility and what they will fund, including option exercise costs, related taxes, vested shares and some RSUs. Treat any single provider's description as its own marketing, and compare the full cost at several exit values before signing. Ask what percentage you give up, whether that percentage applies to all your shares or only the funded portion, what counts as a liquidity event, and what happens if you leave the company, the shares are repurchased, or the company is acquired for stock rather than cash.",
        ],
      },
      {
        heading: "Borrowing compared with selling, and the tax point",
        paragraphs: [
          "Borrowing and selling solve the same problem in opposite ways. Selling some shares in a secondary transaction gives you cash with no debt and no repayment date, but you give up the future upside on the shares sold, and the sale usually needs company approval, a buyer, and compliance with securities law. The SEC notes that private secondary resales rely on exemptions with conditions, such as Rule 144, which can limit how long shares must be held, how they are sold and how much can be sold at one time. Our investing section covers related routes, including how private companies such as TerraCycle and LiquidPiston have no public stock to sell in the first place.",
          "Borrowing keeps your shares and your upside, but adds a creditor. That can suit someone who needs a modest amount of cash, believes in the company, and can repay from other income if the exit never comes. It suits far fewer people when the loan is recourse, the advance is large relative to their savings, or the cash is for spending that will not produce an income to repay it. Keeping upside is only valuable if you can afford the downside.",
          "On tax, a genuine loan is generally not income when you receive it, because the cash is matched by an obligation to repay. That is one reason people borrow rather than sell and trigger a capital gain. But the edges matter. If debt is forgiven or settled for less than the balance, the cancelled amount can be taxable. A forced sale of pledged shares can trigger the gain you were trying to avoid. And non-recourse funding repaid from exit proceeds has its own tax treatment that depends on the structure. This is general information only, not tax advice, so take advice on your own facts before you sign.",
        ],
      },
      {
        heading: "Checks to run before you sign anything",
        paragraphs: [
          "Start with permission. Read your shareholder, stock restriction and equity documents for any ban or consent requirement covering a pledge, lien or encumbrance, and confirm the position with the company if the wording is unclear. Then confirm what you actually own: how many shares are vested, whether any are subject to repurchase, and whether options need exercising first, with the cost and tax that involves.",
          "Then price the whole deal, not just the advance. Ask for the valuation the lender is using, the loan-to-value ratio, the interest rate and whether it is fixed or variable, all fees, the maturity date, any right to demand more collateral, and exactly what happens on an IPO, an acquisition, a tender offer, a down round and a failure. Put recourse in writing in plain terms: can the lender reach your house, savings or future income, or only the shares. FINRA's SBLOC questions are a good model even for a private loan, including who the lender is, what you are agreeing to, and how the seller is paid.",
          "Finally, compare the boring alternatives. Selling a small part of the holding, borrowing against listed investments or property, a personal loan, or simply waiting may each be cheaper once the full cost is counted. Private stock feels like wealth, and sometimes it becomes wealth. Until there is a buyer, it is a promise, and borrowing against a promise should be done slowly, in writing, and with independent legal and tax advice.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you borrow against private company stock?",
        a: "Sometimes, through a specialist lender or non-recourse funding provider, if your shares are vested and your company documents allow a pledge. A normal bank or broker securities-backed line generally will not accept private shares, because FINRA describes eligible collateral as stocks, bonds and mutual funds in fully paid cash accounts.",
      },
      {
        q: "How much can you borrow against private shares?",
        a: "Only a fraction of the paper value. The lender values the shares, applies a discount for illiquidity and risk, then advances a loan-to-value percentage of that reduced figure. The percentage varies by lender, company stage and your documents, so any figure you are quoted should come with the valuation behind it.",
      },
      {
        q: "What is the difference between recourse and non-recourse?",
        a: "With a recourse loan, the lender can pursue your other assets if the shares do not cover the debt. With a non-recourse loan or funding arrangement, recovery is limited to the shares or their proceeds. Non-recourse protection usually costs more, through a lower advance or a larger share of the upside at exit.",
      },
      {
        q: "Do you need company approval to pledge private shares?",
        a: "Often, yes. Shareholder and stock restriction agreements may require consent or treat a pledge or encumbrance as a transfer. Some non-recourse funding structures keep shares in your name and say no approval is needed, but you should still check your own documents before relying on that.",
      },
      {
        q: "Is borrowing against private stock taxed like selling?",
        a: "Generally no. A genuine loan is not income when received because it must be repaid, while a sale can trigger capital gains tax. Forgiven debt, a forced sale of pledged shares, or repayment from exit proceeds can each change the tax picture, so take tax advice on the specific structure.",
      },
    ],
    sources: [
      { label: "SEC: Private Secondary Markets", url: "https://www.sec.gov/resources-small-businesses/capital-raising-building-blocks/private-secondary-markets" },
      { label: "FINRA: Securities-Backed Lines of Credit Explained", url: "https://www.finra.org/investors/insights/securities-backed-lines-credit" },
      { label: "ESO Fund: Liquidity for your private company shares", url: "https://www.esofund.com/liquidity" },
    ],
    status: "published",
  },
  {
    slug: "stock-boxes",
    title: "Stock Boxes: How to Choose Stock Corrugated Boxes by Size and Strength",
    excerpt:
      "Stock boxes are ready-made corrugated cartons in set sizes. Choose by inside dimensions, packed weight and board grade, not by the outside of the box.",
    category: "stock-management",
    primaryKeyword: "stock boxes",
    secondaryKeywords: ["stock corrugated boxes", "corrugated box sizes", "32 ECT box", "box maker certificate"],
    publishedAt: "2026-12-17",
    updatedAt: "2026-12-17",
    readingMinutes: 8,
    image: "/images/stock-boxes.svg",
    imageAlt:
      "Stock corrugated boxes in ready-made sizes labelled with inside dimensions, beside a round box maker certificate showing a 32 ECT rating",
    intro:
      "Stock boxes are ready-made corrugated cartons sold in set sizes, so you can order a bundle today instead of paying for a custom box run. To choose well, start with the inside dimensions your product needs, including room for cushioning, then match the board grade to the packed weight. A common everyday choice is a 32 ECT single-wall box, but the stamp on the box and your carrier's packing rules are what decide whether a grade is strong enough.",
    takeaways: [
      "Stock means ready-made and held by the supplier. Sizes are normally listed as inside length by width by height, and the outside will be a little larger because of the board thickness.",
      "Most stock corrugated boxes are regular slotted containers, the standard four-flap shipping box. The Fibre Box Association calls it the most common box style, with very little manufacturing waste.",
      "Strength is printed on the box maker certificate, usually on a bottom flap. UPS says never to exceed the maximum gross weight printed there, and its chart pairs 32 ECT single-wall board with loads up to 30 pounds.",
      "Leave room for cushioning. UPS asks for at least two inches of cushioning around internal items, and FedEx asks for sturdy, undamaged boxes with all flaps intact and double-wall boxes for heavier items.",
    ],
    sections: [
      {
        heading: "What stock boxes are, and why businesses buy them",
        paragraphs: [
          "A stock box is a carton a supplier already makes and holds in its warehouse, in sizes other businesses also buy. That is the whole point. You order a bundle, it ships flat, and your staff fold and tape boxes as orders come in. Custom boxes, printed or cut to an exact product size, can fit better and look smarter, but they usually need a larger order, a longer wait and money tied up in packaging stock. For a small shop, an online seller or a warehouse packing mixed goods, ready-made sizes are normally the sensible starting point.",
          "Stock corrugated boxes suit shipping, storage and moving stock around a building. Corrugated board has a wavy fluted layer between flat outer sheets, and that structure is what gives a light box its strength. A plain brown shipping carton is not the same as a gift box or a shoe box. FedEx is clear on this point in its packing guide: chipboard boxes such as gift or shoe boxes must be packed inside a corrugated fiberboard outer box, and your own boxes are acceptable only if they are sturdy and undamaged with all flaps intact.",
          "The trade-off is fit. A stock size will rarely match a product exactly, so you either accept some empty space and fill it, or you keep several sizes and pick the closest each time. Keeping too many sizes creates its own problem. Boxes take up room even when flat, staff pick the wrong one, and slow sizes sit in the corner for a year. Most businesses do better with a small set of sizes that cover their real orders, reviewed now and then against what they actually ship. Our stock management section covers the wider system, from counting stock to packing it.",
        ],
      },
      {
        heading: "How stock box sizes are listed",
        paragraphs: [
          "Box sizes are normally written as length by width by height, and for stock shipping boxes those figures are the inside dimensions, the usable space. The outside is slightly bigger in every direction because the board has thickness, and the flaps add a little more to the height. That small difference matters twice. It decides whether a product with cushioning fits inside, and it decides the outside measurements a carrier uses for pricing and size limits. Measure a packed box on the outside, not from the size printed in a catalog.",
          "Suppliers hold a wide spread of ready-made sizes. Uline, one of the large US packaging suppliers, lists a 12 by 12 by 12 inch box in several grades on the same page, including a 200 pound test version and a lighter 32 ECT version, alongside nearby sizes such as 12 by 10 by 6, 12 by 10 by 8 and 12 by 12 by 6 inches. The lesson is not that one size is right. It is that the same footprint comes in different heights and different strengths, so size and grade are separate choices. A taller box is not a stronger box.",
          "Work from your products, not from a catalog page. Measure the items you ship most, in the packaging they will travel in, then add cushioning. UPS asks for at least two inches of appropriate cushioning to protect items from each other and from the corners, sides, top and bottom of the container. That means a product 8 inches long needs a box at least 12 inches long inside if it needs cushioning on both ends, which surprises people who buy a box the same size as the product. Soft, tough goods such as clothing need less. Glass, electronics and anything with sharp corners need more, and sometimes a second box.",
        ],
        subsections: [
          {
            heading: "A simple way to pick your size set",
            paragraphs: [
              "List your ten most common orders, with the packed size and weight of each. Group them into two or three box sizes that cover most orders with room for cushioning, then add one larger size for the awkward orders you get every week. Check the empty space in a typical pack. A box that is half air costs more to ship, needs more void fill, and lets goods move and break. A box that bulges when closed has lost strength and may split. If one product line never fits the set, that is the candidate for a custom box later, once its volume is proven.",
            ],
          },
        ],
      },
      {
        heading: "The standard box style, and the variants worth knowing",
        paragraphs: [
          "Most stock corrugated boxes are regular slotted containers, known as RSCs. The Fibre Box Association describes the style plainly: all flaps have the same length, and the two outer flaps are half the container's width, so they meet at the center of the box when folded. It calls the RSC a highly efficient design with very little manufacturing waste, usable for most products, and the most common box style. When you picture a brown shipping box with four flaps on top and four underneath, that is an RSC, style code 0201 in the international case code.",
          "A few variants are worth knowing by name, because suppliers list them and they solve specific problems. A half slotted container, code 0200, is an RSC without top flaps, useful as an open bin or with a separate cover. A full overlap container, code 0203, has outer flaps that overlap across the full width, giving extra board on the top and bottom for heavy or roughly handled loads. Telescope boxes, the 03 series, use a separate top or bottom that fits over the body, which helps with tall items you lift out from above. Die-cut mailer boxes with locking covers suit small, light orders that should open neatly.",
          "For most stock buying, start with the RSC and only move away from it for a reason you can name: a long thin product, a heavy load that needs the extra flap layers, or a presentation need at the customer's door. Style names also help when you compare quotes. Two suppliers may describe the same box differently, but an RSC in a stated size and grade is the same thing in both catalogs, so you can compare price, bundle quantity and delivery on equal terms.",
        ],
      },
      {
        heading: "Board strength: ECT, burst test and the stamp on the flap",
        paragraphs: [
          "Two strength ratings appear on stock boxes. Edge crush test, or ECT, measures how much load the board edge can take before it crushes, in pounds per inch of width. It is a good guide to stacking strength, which is what boxes in a warehouse, a van or a carrier network mostly need. Burst test, often called the Mullen test, measures the pressure needed to rupture the face of the board, in pounds per square inch, and boxes are described as 200 pound test or 275 pound test. The ratings measure different things, so treat any simple conversion between them as a rough pairing, not an exact swap.",
          "The rating that matters for a specific box is printed on it. UPS tells shippers to use a container strong enough for the contents and never to exceed the maximum gross weight limit printed on the box maker's certificate on the bottom flap of most boxes. Gross weight means the packed box, contents, cushioning, tape and all. Its box strength chart pairs single-wall board rated 200 pound burst or 32 ECT with weights from 0 to 30 pounds and a size limit under 75 inches, then steps up to 250 pound or 44 ECT single-wall for 31 to 50 pounds, with double-wall board above that. Read the chart as a carrier guideline for parcel shipping, not as a promise that a box loaded to the limit will survive any journey.",
          "That is why a 32 ECT box is a sensible everyday default for light and mid-weight parcels, and also why it is not the answer for everything. Dense goods such as books, tools, bottles and spare parts reach a weight limit in a small box. Fragile goods may need stronger board plus better cushioning, because the box has to keep its shape for the cushioning to work. FedEx gives the same direction in plain words: use double-wall boxes for heavier items. If your packed weight is close to a limit, step up a grade. The price difference between grades is small next to a damaged order, a return and a second shipment.",
        ],
      },
      {
        heading: "Packing, storage and reordering stock boxes",
        paragraphs: [
          "A good box packed badly still fails. Fill empty space so goods cannot move, wrap items separately where they could rub or knock, and keep fragile items away from the walls, corners, top and bottom. For sharp or fragile goods, UPS describes a two-box method: pack the item in an inner box, then use an outer box 6 inches greater in depth, width and length, with 3 inches of cushioning around the inner box. FedEx describes a similar box-in-box method for fragile items, with at least 3 inches of cushioning in and around the smaller box. Seal with proper shipping tape across the center seam and the edge seams, top and bottom. UPS rules out masking, cellophane and duct tape, string and paper over-wrap, and FedEx rules out cellophane, duct and masking tape, string and rope.",
          "Store flat boxes dry, off the floor and away from damp walls. Corrugated board loses strength when it gets wet, and a box that has already been crushed, torn or soaked should not go out with a customer's order. UPS advises avoiding reused boxes and using new or almost new packaging, and FedEx says to remove old labels from reused boxes and check for holes, tears and corner dents. Reuse has its place for internal storage and moving stock, where a failure costs little. For customer shipments, the saving is rarely worth the risk.",
          "Treat boxes as stock like anything else you sell or use. Give each size a location, label the shelf or bay clearly, and set a reorder point based on how fast you use them, so packing never stops for want of a carton. Our guides to stock labeling and replenish stock cover those habits, and barcode stock management software can track packaging lines alongside products if your volumes justify it. Count bundles, not loose boxes, and note the grade as well as the size in your records. A shelf of 12 by 12 by 12 boxes in the wrong grade is still the wrong stock.",
        ],
      },
      {
        heading: "Common mistakes when buying stock corrugated boxes",
        paragraphs: [
          "The first mistake is buying on outside dimensions, or on no dimensions at all, and finding the product plus cushioning does not fit. The second is buying one large size for everything. It feels simpler, but you pay to ship air, you buy more void fill, and goods move inside a box that is too big for them. The third is the opposite: a tight box with no cushioning room, closed by force, with bulging sides and tape doing the work the board should do.",
          "The fourth mistake is ignoring weight. A box can be the right size and the wrong strength, especially for dense goods. Check the packed weight against the certificate on the flap and your carrier's chart, and remember that stacking in storage adds load the parcel chart does not cover. The fifth mistake is forgetting the rest of the packing bench: tape that suits the board, cushioning, labels and a way to mark sizes so staff pick the right carton first time. Boxes are one line in a small system, and the system is what gets orders out intact.",
          "None of this needs a packaging engineer. Measure your common orders, add cushioning room, choose two or three RSC sizes in a grade that suits the packed weight, and test pack your typical orders before you buy in bulk. Keep the set small, store it dry, reorder before you run out, and review the sizes when your product range changes. Stock boxes earn their keep by being ready, right sized and strong enough, every day, without anyone having to think hard about them.",
        ],
      },
    ],
    faqs: [
      {
        q: "What are stock boxes?",
        a: "Stock boxes are ready-made cartons in set sizes that a supplier holds in its warehouse, sold in bundles and shipped flat. They are the alternative to custom boxes made to an exact size or printed design, which usually need a larger order and a longer wait.",
      },
      {
        q: "Are stock box sizes inside or outside dimensions?",
        a: "They are normally the inside dimensions, written as length by width by height. The outside is slightly larger because of board thickness and flaps, so measure a packed box on the outside for carrier size and pricing checks.",
      },
      {
        q: "What does 32 ECT mean on a box?",
        a: "ECT is edge crush test, a measure of how much load the board edge can take before crushing, in pounds per inch of width. UPS pairs 32 ECT single-wall board with packed weights up to 30 pounds in its box strength chart, and the limit printed on the box maker certificate is the one to respect.",
      },
      {
        q: "How much bigger than the product should a shipping box be?",
        a: "Big enough for cushioning on all sides. UPS asks for at least two inches of cushioning around internal items, so a product may need a box about four inches larger in each dimension. Fragile goods may need a two-box pack with about 3 inches of cushioning around the inner box.",
      },
      {
        q: "Can you reuse corrugated boxes for shipping?",
        a: "Carriers advise against it for customer shipments. UPS says to avoid reusing boxes and to use new or almost new packaging. FedEx allows sturdy, undamaged boxes with all flaps intact, with old labels removed and no holes, tears or corner dents. Reused boxes are safer for internal storage than for parcels.",
      },
    ],
    sources: [
      { label: "UPS: Packaging Guidelines", url: "https://www.ups.com/assets/resources/webcontent/en_US/Packaging_Guidelines.pdf" },
      { label: "FedEx: General Packaging Guidelines", url: "https://www.fedex.com/content/dam/fedex/apac-asia-pacific/downloads/fedex-comprehensive-packing-guide-en-kr.pdf" },
      { label: "Fibre Box Association: Box Styles Basics", url: "https://www.paperonweb.com/Documents/Fibrebox_Association_Box-Styles_Basics.pdf" },
      { label: "Uline: Shipping Boxes", url: "https://www.uline.com/product/guidednav?t=184360&p=5" },
    ],
    status: "published",
  },
  {
    slug: "selling-privately-held-stock",
    title: "Selling Privately Held Stock: How to Sell Pre-IPO Shares",
    excerpt:
      "Selling privately held stock takes a buyer, company consent and a resale exemption. Here is how pre-IPO share sales work, and what can stop one.",
    category: "investing",
    primaryKeyword: "selling privately held stock",
    secondaryKeywords: ["sell pre ipo stock", "sell private company shares", "private secondary market", "right of first refusal shares"],
    publishedAt: "2026-12-18",
    updatedAt: "2026-12-18",
    readingMinutes: 8,
    image: "/images/selling-privately-held-stock.svg",
    imageAlt:
      "A private share certificate moving through company approval and a right of first refusal check toward a buyer, with notes on price, fees and tax",
    intro:
      "You can sometimes sell privately held stock before an IPO, but there is no exchange and no sell button. A sale needs a willing buyer, a price you both accept, company consent where your documents require it, and a legal basis for reselling restricted shares. The realistic routes are a company-run tender offer, a private secondary marketplace or broker, or a direct sale to an existing shareholder or another approved buyer.",
    takeaways: [
      "Private shares are often illiquid and restricted. The SEC says securities of privately held companies may not be freely traded, and restricted shares usually carry a legend setting out the resale limits.",
      "Company paperwork can matter more than finding a buyer. Board consent, a right of first refusal and lock-up terms can delay a sale, redirect it to the company, or block it.",
      "Price is negotiated, not quoted. Buyers look at the last funding round, recent secondary trades and the share class, and common shares usually lack the rights attached to preferred shares.",
      "A completed sale is usually a capital gain or loss. The IRS treats a gain on an asset held for more than one year as long-term, and a gain on an asset held for one year or less as short-term.",
    ],
    sections: [
      {
        heading: "Why selling private stock is not like selling listed stock",
        paragraphs: [
          "Listed shares trade on an exchange, with a live price and a crowd of buyers. Private shares sit on a company cap table. There is no public quote, no standing market, and often no right to transfer the shares freely. That is why a search for how to sell pre-IPO stock leads to brokers, tender offers and legal documents rather than a brokerage order screen. Our investing section covers the listed side of that contrast, including how short selling works when shares do trade publicly.",
          "Securities law is the first limit. The SEC explains that startups and other companies that raise capital through exempt, private offerings issue securities that are often illiquid, and that, unlike securities of publicly traded companies, they may not be freely traded by investors. Depending on how the shares were first sold, they may be restricted securities. Examples include shares from private placements and certain employee benefit plans. Restricted shares are not freely tradeable and typically bear a restrictive legend that notes the resale limits.",
          "A resale therefore needs a legal pathway, not just a handshake. The SEC lists several federal exemptions used in private secondary transactions, including Section 4(a)(1) for resales by a person other than an issuer, underwriter or dealer, Rule 144 for restricted securities, and Section 4(a)(7), which has conditions on the types of purchasers, how the securities are sold and information for prospective purchasers. State securities law can also apply. In practice, a broker, the company or a lawyer checks which route fits before anyone signs.",
        ],
      },
      {
        heading: "Check what you own and what your documents allow",
        paragraphs: [
          "Start with the holding itself. Confirm how many shares you own, the share class, how many are vested, and whether any are subject to repurchase if you leave or have left. Options are not shares. Unexercised options usually cannot be sold as stock, and exercising them costs money and can create tax before you have any sale proceeds. Restricted stock units in a private company raise their own questions, because settlement may be tied to a liquidity event. Your grant paperwork, exercise records and the cap table entry are the proof a buyer or broker will ask for.",
          "Then read the transfer rules. A charter, bylaws, shareholder agreement, right of first refusal and co-sale agreement, stock restriction agreement or equity plan can require board consent, limit who may buy, set a minimum holding, or give the company and existing investors first chance to buy on the same terms. Forge, which runs a private share marketplace, describes that right of first refusal plainly: the company or early investors can purchase the shares ahead of an external buyer on the terms you have agreed. If they exercise it, you still sell, but to them rather than to your buyer.",
          "Timing restrictions matter too. A company may pause transfers around a funding round, an audit, a tender offer or IPO preparation, and insiders may face blackout rules if they hold material non-public information. Selling while you know something important that the buyer does not is a legal risk, not a clever trade. If you are a founder, officer, director or large holder, expect extra questions about affiliate status and disclosure. When the documents are unclear, ask the company in writing before you spend weeks finding a buyer for a sale it will not approve.",
        ],
        subsections: [
          {
            heading: "A short checklist before you look for a buyer",
            paragraphs: [
              "Gather proof of ownership, the share class and vesting position, your cost basis and acquisition dates, and every agreement that mentions transfer, consent, repurchase or a right of first refusal. Note any lock-up or blackout period, and whether the company runs its own liquidity programme. That file answers most first questions from a broker or buyer, and it protects you from agreeing a price for shares you are not yet free to sell.",
            ],
          },
        ],
      },
      {
        heading: "The three realistic routes to a sale",
        paragraphs: [
          "The cleanest route is a company-sponsored liquidity programme, often a tender offer. Nasdaq Private Market describes a tender offer as a defined window in which the company, third-party buyers, or both offer to buy shares from eligible shareholders at a set price. The company decides who may sell, how much they may sell, at what price and to whom. That control is why tender offers suit employers. For a seller, the appeal is a clear price, approved buyers and paperwork handled in one process. The limits are just as clear: you can only sell if you are eligible, only up to the stated amount, and only during the window.",
          "The second route is a private secondary marketplace or broker. Forge gives a useful picture of the mechanics. A seller registers, verifies the holding, sets an asking price or responds to buyer interest, negotiates, signs a selling agreement, and then the company is notified so any right of first refusal can run. Forge says a direct transaction often takes about 45 to 60 calendar days or more once matched, and that most offers to sell start around 100,000 dollars, with smaller offers sometimes needing to be bundled with other sellers. Treat those figures as one marketplace's current terms, not a market rule, and check fees before you list. Forge states a seller brokerage commission of 1.5 percent on the portion of a trade up to 1 million dollars and 1 percent on any amount above that, with possible extra fees for fund vehicles.",
          "The third route is a direct sale to someone you already know, such as a co-founder, an existing investor or a family office introduced through your network. It can avoid marketplace fees, but it does not avoid the hard parts. The buyer still needs to be eligible, the price still needs support, the company still needs to consent or waive its rights, and the transfer still needs documents and a cap table update. A casual payment followed by a promise to sort the paperwork later is how sellers end up with tax questions, a disputed cap table and no clean record of what was sold. Our guide to borrowing against private stock covers the related option when you need cash but do not want to sell.",
        ],
      },
      {
        heading: "How the price is set, and why it may disappoint",
        paragraphs: [
          "There is no official price for most private shares, so both sides build one from references. The last primary funding round is the obvious anchor, but it usually priced preferred shares with rights that common shares do not have, such as a liquidation preference. A 409A valuation, used for tax and option pricing, values common stock for a different purpose and may be months old. Recent secondary trades, a tender offer price and bids on a marketplace are closer to what a buyer will pay today, though a single trade in a thin market proves little.",
          "Forge suggests sellers compare the lowest current asking price, the discount or premium to the last funding round or tender offer, the last matched price and when it happened, and how often the shares have traded. That is sound practice on any route. Buyers also discount for risk: they cannot resell freely, they may receive limited company information, and the exit may never come. A price below the headline valuation per share is normal, especially for common stock in a company with several preferred rounds ahead of it.",
          "Be careful with information while you negotiate. Do not share confidential company material to support your price unless the company permits it and the buyer is under a non-disclosure agreement. Buyers in this market are usually accredited or institutional investors who understand restricted shares, and a good broker will handle eligibility checks. If a buyer asks you to split the sale into odd pieces, backdate documents, hide the price from the company or route payment through a third party, stop. Those requests put the transfer, and you, at risk.",
        ],
      },
      {
        heading: "Closing, tax and records",
        paragraphs: [
          "Closing is paperwork, then payment. Expect a stock transfer agreement, company consent or waiver documents, buyer eligibility forms, tax forms and instructions to update the cap table. Funds may move through escrow or directly by wire once documents are signed and any right of first refusal period has ended. Forge says that, for a direct transaction, funds are distributed after the stock transfer agreement is signed, usually within about one to five business days depending on banking details and holidays. Do not treat a signed term sheet or a matched bid as money in the bank. The sale is done when the transfer is recorded and the cash has cleared.",
          "Tax follows the gain. The IRS explains that when you sell a capital asset, the difference between your adjusted basis and the amount you realised is a capital gain or loss. Hold the asset for more than one year and the gain or loss is generally long-term. Hold it for one year or less and it is short-term, taxed as ordinary income. Employee equity adds layers: option exercises, restricted stock, an 83(b) election, incentive stock options and qualified small business stock can each change basis or character. This article is general information only, so take tax advice before you sign if the amount is material.",
          "Keep the full file after closing: agreements, consents, proof of payment, basis records, acquisition dates and any tax forms you receive. Report the sale as your tax adviser directs, and set money aside for estimated tax if needed. Then step back and judge the result on net proceeds and certainty, not on the highest headline valuation you once saw. Selling some private shares early can turn paper wealth into real diversification. It can also cap your gain if the company later lists at a far higher price. Both outcomes are possible, which is why the decision deserves the same care as the paperwork.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you sell privately held stock before an IPO?",
        a: "Sometimes. The usual routes are a company tender offer, a private secondary marketplace or broker, or a direct sale to an approved buyer. The sale still needs company consent where your documents require it, a buyer who is eligible to hold restricted shares, and a legal basis for the resale.",
      },
      {
        q: "What is a right of first refusal on private shares?",
        a: "It gives the company, and sometimes existing investors, the right to buy your shares on the same terms you agreed with an outside buyer, before that buyer can. Forge notes that if the right is exercised, you sell to the company or existing stockholder instead of your original buyer.",
      },
      {
        q: "How long does selling pre-IPO stock take?",
        a: "Weeks rather than minutes. Forge says a direct transaction on its marketplace often takes about 45 to 60 calendar days or more once matched with an investor, with the right of first refusal usually the longest step. A company tender offer runs to its own stated window.",
      },
      {
        q: "Why is the private sale price lower than the last valuation?",
        a: "The last funding round usually priced preferred shares with extra rights, while employees and early holders often sell common shares. Buyers also discount for illiquidity, limited information and exit risk. Recent secondary trades and tender prices are better guides than a headline valuation.",
      },
      {
        q: "How is selling private stock taxed?",
        a: "Generally as a capital gain or loss, based on the difference between your adjusted basis and the amount you realised. The IRS treats a gain on an asset held for more than one year as long-term and a gain on an asset held for one year or less as short-term. Option and restricted stock history can change the answer, so take advice on your facts.",
      },
    ],
    sources: [
      { label: "SEC: Private Secondary Markets", url: "https://www.sec.gov/resources-small-businesses/capital-raising-building-blocks/private-secondary-markets" },
      { label: "Forge: How to sell private shares on Forge, a complete guide", url: "https://forgeglobal.com/insights/private-market-education/how-to-sell-private-shares-on-forge-a-complete-guide/" },
      { label: "Nasdaq Private Market: Private Company Tender Offers", url: "https://www.nasdaqprivatemarket.com/liquidity/" },
      { label: "IRS: Topic no. 409, Capital gains and losses", url: "https://www.irs.gov/taxtopics/tc409" },
    ],
    status: "published",
  },
  {
    slug: "bar-stock-storage",
    title: "Bar Stock Storage: How to Choose a Bar Stock Rack for Steel Bar",
    excerpt:
      "Bar stock storage works best in a rack matched to length, weight and picking style. Compare vertical, horizontal and cantilever steel bar racks.",
    category: "stock-management",
    primaryKeyword: "bar stock storage",
    secondaryKeywords: ["bar stock rack", "steel bar stock storage racks", "vertical bar rack", "cantilever rack bar stock"],
    publishedAt: "2026-12-19",
    updatedAt: "2026-12-19",
    readingMinutes: 7,
    image: "/images/bar-stock-storage.svg",
    imageAlt:
      "Steel bar stock stored upright in a vertical rack beside horizontal cantilever arms, with labels for length, weight and arm capacity",
    intro:
      "Good bar stock storage keeps long metal lengths off the floor, separated by size and grade, and secured so they cannot roll, slide or fall. For short cut lengths picked one piece at a time, a vertical bar rack usually saves the most floor space. For full lengths and heavy bundles, a horizontal or cantilever rack is normally the safer choice, provided each arm and upright is rated for the load.",
    takeaways: [
      "Match the rack to the longest and heaviest material you hold, not the average piece. Length, bundle weight, arm depth and picking method decide the design.",
      "Vertical racks suit shorter lengths and one-piece picking. One all-steel model stores bars up to 10 feet long with a 3,000 pound capacity, while a combination model stores bars up to 12 feet.",
      "On a cantilever rack, capacity falls as arm length rises. In one published range, a 12 inch arm is rated at 1,000 pounds and a 48 inch arm at 300 pounds in the same series.",
      "Stored material must not create a hazard. Federal rules require tiered bundles to be stable and secure against sliding or collapse, and aisles to stay clear.",
    ],
    sections: [
      {
        heading: "Start with the bar, not the rack catalog",
        paragraphs: [
          "Bar stock is awkward stock. It is long, dense and often smooth, so a small pile can weigh far more than it looks and round bar can roll without much encouragement. Before you compare steel bar stock storage racks, list what you actually hold. Note the longest length, the heaviest bundle, the shapes involved, such as round, flat, square, hex, tube and angle, and how often each size is picked. A workshop cutting short lengths for daily jobs has a different problem from a distributor receiving full bundles by forklift.",
          "Separate full lengths from offcuts in that list. Full lengths need support along their length and room to load and remove them safely. Offcuts and drops need quick access, clear labels and a limit on how long they stay. Mixing the two in one bay is how useful material disappears behind newer stock, and how staff end up pulling a lower bar out from under a pile. Our stock management section covers the wider system, and the stock labeling guide covers the labels that keep each bay honest.",
          "Also measure the route, not just the storage footprint. A rack can fit against a wall and still be unusable if a 12 foot bar cannot turn from the door, clear a machine or pass a column. Check ceiling height for vertical storage, forklift turning space for horizontal storage, and whether bar ends will project into a walkway. OSHA guidance on materials handling says not to store pipes and bars in racks that face main aisles, because removing supplies can create a hazard for passersby. That one layout point rules out many convenient-looking wall positions.",
        ],
      },
      {
        heading: "Vertical bar racks for shorter lengths and daily picking",
        paragraphs: [
          "A vertical bar rack stores lengths upright in divided bays, a little like books on a shelf. It suits machine shops, maintenance stores and fabricators who keep a range of sizes and pick one or two pieces at a time. Because the bars stand on end, the floor footprint stays small and each size can have its own divider. The trade-off is height and handling. Staff lift or tilt each length out by hand, so very long or heavy bars become hard to control, and the top of the bar needs clear space above the rack.",
          "Catalog examples show the scale. Kleton all-steel racks listed by Tenaquip include a vertical model with four 24 inch deep dividers, overall dimensions of 48 inches wide by 24 inches deep by 60 inches high, for bars up to 10 feet long and a 3,000 pound capacity. A combination vertical rack in the same range stores bars up to 12 feet long, adds three shelves for small parts, and is also rated at 3,000 pounds. Treat those figures as examples of one range, not as a standard. Another maker may rate a similar-looking rack quite differently.",
          "Vertical storage works best when each bay holds one size and grade, with the label at eye level and the shortest usable offcuts at the front. Keep heavy, large-diameter bar low in the sense that it should be easy to reach without climbing, and never let bars lean at a steep angle against a divider that was meant only to separate them. If staff need a step to reach the top of a bar, or two people struggle to control a length as it comes out, the material has outgrown vertical storage and belongs in a horizontal rack.",
        ],
        subsections: [
          {
            heading: "When vertical storage is the wrong answer",
            paragraphs: [
              "Avoid upright storage for full bundles, for bar that arrives and leaves by forklift, and for lengths that staff cannot lower safely by hand. It is also a poor fit where bars vary widely in length, because short pieces sink out of sight behind long ones. A separate offcut rack near the saw, with a clear rule for scrapping or reusing drops, usually works better than one tall rack trying to do both jobs.",
            ],
          },
        ],
      },
      {
        heading: "Horizontal and cantilever racks for full lengths and bundles",
        paragraphs: [
          "A horizontal bar rack stores lengths lying flat on arms or shelves. Small workshop models use fixed levels. The Kleton horizontal rack in the Tenaquip listing stores bars up to 10 feet long on 9 inch deep arms, with nine storage levels at 6 inch intervals and a capacity of 1,800 pounds. That kind of rack suits a shop with a modest range of sizes, where each level holds one size and staff slide pieces out from the end or lift them from the front.",
          "For longer, heavier or more varied stock, cantilever racking is the usual step up. Arms project from upright columns with no front beam in the way, so a forklift or crane can place a bundle across several arms and staff can see each level from the aisle. CustomMHS, a distributor of MECO cantilever racks, describes the system as storage for lumber, pipe, tubing, bar stock and other long or irregular material, with single-sided and double-sided uprights and arm lengths from 12 to 60 inches across selected models. Single-sided racks sit near a wall and load from one side. Double-sided racks stand in open floor space and load from both sides.",
          "Arm shape matters for round stock. Straight arms suit flat bar, angle and other material that stays where it is put. Inclined arms, often with a retaining lip, are made for pipe, tube and round bar that could roll. A lip is there to retain material, not to carry its weight, so the bundle still needs to sit properly on the arm. If round bar can roll off the front when a neighboring piece is removed, the rack, the arm angle or the loading pattern needs to change.",
        ],
      },
      {
        heading: "Capacity: the number that decides whether a rack is safe",
        paragraphs: [
          "Rack capacity is not one number. On a cantilever rack you need the rating for each arm at its actual length, the rating for each upright with all its levels loaded, and the weight each bundle places on the arms under it. A bundle spread evenly across four arms loads each arm with roughly a quarter of its weight. The same bundle resting mainly on two arms, because the bar is short or the arms are unevenly spaced, loads those two arms far more. Short, dense bar is often the case that catches people out.",
          "Arm length changes the rating a lot. In the MECO figures published by CustomMHS, Series 1000 straight arms are rated at 1,000 pounds at 12 inches, 600 pounds at 24 inches and 300 pounds at 48 inches. A heavier series in the same table rates a 24 inch arm at 2,000 pounds. The lesson is plain. Choose the shortest arm that supports the depth of material you store, then check the rating at that length. A deep arm bought for flexibility can quietly halve the load the rack may carry.",
          "The same care applies to simple bar racks. A total capacity of 3,000 pounds does not mean every bay, level or divider can take 3,000 pounds, and a mobile rack rating usually assumes the load is evenly distributed. The Tenaquip listing says exactly that for its mobile pipe and bar racks. Ask the supplier what the rating covers, whether it is per level, per bay or for the whole unit, and how the rack must be anchored. MECO, for example, requires Series 1000 upright bases to be anchored to the floor through the holes provided, and says uprights must never be attached to walls, columns or other structures.",
        ],
      },
      {
        heading: "Layout, labeling and day-to-day control",
        paragraphs: [
          "Place the rack where material arrives and where it is used, with a clear loading zone that is not also a walkway. Keep bar ends inside the rack footprint or guard them where people pass, because a projecting end at head or shoulder height is easy to miss. Leave room to pull a length straight out before turning it. If staff have to angle a bar across an aisle to free it, the rack is too close to whatever stands opposite, whatever the floor plan says.",
          "Label every bay and level with material, grade, size and length, and keep one size per location where you can. Color coding by grade can help, but the written label is what prevents a costly mistake when two alloys look alike. Record the location in your stock system as well. Barcode stock management software can track bar by bundle or length if your volumes justify it, and our replenish stock guide covers reorder points, which matter here because long lead times tempt shops to overstock heavy material in the wrong rack.",
          "Set a simple rule for offcuts. Mark the grade and size on the bar itself when it is cut, put it in the offcut rack the same day, and review that rack on a schedule. Unmarked drops become scrap in practice, because no one can trust what they are, and they still take up the safest, most accessible space. Good bar stock storage is as much about removing what you no longer need as it is about buying the right rack.",
        ],
      },
      {
        heading: "Safety checks that should become routine",
        paragraphs: [
          "Federal rules set the baseline in plain terms. Under 29 CFR 1910.176, storage of material shall not create a hazard, and bundles stored in tiers must be stacked, blocked, interlocked and limited in height so they are stable and secure against sliding or collapse. Aisles and passageways must be kept clear, with safe clearances where mechanical handling equipment is used. OSHA guidance adds a point written for this exact material: stack and block poles, structural steel, bar stock and other cylindrical materials to prevent spreading or tilting, unless they are in racks.",
          "Turn that into a short inspection habit. Look for bent arms, cracked welds, loose anchors, leaning uprights and damaged dividers, and take a damaged rack out of use until the maker or a qualified person says it is fit to load again. Check that loads sit evenly, that no level is loaded past its rating, and that round bar cannot roll. Keep the floor around the rack clear of offcuts, banding and oil, and make sure gloves and eye protection are used when handling cut ends, which are often sharp and burred.",
          "Finally, train the people who load the rack, not just the people who pick from it. Most rack damage happens during loading, when a forklift places a bundle unevenly or clips an arm. Agree where each size lives, how bundles are spread across arms, and who may change the layout. A bar stock rack chosen for the longest, heaviest and most awkward material you hold, labeled clearly and inspected often, will keep steel where it belongs and make the right length easy to find.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the best way to store bar stock?",
        a: "Store it in a rack matched to its length, weight and picking style. Vertical racks suit shorter lengths picked one piece at a time. Horizontal and cantilever racks suit full lengths and heavy bundles. In every case, separate sizes and grades, label each location, and secure round bar so it cannot roll.",
      },
      {
        q: "How much weight can a bar stock rack hold?",
        a: "It depends on the model and how the rating is stated. Examples in one all-steel range include a vertical rack rated at 3,000 pounds and a horizontal rack rated at 1,800 pounds. On cantilever racks, check the rating per arm at its actual length and the rating per upright, not just a headline total.",
      },
      {
        q: "Should steel bar be stored vertically or horizontally?",
        a: "Vertically for shorter lengths that staff can lift and lower safely by hand, where floor space is tight. Horizontally for full lengths, heavy bundles and forklift handling. If a length is hard to control coming out of a vertical rack, it belongs in horizontal storage.",
      },
      {
        q: "What arm length do you need for cantilever bar storage?",
        a: "The shortest arm that supports the depth of material on that level. Longer arms carry less: in one published range, capacity falls from 1,000 pounds at 12 inches to 300 pounds at 48 inches in the same series. Confirm the rating at the exact arm length before ordering.",
      },
      {
        q: "Can bar stock be stored on the floor?",
        a: "It is a poor practice and can breach safety rules. OSHA guidance says to stack and block bar stock and other cylindrical materials to prevent spreading or tilting unless they are in racks, and federal rules require stored material to be stable and secure against sliding or collapse. A rack also protects the material and keeps aisles clear.",
      },
    ],
    sources: [
      { label: "Tenaquip: Kleton Bar Storage Racks", url: "https://www.tenaquip.com/pdfs/bgt21/eng/1816.pdf?1619021160=" },
      { label: "CustomMHS: MECO Cantilever Racks for Lumber, Pipe and Bar Stock", url: "https://www.custommhs.com/cantilever-racking" },
      { label: "OSHA: Materials Handling and Storage, Publication 2236", url: "https://obis.osha.gov/Publications/OSHA2236/osha2236.html" },
      { label: "Cornell LII: 29 CFR 1910.176, Handling materials, general", url: "https://www.law.cornell.edu/cfr/text/29/1910.176" },
    ],
    status: "published",
  },
  {
    slug: "stock-fraud-attorneys",
    title: "Stock Fraud Attorneys: How to Choose One and What They Charge",
    excerpt:
      "Stock fraud attorneys assess broker misconduct and pursue recovery, often in FINRA arbitration. Here is how to choose one and what fees to expect.",
    category: "finance",
    primaryKeyword: "stock fraud attorneys",
    secondaryKeywords: ["stock fraud attorney", "attorney stock fraud", "securities arbitration attorney", "FINRA arbitration attorney"],
    publishedAt: "2026-12-20",
    updatedAt: "2026-12-20",
    readingMinutes: 7,
    image: "/images/stock-fraud-attorneys.svg",
    imageAlt:
      "Account statements, trade confirmations and notes beside a checklist of questions to ask a stock fraud attorney about experience, fees, forum and deadlines",
    intro:
      "A stock fraud attorney represents investors who believe a broker, adviser or firm misled them or mishandled their account. Most brokerage disputes are decided in FINRA arbitration rather than court, and many investor attorneys work on a contingency fee, so they are paid a percentage only if money is recovered. Choose one with investor-side securities experience, and get the fee, case costs and filing deadline confirmed in writing before you sign.",
    takeaways: [
      "FINRA says you should consider hiring an attorney for arbitration or mediation, because brokerage firms are generally represented by an attorney even if you are not.",
      "Claim size shapes the FINRA process. Claims of up to 50,000 dollars may use simplified arbitration on written materials, while claims over 100,000 dollars require a hearing before three arbitrators.",
      "Contingency fees are common but not standard. One investor firm states its percentage usually ranges from 25 percent to 40 percent, depending on size, complexity and stage of resolution, with case costs handled separately.",
      "Recovery is never guaranteed. The SEC notes that not all harmed investors recover money, and those who do may receive substantially less than their losses.",
    ],
    sections: [
      {
        heading: "What a stock fraud attorney actually does",
        paragraphs: [
          "Stock fraud is a broad label. In practice, an attorney stock fraud search usually means the investor thinks someone in the securities business caused the loss, not simply that a share price fell. Common claims involve misrepresentation, unsuitable recommendations, excessive trading, unauthorized trades, failure to supervise, or selling a product whose risks were not explained. A market loss on a suitable investment is painful, but it is not by itself a legal claim. The first job of the attorney is to separate those two situations.",
          "That assessment starts with documents. Expect to be asked for account opening forms, monthly statements, trade confirmations, prospectuses or offering documents, emails, text messages and notes of conversations. The attorney compares what you were told, what your stated goals and risk tolerance were, and what happened in the account. PIABA, the Public Investors Advocate Bar Association, advises investors to gather documents and details about what occurred before a consultation, and to ask about experience in cases like their own. Our finance section covers the wider services around the market, and this guide sits in that part of the site for the same reason. Hiring a lawyer is a regulated, fact-specific decision.",
          "If the claim has merit, the attorney identifies who can be pursued and where. A claim against a FINRA member brokerage firm or its broker usually goes to FINRA arbitration, because account agreements commonly require it. A claim against an investment adviser who is not a FINRA member may follow the advisory agreement into another arbitration forum or court. A claim about a public company whose stock collapsed after fraud came to light may belong in a securities class action instead. Those routes have different defendants, deadlines and costs, so forum selection is legal work, not paperwork.",
        ],
      },
      {
        heading: "FINRA arbitration, mediation and court",
        paragraphs: [
          "FINRA describes arbitration as similar to going to court, but more efficient and less complex. There is a discovery process, there may be hearings, parties may testify under oath, and arbitrators issue a final and binding decision. FINRA also notes that an arbitration typically takes about 12 months. That is a guide, not a promise for any one case. Settlement can end a case much sooner, and a contested hearing can take longer to schedule.",
          "The amount claimed decides how the case is heard. FINRA states that claims involving more than 100,000 dollars require a hearing decided by a panel of three arbitrators. Smaller claims are decided by one arbitrator, and claims of up to 50,000 dollars may be decided through simplified arbitration, with the arbitrator reviewing written materials without a hearing. For a smaller claim, the quality of the written statement and documents matters a great deal, because there may be no chance to explain the story in person.",
          "Mediation is different. Both sides must agree to it, a neutral mediator helps them negotiate, and nothing is binding until a settlement agreement is signed. FINRA reports that more than 80 percent of its mediations result in a settlement and that most take a little over three months. That figure describes cases that entered mediation, not every investor claim. An attorney can advise whether mediation makes sense early, after documents are exchanged, or not at all. Court remains relevant for some adviser, issuer and non-member claims, and for class actions, but an attorney should explain why a case belongs there before filing.",
        ],
        subsections: [
          {
            heading: "Deadlines can decide the case before the merits",
            paragraphs: [
              "Time limits are strict and they are not all the same. FINRA arbitration has a six-year eligibility rule for claims, and federal and state laws set their own limitation periods, some of them shorter. A complaint to FINRA, the SEC or a state regulator does not by itself file your claim for money. If the events are more than a few years old, ask about deadlines at the first call, not after weeks of document gathering.",
            ],
          },
        ],
      },
      {
        heading: "What stock fraud attorneys charge",
        paragraphs: [
          "Many investor attorneys offer a free first consultation and take accepted cases on contingency. That means no attorney fee unless money is recovered by settlement or award, in exchange for a percentage of the recovery. Percentages vary by firm and case. As one published example, Pasieczny Law LLC states that its contingency percentage usually ranges from 25 percent to 40 percent, depending on the size and complexity of the case and where in the process it is resolved. Treat that as one firm's stated range, not a market rate you are entitled to. A smaller or harder case may be offered different terms, or declined.",
          "Ask what the percentage applies to and what sits outside it. Case costs can include FINRA filing fees, hearing fees, expert witnesses, travel and document costs. The same firm notes that clients usually pay out-of-pocket expenses, that filing fees and expert fees are often the largest, and that significant costs need prior agreement under its fee agreement. Other firms advance costs and deduct them from any recovery. Either approach can be fair. What matters is that the written agreement says who pays, when, whether costs are owed if the case is lost, and whether the percentage changes if the case settles early or goes to a hearing.",
          "Hourly and flat fees also exist. Hourly billing suits an investor who wants advice only, or a large claim where paying by the hour could cost less than a percentage. A flat fee can suit limited work, such as preparing a smaller claim to be decided on the papers. If you cannot afford an attorney and have a smaller claim, FINRA lists law school securities arbitration clinics that represent qualified parties under attorney supervision. Each clinic sets its own eligibility rules, including claim size and household income, so check those limits before relying on that route.",
        ],
      },
      {
        heading: "How to choose an attorney, step by step",
        paragraphs: [
          "Start with investor-side experience. Securities arbitration has its own rules, discovery practice and arbitrator selection process, and a general litigator may not know them. FINRA points investors to the American Bar Association, PIABA and state, county or city bar associations for referrals, while making clear that FINRA staff cannot endorse or recommend a specific attorney. PIABA says it was formed in 1990 to represent investors in securities industry disputes, and its directory can be searched by state or ZIP code. A directory listing is a starting point for a shortlist, not proof that a lawyer suits your case.",
          "Then interview two or three attorneys if the amount justifies it. Ask how much of their practice is for investors rather than firms, how many FINRA cases they have handled, who will do the work, how they value losses, and what weaknesses they see in your facts. A careful attorney will ask about your investment experience, income needs, risk tolerance and what the broker said, because the defence will. Be wary of anyone who guarantees recovery, quotes a settlement figure before seeing statements, or pressures you to sign the same day. Past results do not guarantee a similar outcome.",
          "Check the basics as you would with any professional. Confirm the attorney is licensed and in good standing, ask whether local counsel is needed if the hearing is in another state, and read the fee agreement in full. FINRA notes that in some jurisdictions an out-of-state attorney cannot represent a client in arbitration without being admitted to the appropriate bar. That is a routine point for experienced firms to handle, but it should be addressed openly. Also ask how often you will hear updates and who to contact with questions. A claim can run for a year, and silence is hard to live with when the money matters.",
        ],
      },
      {
        heading: "What recovery can look like, and its limits",
        paragraphs: [
          "Recovery can come from a negotiated settlement, a mediation settlement, an arbitration award, a court judgment, a class action settlement, or a regulator-led distribution. The SEC explains that successful enforcement actions can lead to disgorgement funds or Fair Funds for harmed investors, and that private class actions are separate from SEC actions. It also gives the honest limit in plain terms: not all harmed investors will be able to recover money, and investors who do may receive substantially less than their losses. Where the wrongdoer has spent the money or has no assets, even a strong claim may collect little.",
          "That is why the attorney should assess collectability as well as liability. A claim against a solvent brokerage firm for a broker's misconduct is different from a claim against an unregistered scammer overseas. In the second situation, reporting to regulators and law enforcement may still help others, but a contingency attorney may not be able to recover funds that no longer exist. The SEC also warns that harmed investors are targeted by recovery scams and government impersonators who demand upfront payment. A legitimate attorney will have a verifiable licence, a written fee agreement and no reason to ask you to pay a stranger to release your own money.",
          "Bring a clean file to the first consultation and you will get a better answer faster. Include a short timeline, the account statements covering the period, any document you signed, and anything in writing that shows what you were promised. Keep originals and send copies. This article is general information only, not legal or financial advice. For a decision about your own claim, speak to a licensed attorney who has seen your documents and can apply the deadlines and rules of your state to your facts.",
        ],
      },
    ],
    faqs: [
      {
        q: "How much does a stock fraud attorney cost?",
        a: "Many work on contingency, taking a percentage of any recovery and no attorney fee if nothing is recovered. One investor firm states its percentage usually ranges from 25 percent to 40 percent depending on size, complexity and stage. Case costs such as filing and expert fees may be separate, so read the written fee agreement before signing.",
      },
      {
        q: "Do stock fraud cases go to court or FINRA arbitration?",
        a: "Claims against FINRA member brokerage firms and their brokers usually go to FINRA arbitration, because account agreements commonly require it. Claims against some investment advisers, issuers or unregistered parties may go to another arbitration forum or court, and public company fraud may lead to a class action. An attorney should identify the right forum from your agreements.",
      },
      {
        q: "How long does FINRA arbitration take?",
        a: "FINRA says an arbitration typically takes about 12 months, and most mediations take a little over three months. Settlement can end a case sooner. The timetable for a specific claim depends on its size, the documents, arbitrator scheduling and whether it settles.",
      },
      {
        q: "Can I file a FINRA claim without an attorney?",
        a: "Yes, investors may represent themselves. FINRA still advises considering an attorney, because brokerage firms are generally represented by one. For smaller claims that cannot support a contingency fee, FINRA lists law school securities arbitration clinics that help qualified parties under attorney supervision.",
      },
      {
        q: "Will reporting stock fraud to the SEC or FINRA get my money back?",
        a: "Not by itself. Regulators can investigate, bring enforcement actions and sometimes distribute recovered funds, but the SEC notes that not all harmed investors recover money and some receive substantially less than their losses. A regulatory complaint also does not replace filing your own claim before its deadline.",
      },
    ],
    sources: [
      { label: "FINRA: Find an Attorney", url: "https://www.finra.org/arbitration-mediation/about/find-attorney" },
      { label: "FINRA: Overview of Arbitration and Mediation", url: "https://www.finra.org/arbitration-mediation/about/arbitration-vs-mediation" },
      { label: "Investor.gov: How Victims of Securities Law Violations May Recover Money", url: "https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/investor-bulletin-how-victims-securities-law-violations-may-recover-money-1" },
      { label: "PIABA: Your Guide to Finding an Attorney Through the PIABA Network", url: "https://piaba.org/finding-an-attorney/" },
      { label: "Pasieczny Law LLC: Questions and Answers", url: "https://www.investordefenders.com/questions-answers/" },
    ],
    status: "published",
  },
  {
    slug: "stock-picking-ladder",
    title: "Stock Picking Ladder and Stock Picking Carts: How to Choose the Right One",
    excerpt:
      "A stock picking ladder combines steps with shelves for picked stock. Compare ladder carts and picking carts by height, capacity and aisle space.",
    category: "stock-management",
    primaryKeyword: "stock picking ladder",
    secondaryKeywords: ["stock picking carts", "stock picking ladder cart", "order picking cart", "rolling stock picking ladder"],
    publishedAt: "2026-12-21",
    updatedAt: "2026-12-21",
    readingMinutes: 7,
    image: "/images/stock-picking-ladder.svg",
    imageAlt:
      "A rolling stock picking ladder with shelves under the steps beside a multi-shelf stock picking cart, labelled with top step height and load limits",
    intro:
      "A stock picking ladder is a rolling ladder with built-in shelves, so a worker can climb to high stock, place picked items on a shelf, and move to the next bay without carrying cartons down the steps. A stock picking cart has no steps. It is a multi-shelf trolley for carrying several orders at ground level. Choose the ladder cart when height is the problem, and the plain cart when sorting and carrying are the problem.",
    takeaways: [
      "Stock picking ladders in current ranges run from 6 to 12 steps, with top step heights from 60 to 120 inches. Two shelves are typical on 6 to 7 step models and three shelves on taller models.",
      "Capacity has three numbers, not one. One range allows 450 pounds on the stairway and platform and 600 pounds in total, while another allows 300 pounds on the ladder, 200 pounds on the shelves and 500 pounds combined.",
      "A plain stock picking cart can carry far more weight at ground level. One multi-shelf order picking truck is rated at 3,600 pounds, with three to five shelves for keeping orders apart.",
      "OSHA treats a rolling ladder as a mobile ladder stand. It must be locked against movement before climbing, inspected before first use in each shift, and never moved while a worker is on it.",
    ],
    sections: [
      {
        heading: "Ladder cart or picking cart: name the job first",
        paragraphs: [
          "These two products solve different halves of the same shift. The stock picking ladder cart gives safe access to stock stored above shoulder height and a place to stage what you pick. The shelves usually sit under or behind the steps, so picked cartons travel with the ladder instead of being carried down one at a time. That matters in parts rooms, retail stockrooms and distribution centres where the same worker picks, moves and picks again all day.",
          "A stock picking cart, also sold as an order picking cart or truck, stays on the floor. Its job is to carry several orders, totes or categories in one run and keep them apart. If your pickers already reach the stock from the floor and the real cost is walking back to a packing bench, a cart will help more than a ladder. If they climb a stepladder with a carton in one hand, the ladder cart is the safer answer. Our stock management section covers the wider system around both, from labels to replenishment.",
          "Some operations need both. A ladder cart works the high bays in one aisle, while a multi-shelf cart collects completed orders at the aisle end. Buying one of each in the right size usually beats buying a tall ladder cart and then using it as a general trolley, because the ladder shelves are sized for staging picks, not for moving bulk stock across the building.",
        ],
      },
      {
        heading: "How stock picking ladders are sized",
        paragraphs: [
          "Size starts with the top step height, which is where the worker stands, not the height of the handrail and not the reach. In the Ballymore SPL range listed by Platforms and Ladders, models run from 6 steps with a 60 inch top step to 12 steps with a 120 inch top step. Overall height is higher, from 93 inches on the 6 step model to 153 inches on the 12 step model, because the handrails rise above the platform. Check that overall figure against doors, sprinklers, lights and low beams before you order, not after delivery.",
          "Step width and top step depth decide how the ladder feels in use and how much floor it takes. The same range offers 16 inch or 24 inch tread widths and a 14 inch or 21 inch deep top step. A 24 inch tread with a 21 inch top step gives the most room to turn with a carton, but the base grows with it. The 6 step model in that size is 32 inches wide by 55 inches long overall, and the 12 step model is 32 by 93 inches. Measure your narrowest aisle and the turning space at its end. A ladder that cannot turn in the aisle will be dragged, left in the way, or not used.",
          "Shelf count follows step count. Two shelves are standard on 6 to 7 step models and three shelves on 8 step and taller models in both ranges checked for this guide. Cotterman Series 5000 uses 24 by 24 inch package shelves and adds a 10 inch folding work shelf. Think about what will actually sit on those shelves. Small parts in totes suit a ladder cart well. Long, bulky or fragile cartons may still need a separate cart at the foot of the ladder.",
        ],
        subsections: [
          {
            heading: "A simple height check before you buy",
            paragraphs: [
              "Stand at the rack and note the highest shelf your team picks from every week, not the highest shelf in the building. The top step should put that shelf between waist and shoulder height for the worker. If the worker must reach well above the head or lean out from the platform, the ladder is too short or the stock belongs lower. Fast-moving lines are usually better moved down than picked from a taller ladder.",
            ],
          },
        ],
      },
      {
        heading: "Capacity: read all three numbers",
        paragraphs: [
          "This is where buyers get caught. A stock picking ladder has a ladder limit, a shelf limit and a combined limit, and all three apply at once. CustomMHS, which sells both ranges, states the point plainly. On the Ballymore SPL, neither the 450 pound ladder limit nor the 300 pound shelf limit may be exceeded, and the combined load must stay at or below 600 pounds. On the Cotterman Series 5000, the limits are 300 pounds for the ladder, 200 pounds for the shelving and 500 pounds combined.",
          "So the combined figure is not the sum of the other two, and it is not spare capacity you can spend where you like. A heavy worker holding a heavy carton counts against the ladder limit. Stock already staged on the shelves counts against the shelf limit and the combined limit at the same time. If your picks are dense, such as drinks, paint, fasteners or books, weigh a typical full shelf before choosing. Light cartons can still fill the shelves by volume long before they trouble the weight limit.",
          "Tread choice is the other detail worth a minute. Perforated tread suits dry indoor areas and is common in retail and storerooms. Serrated grating gives the most grip and lets debris fall through, which suits shop floors and dusty or wet areas. Expanded metal is also self-cleaning and widely used in warehouses. Abrasive mat tread is a solid step with a non-slip surface, often chosen where street shoes are normal. Match the tread to your floor and footwear, and keep steps clean. No tread removes slip risk on a dirty ladder.",
        ],
      },
      {
        heading: "What a good stock picking cart does",
        paragraphs: [
          "A plain picking cart earns its place by cutting trips and mix-ups. The Little Giant multi-shelf order picking truck listed by CustomMHS has three, four or five all-welded steel shelves, sizes from 24 by 36 inches up to 30 by 72 inches, and a total rating of 3,600 pounds. That rating is far beyond what one person should push as a routine load, so treat it as headroom for durability rather than a target. The useful point is the shelf layout. Separate shelves let a picker keep orders, totes or categories apart during one run, which is where errors usually creep in.",
          "Shelf edge style matters more than it sounds. A retaining lip helps stop cartons and bins creeping during starts, stops and turns. Flush edges let bulky cases slide on and off from the side without lifting over a lip. Small details help too. That truck has a writing shelf for notes, scanners and pick tickets, plus a sloped storage pocket for paperwork. If your team still works from printed pick lists, a place to put the list down is not a luxury. It is what stops lists being balanced on cartons and lost.",
          "Wheels decide how the cart feels by the end of a shift. Large casters roll more easily over joints and small debris, and the wheel material should suit your floor. The example above uses 6 by 2 inch phenolic casters, described as non-marking and low in rolling resistance on smooth floors, but poor at absorbing vibration over rough surfaces. Load heavier items low, keep the load inside the shelf edges, and check that the cart turns in your aisles when loaded, not just when empty in a showroom.",
        ],
      },
      {
        heading: "Safety rules that apply to rolling ladders",
        paragraphs: [
          "In the United States, OSHA covers these ladders under 29 CFR 1910.23 as mobile ladder stands. The steps must be at least 16 inches wide, with a rise of not more than 10 inches and a depth of not less than 7 inches. Handrails and midrails are required in the platform area where the platform is 4 to 10 feet high, and guardrails and toeboards are required above 10 feet. A ladder bought for a 12 foot top step is therefore a different piece of equipment from a short stockroom ladder, even if the catalogue photos look similar.",
          "Use rules are just as clear. OSHA guidance on mobile ladder stands says to engage the locking mechanism before stepping on, never move the stand while a worker is on it, keep steps and platforms slip resistant and clean, and not overreach or stand on handrails to gain height. Ladders must be inspected before first use in each work shift, and a ladder with structural defects must be taken out of service until repaired. Train each worker in the care, inspection, storage and use of the exact model you buy, including how its lock works.",
          "Layout helps safety as much as the ladder does. Park ladder carts where they do not block aisles, exits or forklift routes, and keep a clear area around the base while someone is climbing. Our stock labeling guide covers the location labels that cut searching time at height, and the barcode stock management software guide covers scanning at the shelf, which removes the need to carry paperwork up the steps. Less time on the ladder, with both hands freer, is a real safety gain.",
        ],
      },
      {
        heading: "Choosing between models: a short checklist",
        paragraphs: [
          "Start with the highest regular pick and choose a top step height that puts it between waist and shoulder. Then check overall height against doors and ceilings, base size against your narrowest aisle, and shelf size against your largest regular carton or tote. Weigh a typical shelf load and compare it with the shelf limit, the ladder limit and the combined limit. Finally, pick the tread for your floor, and confirm how the ladder locks, how it ships, and whether assembly is needed on site.",
          "For a plain cart, count how many orders or categories one run must keep apart, and choose shelf count from that number. Choose lip or flush shelves from how your cartons load, and caster type from your floor surface. In both cases, ask the supplier to confirm the exact model rating and dimensions in writing. Ranges change, options differ, and a photograph is not a specification.",
          "If most picks are at ground level and only a few lines sit high, consider moving those lines down before buying tall equipment. Slotting fast movers at waist height, covered in our replenish stock guide, often removes the climb altogether. Where height is unavoidable, a stock picking ladder with shelves is a sound, simple tool, provided it is sized to the aisle, loaded within all three limits, locked before climbing and inspected each shift.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is a stock picking ladder?",
        a: "It is a rolling ladder with built-in shelves, usually under or behind the steps. A worker climbs to high stock, stages picked items on the shelves, climbs down, and rolls the ladder to the next bay. Current ranges run from 6 to 12 steps, with two shelves on shorter models and three on taller ones.",
      },
      {
        q: "What is the difference between a stock picking ladder and a stock picking cart?",
        a: "The ladder cart gives access to high stock and carries picks on its shelves. A stock picking cart has no steps and carries several orders at ground level on multiple shelves. Choose the ladder when height is the problem and the cart when carrying and sorting are the problem. Many stockrooms use both.",
      },
      {
        q: "How much weight can a stock picking ladder hold?",
        a: "It depends on the model, and there are three limits. One range allows 450 pounds on the stairway and platform, 300 pounds on the shelves and 600 pounds combined. Another allows 300 pounds on the ladder, 200 pounds on the shelves and 500 pounds combined. All three limits apply at once.",
      },
      {
        q: "How tall should a stock picking ladder be?",
        a: "Choose by top step height, which is where the worker stands. It should put the highest regular pick between waist and shoulder height. Top step heights in current ranges run from 60 to 120 inches. Also check overall height, including handrails, against doors, ceilings and sprinklers.",
      },
      {
        q: "What safety rules apply to rolling stock picking ladders?",
        a: "OSHA covers them as mobile ladder stands under 29 CFR 1910.23. Lock the ladder against movement before climbing, never move it with a worker on it, inspect it before first use in each shift, and take defective ladders out of service. Handrails are required at platform heights of 4 to 10 feet, with guardrails and toeboards above 10 feet.",
      },
    ],
    sources: [
      { label: "Platforms and Ladders: Stock Picking Rolling Ladder", url: "https://platformsandladders.com/rolling-ladders/stock-picking-rolling-ladder/" },
      { label: "CustomMHS: Ballymore and Cotterman Stock Picking Rolling Ladders", url: "https://www.custommhs.com/stock-picking-rolling-industrial-safety-ladder-ballymore-cotterman" },
      { label: "CustomMHS: Little Giant Multi-Shelf Order Picking Truck", url: "https://www.custommhs.com/little-giant-multi-shelf-order-picking-truck/" },
      { label: "OSHA: Working Safely with Mobile Ladder Stands and Platforms", url: "https://www.osha.gov/sites/default/files/publications/shib092719.pdf" },
    ],
    status: "published",
  },
  {
    slug: "employee-stock-option-attorney",
    title: "Employee Stock Option Attorney: When You Need One and What They Do",
    excerpt:
      "An employee stock option attorney reviews grants, vesting, exercise deadlines and tax traps. Here is when to hire one and what to ask first.",
    category: "finance",
    primaryKeyword: "employee stock option attorney",
    secondaryKeywords: ["stock option attorney", "equity compensation attorney", "employee equity lawyer", "stock option lawyer"],
    publishedAt: "2026-12-22",
    updatedAt: "2026-12-22",
    readingMinutes: 7,
    image: "/images/employee-stock-option-attorney.svg",
    imageAlt:
      "An option grant, vesting schedule and exercise deadline checklist beside notes on incentive and nonqualified stock options for review by an attorney",
    intro:
      "An employee stock option attorney is a lawyer who reviews equity pay, usually for an employee, executive or founder, and sometimes for the company granting it. You most need one before you sign a grant or separation agreement, before a short exercise deadline runs out, or when tax and forfeiture rules could turn vested options into a loss. For a small, standard grant at a public company, a careful read and a tax adviser may be enough.",
    takeaways: [
      "The grant agreement and the equity plan control your rights, not the offer letter summary. Vesting, the exercise price, the post-termination window and transfer limits are all in those documents.",
      "Incentive stock options and nonqualified stock options are taxed at different times. The IRS says statutory options generally bring no income at grant or exercise, while most nonstatutory options bring income at exercise on the spread.",
      "Deadlines are the sharp edge. An 83(b) election for restricted stock or early-exercised shares must be filed no later than 30 days after the transfer, and vested options often expire soon after you leave.",
      "The company lawyer represents the company. If the amount matters or the terms are disputed, your own attorney should review the documents before you sign or pay to exercise.",
    ],
    sections: [
      {
        heading: "What an employee stock option attorney does",
        paragraphs: [
          "This is not a single licence or job title. The work sits where employment law, corporate law and tax law meet, and it is often described as equity compensation or executive compensation work. For an employee, the attorney reads the offer letter, the stock option agreement, the equity incentive plan and any shareholder or restricted stock documents, then explains what you actually have. That sounds basic, but it is where most surprises live. A promise of a percentage of the company in an email is not the same as a board-approved grant of a set number of options at a set exercise price.",
          "The National Center for Employee Ownership, known as NCEO, sets out the core terms plainly. Exercise is buying the stock under the option. The exercise price, also called the strike price, is usually the fair market value of the stock when the grant is made. The spread is the gap between that price and the market value when you exercise. Vesting is the service or performance condition you must meet before you may exercise, and the option term is how long you have before the option expires. An attorney checks each of those points against your documents, because a change in any one of them changes the value of the grant.",
          "Attorneys also negotiate. At hiring, that can mean the number of options, the vesting start date, credit for time already worked, acceleration if the company is sold, and a longer window to exercise after leaving. At exit, it can mean keeping vested options alive, extending a deadline, or settling a dispute over whether options were promised, granted, cancelled or forfeited. Our finance section covers the services around the market in the same plain way. The point is not to make equity sound simple. It is to show which document decides each question.",
        ],
      },
      {
        heading: "The moments when hiring one is worth it",
        paragraphs: [
          "The first moment is a senior or early hire at a private company, where options are a large part of pay and the shares cannot be sold on a market. Ask what percentage of the fully diluted shares the grant represents, when the board approved it, what the current fair market value is, and how often that value is updated. If the company will not share the share count, you cannot judge the grant, and an attorney can help you ask in a way that keeps the relationship intact. The same applies to a founder or early employee receiving restricted stock, where vesting and repurchase rights decide what you keep if you leave.",
          "The second moment is leaving, being laid off, or being asked to sign a separation or release agreement. Vested options usually must be exercised within a limited window after service ends, and unvested options are usually lost. The exact window is in your agreement, so do not rely on what a colleague had or what is common elsewhere. Exercising can require paying the exercise price and tax on shares you still cannot sell. An attorney can check whether the deadline can be extended, whether the termination was for cause as the plan defines it, and whether signing the release gives up an equity claim you meant to keep.",
          "The third moment is a sale, merger, public offering or tender offer. Options may be assumed by the buyer, cashed out, converted, accelerated or cancelled, and each outcome has different tax and timing effects. Acceleration terms matter here. Some grants vest faster on a change of control alone, and some only if you also lose your job after the sale. If the amount is material, have the deal documents read before the closing date, not after. Once options are cancelled in a transaction, getting them back is far harder than asking a question before it closes.",
        ],
        subsections: [
          {
            heading: "Disputes and documents that do not match",
            paragraphs: [
              "Call sooner if the paperwork does not match the promise. Examples include an offer letter naming one number of options and a grant naming another, a grant dated months after you started with no vesting credit, options described as incentive stock options that were granted to a contractor, or a company saying a grant was never approved. Keep copies of every document and email. An attorney will want the plan, the grant, board or committee approvals if you have them, and a short timeline of what was said and when.",
            ],
          },
        ],
      },
      {
        heading: "Incentive and nonqualified options, and why tax drives the advice",
        paragraphs: [
          "Options come in two main tax types. Incentive stock options, or ISOs, are statutory options for employees only. Nonqualified stock options, also called nonstatutory options or NSOs, can go to employees, directors, contractors and advisers. The IRS explains the basic split in Topic No. 427. With a statutory option, you generally include no amount in gross income when you receive or exercise it, although alternative minimum tax may apply in the year you exercise an ISO. With most nonstatutory options, there is no taxable event at grant, but at exercise you include in income the fair market value of the stock received, less what you paid.",
          "ISO tax benefits have conditions. NCEO lists the main ones. You must hold the stock at least one year after exercise and two years after the grant date for the full gain to be taxed as long-term capital gain. Only 100,000 dollars of options, measured by grant-date value, can first become exercisable in any calendar year, and any excess is treated as nonqualified. The exercise price must not be less than market value at grant, the option must be exercised within 10 years, and a holder of more than 10 percent of the voting power faces a price of at least 110 percent of market value and a term of no more than five years. Sell too early and the spread at exercise is taxed as ordinary income instead.",
          "Two further traps need advice before you act. First, an option priced below fair market value at grant can fall under the deferred compensation rules in Section 409A of the tax code, with tax and penalties falling on the holder. NCEO notes this risk for nonqualified options priced below fair market value. Second, early exercise and restricted stock can start a 30-day clock. The IRS Form 15620 instructions state that an 83(b) election must be filed no later than 30 days after the property was transferred, with a weekend and holiday rule. That election does not apply to an unexercised option or to restricted stock units. Missing the date cannot be fixed by asking nicely later.",
        ],
      },
      {
        heading: "Attorney, tax adviser or financial adviser: who does what",
        paragraphs: [
          "These roles overlap, but they are not the same. An attorney advises on legal rights and documents, negotiates terms, and represents you in a dispute. A tax adviser or accountant models what exercise and sale will cost in tax, including alternative minimum tax and state tax. A financial adviser helps you decide how much of your wealth should sit in one employer's stock and how an exercise fits your wider plans. For a large grant, the three may all be needed, and a good attorney will say so rather than guess at your tax bill.",
          "Watch whose lawyer is in the room. Company counsel drafts the plan and protects the company, even when the conversation feels friendly. Human resources can explain the process and deadlines, but they work for the employer too. If a company offers to pay for your own review, ask who chooses the attorney, who receives the advice, and whether there is a fee cap. Independent advice means the attorney takes instructions from you and keeps your information confidential from the company, within the usual legal limits.",
          "Cost should be agreed before work starts. Many employee-side reviews are done for a flat fee for a defined set of documents, while negotiation and disputes are usually hourly. Ask what the fee covers, how many calls and revisions are included, and what would make the bill grow. There is no standard price we can state honestly here, because it depends on the documents, the state and the amount at stake. A short paid review before signing is usually far cheaper than a dispute after a deadline has passed.",
        ],
      },
      {
        heading: "How to choose one and what to bring",
        paragraphs: [
          "Look for an attorney who regularly advises employees or executives on equity, not only companies, and who is licensed where you work or can work with local counsel. Ask how much of their practice is equity compensation, whether they have handled private company options and separation agreements, and whether they have any conflict with your employer. State bar associations can confirm a licence and standing. Be careful with anyone who values your options for you, promises a tax result, or tells you to exercise before reading the plan.",
          "Bring a clean file to the first call. Include the offer letter, option agreement, equity plan, any restricted stock or shareholder agreement, the latest statement of your vested and unvested options, and any separation or transaction documents. Add a one-page timeline with your start date, grant date, vesting dates and leaving date if there is one. Note the questions you need answered and the date by which you must decide. That preparation keeps the first meeting focused and the fee down.",
          "A simple checklist helps you judge the answer you get. Can the attorney state your vested number, exercise price, expiry date and post-termination deadline from the documents? Can they explain the tax type of the grant and what happens on a sale or a termination for cause? Can they name the next deadline and what happens if you miss it? If those answers are clear and in writing, you have something you can act on. Our guides on selling privately held stock and borrowing against private stock cover the later stage, once shares are owned and the question becomes whether they can be sold or pledged.",
        ],
      },
      {
        heading: "When you may not need an attorney",
        paragraphs: [
          "Not every grant needs a lawyer. A standard grant at a listed company, with a clear plan document, a modest value compared with your pay, and no dispute, can often be handled by reading the documents carefully and asking a tax adviser about exercise and sale. The same goes for a routine exercise of vested options in shares you can sell at once, where the tax withholding is handled through payroll or the broker. Spending legal fees there may add little.",
          "The balance changes when the shares are private, the amount is large, the deadline is short, or the documents are unclear. It also changes if you are a founder, an executive, on a work visa, or leaving under a separation agreement, because equity then interacts with control, immigration status or a release of claims. This article is general information only, not legal, tax or financial advice. For a decision about your own grant, use a licensed attorney and tax adviser who have read your documents and know your state and dates.",
        ],
      },
    ],
    faqs: [
      {
        q: "What does an employee stock option attorney do?",
        a: "They review and negotiate equity documents for an employee, executive or founder. That includes the grant, vesting schedule, exercise price, expiry and post-termination deadline, acceleration on a sale, and what happens if you leave or are dismissed. They also handle disputes where a promised grant was not made or vested options were cancelled.",
      },
      {
        q: "When should I hire a stock option attorney?",
        a: "Before signing a senior or early-stage offer where options are a large part of pay, before signing a separation or release agreement, before a short exercise deadline expires, and before a sale or public offering that will convert or cancel options. Also call promptly if the grant documents do not match what you were promised.",
      },
      {
        q: "What is the difference between ISOs and NSOs?",
        a: "Incentive stock options are for employees only and, if holding periods and other rules are met, the full gain can be taxed as long-term capital gain, although alternative minimum tax may apply at exercise. Nonqualified options can go to contractors and directors too, and the spread at exercise is taxed as ordinary income even if you do not sell the shares.",
      },
      {
        q: "How long do I have to exercise options after leaving?",
        a: "Your option agreement sets the window, so check that document rather than relying on a common figure. Vested options are usually lost if not exercised in time, and unvested options usually end when service ends. An attorney can check the deadline, whether an extension can be negotiated, and whether a separation agreement changes your rights.",
      },
      {
        q: "Does the company lawyer represent me?",
        a: "No. Company counsel represents the company, and human resources works for the employer. They can explain process and deadlines, but they do not protect your interests in a negotiation or dispute. If the amount matters, have your own attorney review the documents before you sign or pay to exercise.",
      },
    ],
    sources: [
      { label: "IRS: Topic No. 427, Stock Options", url: "https://www.irs.gov/taxtopics/tc427" },
      { label: "IRS: Form 15620, Section 83(b) Election", url: "https://www.irs.gov/pub/irs-pdf/f15620.pdf" },
      { label: "NCEO: Stock Options, ESPPs and Other Individual Equity Compensation Plans", url: "https://www.nceo.org/employee-ownership/equity-compensation" },
    ],
    status: "published",
  },
  {
    slug: "hex-die-stock",
    title: "Hex Die Stock: What It Is, Sizes and How to Use One",
    excerpt:
      "A hex die stock holds a hexagon threading die so you can cut or repair external threads by hand. Here are the sizes, the fit check and the method.",
    category: "stock-management",
    primaryKeyword: "hex die stock",
    secondaryKeywords: ["hexagon die stock", "die stock for hex dies", "hex die holder", "die wrench for hex dies"],
    publishedAt: "2026-12-23",
    updatedAt: "2026-12-23",
    readingMinutes: 7,
    image: "/images/hex-die-stock.svg",
    imageAlt:
      "A hex die stock with two handles holding a hexagon threading die, labelled with across-flats sizes and a set screw",
    intro:
      "A hex die stock is the two-handled holder that grips a hexagon threading die so you can turn it by hand to cut or repair an external thread on a rod, bolt or stud. It is sized by the die it takes, measured across the flats, not by the thread size. Common hex die stocks take 5/8 inch, 1 inch, 1-7/16 inch or 1-13/16 inch dies, so measure your die across the flats before you buy the holder.",
    takeaways: [
      "A die stock is also called a die wrench. McMaster-Carr describes die wrenches as tools that grip round or hex-shaped dies so you can turn them by hand, with at least one set screw to secure the die.",
      "Size means the die body, not the thread. Hex dies in the Irwin Hanson range come in 5/8 inch, 1 inch, 1-7/16 inch and 1-13/16 inch across the flats, and each size needs its matching stock.",
      "Length grows fast with size. One supplier lists a 5/8 inch hex die stock at 4-7/8 inches long and a 1-13/16 inch model at 22-1/2 inches, which decides whether it fits your working space.",
      "Hex dies suit maintenance and repair work and can be turned with a wrench or socket in tight space, while adjustable round dies in a stock give finer control of thread fit.",
    ],
    sections: [
      {
        heading: "What a hex die stock does",
        paragraphs: [
          "Threading work splits in two. A tap cuts an internal thread inside a hole. A die cuts or restores an external thread on the outside of a rod, bolt or stud. The die itself is a hardened ring with cutting teeth around its bore, and it needs something to hold it square and turn it under load. That holder is the die stock, also sold as a die wrench or die holder. A hex die stock is simply the version made for dies with six flat sides, known as hexagon or hex dies.",
          "The shape matters because the stock grips the die by those flats, much as a wrench grips a nut. A set screw locks the die in place so it does not turn inside the holder or drop out when you lift the tool. Two handles, one on each side, let you apply even pressure with both hands. That even pressure is the main reason to use a stock instead of a single wrench. It helps the die start square to the rod, and a die that starts crooked cuts a crooked thread that no amount of later care will fix.",
          "This is workshop stock in the physical sense, the same side of the site as our stock management section, bar stock storage guide and stock labeling guide. The naming overlap causes confusion in search results, so it is worth stating plainly. A hex die stock has nothing to do with shares. It is a hand tool for cutting threads in metal bar and fasteners.",
        ],
      },
      {
        heading: "Sizes: read the across-flats figure first",
        paragraphs: [
          "Every die carries two sizes, and buyers mix them up. The thread size, such as 1/2-13 or M10 by 1.5, describes the thread the die cuts. The body size describes the die itself. For a hex die, the body size is the distance across the flats, meaning from one flat side to the opposite flat side. The hex die stock must match that body size. A 1/2 inch thread die in a 1 inch hex body needs a 1 inch stock, and the same thread in a larger body needs a larger stock.",
          "Irwin Hanson lists its hexagon dies in four across-flats sizes: 5/8 inch, 1 inch, 1-7/16 inch and 1-13/16 inch. Small machine screw and small metric threads sit in the smaller bodies, and larger fractional and metric threads move up to the bigger ones. Other makers draw the lines slightly differently. ICS Cutting Tools lists combination stocks for 1 inch hex or round dies, for 1-1/2 inch hex dies, and for 1-7/8 inch hex dies. That is why measuring your own die with a caliper or a wrench beats guessing from the thread size stamped on it.",
          "Overall length is the second figure to check, because it decides turning force and clearance. McMaster-Carr lists hex die wrenches for 5/8 inch dies at 4-7/8 inches long, for 1-7/16 inch dies at 14-11/16 inches, and for 1-13/16 inch dies at 22-1/2 inches. Its combination model for 1 inch hex or round dies is 10 inches long. ICS lists a similar pattern, with a 5/8 inch hex stock at 5 inches and a 1 inch hex or round stock at 9 inches. A long stock gives more turning force for large threads, but it needs room to swing. Measure the space around the work before ordering the biggest tool.",
        ],
        subsections: [
          {
            heading: "Combination and adjustable guide stocks",
            paragraphs: [
              "Some stocks take both shapes. A combination stock holds a hex die of one size or a round die of the same nominal size, which is handy if your set mixes both. ICS also lists combination adjustable guide stocks with three-jaw, self-centering guides, described as giving easy starting and accurate threading. The guide centres the rod in the die at the start, which is the moment most hand-cut threads go wrong. If you thread rod often, that guide is worth more than a small price difference.",
            ],
          },
        ],
      },
      {
        heading: "Hex die stock or round die stock",
        paragraphs: [
          "Round dies and hex dies do the same job in different bodies. A solid round die sits in a plain stock. An adjustable round die is split across its body, and screws in the stock open or close that split slightly. Irwin Hanson describes adjustable round dies, in 1 inch, 1-1/2 inch, 2 inch and 3 inch outside diameters, as the choice for precision threading, because the adjustment lets you under-cut or over-cut the thread a little to suit the fit you need. WESTport, which makes threading dies, makes the same point: a round adjustable split die can be tuned for class of fit and adjusted as it wears.",
          "Hex dies are not adjustable. What you gain instead is flexibility in how you drive them. Irwin Hanson says hexagon dies are best suited to maintenance and repair work, recommends hexagonal die stock handles for normal use, and notes that in an area with limited space the die can be used with a wrench or socket. WESTport says the same for its hexagon and hexagon rethreading dies: die stock, wrench or socket. So the hex die stock is the controlled way to turn the die, and the wrench or socket is the fallback when the stock will not fit.",
          "Rethreading dies deserve a separate mention. A hexagon rethreading die is made for chasing and restoring a damaged external thread, such as a burred stud or a dropped fastener, rather than cutting a full new thread from plain bar. If your work is mostly repair, a hex die and stock set will cover most jobs. If you cut new threads to a close fit, or in harder material where two lighter passes help, an adjustable round die in its stock is the better tool. Many workshops keep both, which is why combination stocks exist.",
        ],
      },
      {
        heading: "How to use a hex die stock",
        paragraphs: [
          "Start with the rod, not the tool. Confirm the thread size and pitch you need, with a pitch gauge if you are matching an existing thread, because coarse and fine threads of the same diameter are not interchangeable. The bar should be at, or fractionally below, the nominal major diameter of the thread. Oversized bar overloads the cutting edges, and undersized bar leaves a shallow, weak thread. Chamfer the leading end of the bar so the die has a lead-in, and clamp the work firmly in a vice so it cannot turn with the die.",
          "Fit the die into the stock with its tapered starting face toward the work, seat it fully against the holder, and tighten the set screw. Apply cutting oil to the bar end and the die teeth. Set the die square on the chamfer, press down evenly with both hands, and turn slowly until the first threads bite. Check squareness from two sides after the first turn or two. If the die has started crooked, back it off and start again. Forcing it straight later only tears the thread.",
          "Once the thread is started, keep the oil coming and turn in a steady rhythm, backing off a little at intervals to break the chips. Chips packed in the die flutes spoil the finish and can jam the die. Keep both hands on the handles and let the die feed itself along the rod at its own pitch. Pushing hard does not make it cut faster. It makes the thread rough. When you reach the length you need, reverse the stock and wind the die back off the thread, then clean the chips from the die before putting it away.",
        ],
      },
      {
        heading: "Choosing a stock and looking after it",
        paragraphs: [
          "Buy the stock to fit the dies you own or plan to own, in that order. Measure each die across the flats, note the sizes, and choose a plain hex stock for one size or a combination stock if you also use round dies. Check the overall length against your bench and the places you will use it, such as on a vehicle or a fixed stud, where a long handle may foul on nearby parts. Confirm the set screw is present and turns freely. A stock with a seized or missing screw will let the die shift, and a shifting die cuts a poor thread.",
          "Material and finish matter less than fit and condition. General purpose stocks are often die-cast, and heavier ranges are steel. ICS separates its die-cast and heavy duty steel three-screw stocks for round dies, and lists general purpose solid stocks for 1 inch hexagon or round dies with one set screw. For occasional repair work, a sound die-cast stock is fine. For daily use on larger threads, steel handles and a guide are worth paying for, because the tool takes real torque and knocks.",
          "Care is simple. Brush chips out of the die and stock after use, wipe the die with a lightly oiled cloth, and store dies in their case or a labelled drawer so the cutting edges are not knocked against other tools. Our stock labeling guide covers the same habit for inventory, and it applies just as well to a tool drawer: a die you can identify at a glance is a die you will use correctly. Replace a die that cuts roughly, tears the thread or needs unusual force. A worn die in a good stock still cuts a bad thread, and forcing it risks snapping the die or ruining the part.",
        ],
      },
      {
        heading: "Common mistakes to avoid",
        paragraphs: [
          "The first mistake is buying by thread size alone. Two dies that cut the same thread can have different bodies, and only one will fit the stock in your hand. Measure across the flats every time. The second is starting the die from the wrong face or on a square, unchamfered bar end, which makes the teeth skate and start crooked. The third is cutting dry. Cutting fluid reduces heat and friction, improves the finish and extends die life, and it matters most in stainless and alloy steels.",
          "The fourth is asking a hex rethreading die to do production work. It is made for chasing damaged threads and light cuts. For a full-depth new thread in tougher material, use an adjustable round die, set slightly open for a first pass and closed for a finishing pass. The fifth is using a wrench on a hex die when a stock would fit. The wrench works, and in tight space it may be the only option, but one-sided pressure makes a square start harder. Use the stock when you can, keep the die oiled and square, and the thread will usually look after itself.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is a hex die stock used for?",
        a: "It holds a hexagon threading die so you can turn it by hand to cut a new external thread or repair a damaged one on a rod, bolt or stud. The two handles give even pressure, which helps the die start square, and a set screw locks the die in the holder.",
      },
      {
        q: "What size hex die stock do I need?",
        a: "Match the stock to the die body, measured across the flats, not to the thread size. Common hex die sizes are 5/8 inch, 1 inch, 1-7/16 inch and 1-13/16 inch across the flats. Measure your die with a caliper or wrench before ordering, because makers draw the size lines slightly differently.",
      },
      {
        q: "Can I turn a hex die with a wrench instead of a stock?",
        a: "Yes. Hex dies are made so they can be driven by a die stock, a wrench or a socket, which helps in limited space. A stock is still the better choice when it fits, because two handles apply even pressure and make a square start easier.",
      },
      {
        q: "What is the difference between a hex die and an adjustable round die?",
        a: "A hex die is solid and not adjustable, and it suits maintenance, repair and rethreading work. An adjustable round die is split, so screws in its stock can open or close it slightly to tune the thread fit. Choose the round die for precision work and heavier cuts in two passes.",
      },
      {
        q: "Why is my die cutting a crooked or rough thread?",
        a: "The usual causes are a crooked start, no chamfer on the bar end, the wrong face of the die toward the work, oversized bar, or cutting without oil. Chamfer the bar, present the tapered face first, check squareness after the first turns, and keep cutting oil on the teeth.",
      },
    ],
    sources: [
      { label: "McMaster-Carr: Threading Die Holders", url: "https://www.mcmaster.com/products/threading-die-holders/" },
      { label: "ICS Cutting Tools: Die Stocks catalogue page", url: "https://assets.unilogcorp.com/187/ITEM/DOC/ICS_103573870_Specification_Sheet.pdf" },
      { label: "Irwin Hanson: Taps and Dies catalogue, die styles", url: "https://cdnimages.opentip.com/Docs/MIS/StanleyBlack&Decker-IrwinTools_00057_133_143_153_154_CAT.pdf" },
      { label: "WESTport: Threading Dies, hexagon and rethreading styles", url: "https://westportcorp.com/collections/dies" },
    ],
    status: "published",
  },
  {
    slug: "financial-advisor-for-stock-options",
    title: "Financial Advisor for Stock Options: How to Find One Who Knows Equity Pay",
    excerpt:
      "A financial advisor for stock options plans exercise timing, tax and concentration risk. Here is how to find one and what to ask before you hire.",
    category: "finance",
    primaryKeyword: "financial advisor for stock options",
    secondaryKeywords: ["stock options financial advisor", "equity compensation advisor", "advisor for employee stock options", "stock option planning"],
    publishedAt: "2026-12-24",
    updatedAt: "2026-12-24",
    readingMinutes: 7,
    image: "/images/financial-advisor-for-stock-options.svg",
    imageAlt:
      "A checklist for a financial advisor review of stock options, covering the vesting schedule, exercise price, ISO and NSO tax treatment and cash needed",
    intro:
      "A financial advisor for stock options helps you decide when to exercise, how much cash and tax to set aside, and how much of your wealth should sit in one employer's shares. Look for a registered adviser or a Certified Financial Planner professional who regularly works with equity pay, not only with retirement accounts. Check registration, fees and conflicts before the first meeting, and bring your grant documents with you.",
    takeaways: [
      "Registration comes first. Investor.gov, the SEC site for individual investors, calls registration with the SEC or a state regulator the most important question to settle before hiring an investment professional.",
      "Equity experience is specific. Ask how many clients hold incentive stock options, nonqualified options, restricted stock units or private company shares, and how the advisor models exercise and tax.",
      "Tax timing drives many decisions. The IRS says statutory options generally bring no income at grant or exercise, while most nonstatutory options bring income at exercise on the spread.",
      "Fees and conflicts should be in writing. Read the firm's relationship summary, known as Form CRS, which covers services, fees, conflicts, standard of conduct and disciplinary history.",
    ],
    sections: [
      {
        heading: "What a financial advisor for stock options actually does",
        paragraphs: [
          "Stock options look simple in an offer letter and become complicated in real life. You hold a right to buy shares at a set exercise price, also called the strike price, after vesting conditions are met. The National Center for Employee Ownership, known as NCEO, defines the spread as the gap between that exercise price and the market value when you exercise. A good advisor starts with those plain facts for each grant you hold, then works out what exercising would cost, what tax could follow, and what you would own afterwards.",
          "The planning questions are practical. Should you exercise now, in stages, or wait. Do you have cash for the exercise price and the tax bill, or would you need to sell shares to cover both. How large is the position compared with your salary, savings and other investments. What happens if you leave the company, if the shares fall, or if a private company never reaches a sale or public offering. An advisor who cannot walk through those cases in numbers is not yet giving you equity planning, whatever their general credentials say.",
          "This work sits beside legal and tax advice, not in place of it. Our finance section covers the services around the market in the same plain way, and our guide to an employee stock option attorney covers the legal side of grants and deadlines. A financial advisor plans the money decisions. An attorney reads and negotiates the documents. A tax adviser or accountant prepares and checks the tax return. For a large grant, you may need all three, and each should know what the others are doing.",
        ],
      },
      {
        heading: "When equity advice is worth paying for",
        paragraphs: [
          "The clearest case is a grant that is large compared with your pay or savings. If exercising would use a serious share of your cash, or the shares would become your biggest asset, a written plan is worth more than a guess. The same applies when several grants overlap, when restricted stock units and an employee stock purchase plan sit beside options, or when you hold shares from a former employer as well as a current one. Each piece has its own vesting, expiry and tax dates, and the dates do not wait for a quiet month.",
          "A second case is a change. Leaving a job, a layoff, retirement, a company sale, a public offering or a tender offer can shorten deadlines and force a decision. Vested options often must be exercised within a limited window after service ends, and the exact window is in your agreement. Private company options add another layer, because you may pay to exercise shares you cannot sell, with no clear date when you can. Advice taken before the deadline is usually calmer and cheaper than advice taken in the final week.",
          "A third case is concentration. It is common for a long-serving employee to hold employer stock worth more than every other investment combined, while their salary also depends on the same company. That double exposure is the risk to name plainly. An advisor should show you the position as a share of your total wealth, test what a sharp fall would do to your plans, and agree a selling schedule you can follow without deciding afresh each month. If the answer is simply to hold because the company is doing well, ask what evidence would change that view.",
        ],
        subsections: [
          {
            heading: "Signs you can probably wait",
            paragraphs: [
              "A small grant at a listed company, well below your annual pay, with a clear plan document and no near deadline, may not need paid advice yet. Read the grant, note the vesting and expiry dates, and ask your tax adviser one question at filing time. Spend the fee when the amount, the deadline or the tax bill starts to matter.",
            ],
          },
        ],
      },
      {
        heading: "The tax facts your advisor must know cold",
        paragraphs: [
          "Options come in two main tax types, and the difference decides the timing of the bill. Incentive stock options, or ISOs, are statutory options for employees only. Nonqualified stock options, also called nonstatutory options or NSOs, can go to employees, directors and contractors. The IRS explains the split in Topic No. 427. With a statutory option, you generally include no amount in gross income when you receive or exercise it, although alternative minimum tax may apply in the year you exercise an ISO. With most nonstatutory options, there is no taxable event at grant, but at exercise you include in income the fair market value of the stock received, less what you paid.",
          "ISO benefits carry conditions that an advisor should check grant by grant. NCEO lists the main ones. You must hold the stock at least one year after exercise and two years after the grant date for the full gain to be taxed as long-term capital gain. Only 100,000 dollars of options, measured by grant-date value, can first become exercisable in any calendar year, and any excess is treated as nonqualified. The exercise price must not be less than market value at grant, and the option must be exercised within 10 years. Sell too early and the spread at exercise is taxed as ordinary income instead.",
          "Two practical points follow. First, exercising an ISO and holding the shares can create an alternative minimum tax bill on a gain you have not received in cash, so the cash plan matters as much as the tax plan. Second, exercising NSOs in private shares can create ordinary income on shares you cannot sell. Ask any advisor to model the exercise price, the tax, and the cash left over under a flat share price and a falling one, not only under a rising one. Our guides on selling privately held stock and borrowing against private stock cover what happens after shares are owned and the question becomes whether they can be sold or pledged.",
        ],
      },
      {
        heading: "How to find candidates and check them",
        paragraphs: [
          "Start with names from people in a similar position, from your employer's benefits team if they keep a list, and from professional directories. CFP Board runs the Find a CFP Professional search on its Let's Make a Plan site. CFP Board says it verifies that people in the search currently hold CFP certification, and it provides information about public discipline, but it does not verify the practice areas a professional claims. Treat a listing as a starting point, then ask about equity work directly.",
          "Then check registration before you share documents or money. Investor.gov has a free search tool for investment professionals, and it warns that it is really risky to invest with someone who is not licensed. Search the person and the firm. Advisers appear in the SEC Investment Adviser Public Disclosure database, and brokers appear in FINRA BrokerCheck. Read any disclosure or disciplinary history in full, and ask the advisor to explain it in plain words. A clean record does not prove skill, but an unexplained record is a reason to walk away.",
          "Read the firm's relationship summary next. Registered broker-dealers and registered investment advisers must provide this summary, known as Form CRS, to retail investors. Investor.gov says it covers the types of services offered, the fees and costs you will pay, conflicts of interest, the required standard of conduct, and whether the firm and its professionals have reportable legal or disciplinary history. If a firm cannot produce it, or the summary does not match what you were told in conversation, stop and ask why.",
        ],
      },
      {
        heading: "Questions to ask, and how advisors charge",
        paragraphs: [
          "Ask about equity work in concrete terms. How many current clients hold ISOs, NSOs or private company shares. How do you model an exercise across tax years. Do you work with the client's tax adviser and attorney, or do you expect to handle tax alone. What would you do differently for a listed company grant and a private one. Can you show a sample plan with names removed. Listen for dates, cash figures and downside cases. Vague talk about growth, with no mention of expiry, vesting or tax, is a warning sign.",
          "Ask how the advisor is paid, and get the answer in dollars. Investor.gov makes the same point: if a fee is quoted as a percentage, make sure you understand what it means in dollars. Common models include a percentage of assets managed, a flat fee for a plan, an hourly rate, a monthly or annual retainer, and commission on products sold. None is automatically right or wrong. What matters is whether the model fits your need and whether it creates a conflict, for example an advisor paid only on managed assets who gains when you sell shares and move the cash to them.",
          "Agree the scope before work starts. A one-off equity plan with a written exercise schedule is a different purchase from ongoing investment management. Ask what is included, how often the plan is reviewed, who holds your cash and investments, and how you end the relationship. Titles deserve the same care. Investor.gov warns not to assume initials after a name make someone more qualified, and notes that some titles mean the person can only sell certain products. Check what the credential required, and whether it covers equity compensation at all.",
        ],
      },
      {
        heading: "What to bring to the first meeting",
        paragraphs: [
          "Bring documents, not summaries from memory. Include each grant agreement, the equity plan, your latest vesting statement, and any separation, sale or tender offer papers. Add recent pay details, other investments and debts, and the cash you could use for exercise and tax without touching money set aside for essentials. Note every deadline you know, including option expiry, the post-termination exercise window, and tax filing dates. A prepared file keeps the first meeting focused and the fee down.",
          "Leave with clear next steps in writing. A useful outcome names each grant, its type, vested and unvested amounts, exercise price, expiry and the decision date. It states the cash needed under the recommended plan, the tax estimate and who checked it, and what would trigger a change of plan. This article is general information only, not financial, tax or legal advice. For a decision about your own options, use a registered advisor and a tax adviser who have read your grant documents and know your dates and state.",
        ],
      },
    ],
    faqs: [
      {
        q: "What does a financial advisor for stock options do?",
        a: "They plan when to exercise, how much cash and tax to set aside, how large the employer stock position should be compared with your other wealth, and what to do if you leave or the company is sold. They should model each grant by type, vesting, exercise price and expiry, and work with your tax adviser and attorney where needed.",
      },
      {
        q: "How do I check a financial advisor before hiring?",
        a: "Search the person and the firm on Investor.gov, which links to the SEC adviser database and FINRA BrokerCheck for brokers. Read any disciplinary history, then read the firm's relationship summary, Form CRS, for services, fees, conflicts and standard of conduct. CFP Board's search can confirm current CFP certification, but it does not verify claimed practice areas.",
      },
      {
        q: "Do I need a CFP professional for stock options?",
        a: "Not always, but the credential is a useful screen for broad financial planning training and ethics rules. It does not by itself prove equity compensation experience. Ask any candidate, with or without the credential, how many clients hold ISOs, NSOs or private shares and how they model exercise and tax.",
      },
      {
        q: "How are stock option advisors paid?",
        a: "Common models are a percentage of assets managed, a flat fee for a plan, an hourly rate, a retainer, or commission on products. Ask what the fee means in dollars, what work is included, and whether the model creates a conflict, such as gaining only if you sell shares and move cash to the advisor.",
      },
      {
        q: "When should I get advice on my stock options?",
        a: "When the grant is large compared with your pay or savings, before leaving a job or signing a separation agreement, before an exercise deadline, and before a sale, public offering or tender offer. Also seek advice if exercising would use much of your cash or create a tax bill on shares you cannot sell.",
      },
    ],
    sources: [
      { label: "Investor.gov: Working with an Investment Professional", url: "https://www.investor.gov/introduction-investing/getting-started/working-investment-professional" },
      { label: "IRS: Topic No. 427, Stock Options", url: "https://www.irs.gov/taxtopics/tc427" },
      { label: "NCEO: Stock Options, ESPPs and Other Individual Equity Compensation Plans", url: "https://www.nceo.org/employee-ownership/equity-compensation" },
      { label: "CFP Board: Find a CFP Professional search terms", url: "https://www.letsmakeaplan.org/" },
    ],
    status: "published",
  },
  {
    slug: "managed-it-support-for-finance",
    title: "Managed IT Support for Finance: What Firms Buy and What to Check",
    excerpt:
      "Managed IT support for finance covers help desk, security and compliance support. Here is what firms buy, how pricing works and the checks to run first.",
    category: "finance",
    primaryKeyword: "managed it support for finance",
    secondaryKeywords: ["managed IT services for financial firms", "IT support for finance companies", "managed service provider for finance", "financial services IT support"],
    publishedAt: "2026-12-25",
    updatedAt: "2026-12-25",
    readingMinutes: 7,
    image: "/images/managed-it-support-for-finance.svg",
    imageAlt:
      "A checklist for managed IT support for a finance firm, covering help desk cover, access controls, backups and incident response",
    intro:
      "Managed IT support for finance is an outside provider running day to day technology for a bank, advisory firm, lender, accountant or other finance business under a contract. The work usually covers help desk support, device and network management, security controls, backups and help with the records regulators expect. The firm keeps responsibility for customer information and compliance, so the contract and the checks behind it matter as much as the support itself.",
    takeaways: [
      "Outsourcing does not outsource responsibility. Banking regulators say using a third party does not reduce a banking organisation's duty to operate safely and follow the law.",
      "Service provider oversight is written into the rules. The FTC Safeguards Rule requires covered firms to choose capable providers, require safeguards by contract and assess them periodically.",
      "Access is the central risk. CISA and partner agencies warn that managed service providers are targeted because they hold trusted access into customer networks.",
      "Price depends on scope, not a standard rate. Compare what is included, what costs extra, response times and exit terms before comparing monthly fees.",
    ],
    sections: [
      {
        heading: "What managed IT support for finance usually includes",
        paragraphs: [
          "A managed service provider, often shortened to MSP, delivers, operates or manages technology services for a customer under a contract such as a service level agreement. For a finance firm the basic package is familiar. Staff get a help desk for login problems, email faults and software questions. The provider patches computers and servers, manages user accounts, looks after the office network and keeps an inventory of devices and software. Remote monitoring tools watch for failed disks, missed updates and unusual sign-ins, so small faults are fixed before they stop work.",
          "Finance adds a second layer on top of that base. Customer records, account data and payment instructions need tighter access controls than a general office. Providers serving this sector usually add multi-factor authentication, encrypted devices and backups, email filtering, endpoint detection software and logging that shows who accessed what. They may also help with vendor questionnaires, examination requests and the written information security program many finance firms must maintain. Ask which of those items are standard, which are paid add-ons and which the provider does not do at all.",
          "Support for core finance systems is a separate question. A general MSP can look after laptops, email and networks, but the trading platform, loan system, tax software or client portal is often supported by its own vendor. The contract should name each system, who supports it, and who calls whom when it fails. Our finance section covers the services around the market in the same plain way, and the same habit applies here: a named owner for each system beats a general promise that everything is covered.",
        ],
      },
      {
        heading: "Why finance firms buy it instead of hiring",
        paragraphs: [
          "The usual reason is coverage. One internal hire cannot be on call at all hours, know networks, security, cloud email and backups in depth, and cover holidays and sick leave. A provider spreads that work across a team, so a small firm gets access to several skills for a monthly fee. Firms also buy it when a regulator, auditor, insurer or large client asks for evidence of controls the firm cannot yet produce on its own, such as patch reports, access reviews and tested backups.",
          "The trade-off is access. To patch machines, reset accounts and monitor systems, the provider needs privileged accounts inside the firm's network. CISA, the NSA, the FBI and partner agencies in the United Kingdom, Australia, Canada and New Zealand warned in a joint advisory that malicious actors target managed service providers to reach their customers, and that customers should make sure contracts require the provider to apply the advisory's baseline measures. That warning is the heart of buying well in this sector. The provider is both a control and a risk.",
          "There is also a limit to what support can fix. A provider can run tools and produce reports, but it cannot decide the firm's risk appetite, approve access to customer data or answer to a regulator in the firm's place. Keep a named person inside the firm who owns the relationship, reviews reports and can say no. Without that person, even a good provider drifts into making decisions nobody at the firm has checked.",
        ],
      },
      {
        heading: "The rules that shape the contract",
        paragraphs: [
          "Which rule applies depends on the type of firm, but the direction is the same. Financial institutions under Federal Trade Commission jurisdiction, such as many mortgage brokers, finance companies, tax preparation firms and some advisers, follow the FTC Safeguards Rule. Section 314.4 requires a written information security program based on a risk assessment, with access controls, encryption, multi-factor authentication, testing, staff training and a written incident response plan. It also requires the firm to oversee service providers: select providers capable of maintaining appropriate safeguards, require those safeguards by contract, and assess providers periodically based on the risk they present.",
          "Securities firms sit under a parallel rule. The Securities and Exchange Commission amended Regulation S-P in 2024 for broker-dealers, investment companies, registered investment advisers and transfer agents. The amendments require written incident response procedures to detect, respond to and recover from unauthorised access to customer information, notice to affected individuals as soon as practicable and no later than 30 days after the firm becomes aware in most cases, and oversight of service providers through due diligence and monitoring. A provider serving these firms should be able to explain how it helps meet each point, in writing.",
          "Banks answer to their own regulators. In June 2023 the Federal Reserve, the FDIC and the OCC issued joint interagency guidance on third-party relationships, covering planning, due diligence and selection, contract negotiation, ongoing monitoring and termination. The guidance is supervisory guidance, not a law, and it says the use of third parties does not diminish a banking organisation's responsibility to operate in a safe and sound manner and comply with applicable laws. A small firm that is not a bank can still use the same five stages as a checklist, because they describe sound practice rather than bank-only paperwork.",
        ],
        subsections: [
          {
            heading: "One role to settle early",
            paragraphs: [
              "Under the Safeguards Rule, the Qualified Individual who runs the information security program may be employed by a service provider. If so, the firm must retain responsibility for compliance, name a senior member of its own staff to direct and oversee that person, and require the provider to maintain a program that protects the firm. If a provider offers to fill this role, ask who the named individual is, what time they will spend, and how the annual written report to the board or a senior officer will be produced.",
            ],
          },
        ],
      },
      {
        heading: "Security checks to run before you sign",
        paragraphs: [
          "Start with the provider's own security, because its accounts will sit inside your systems. The joint CISA advisory tells customers to ensure contracts specify measures such as preventing initial compromise from vulnerable devices, internet-facing services, brute force and phishing, enabling monitoring and logging with the most important logs kept for at least six months, securing remote access with multi-factor authentication, and developing and exercising incident response and recovery plans. Turn each item into a contract clause or a written answer, not a sales conversation.",
          "Then check the evidence. Ask for recent patch and backup reports with names removed, a sample access review, and proof of a test restore, meaning a record of data actually restored and how long it took. Ask which subcontractors and software tools will touch your systems, how the provider's technicians sign in, whether admin credentials are unique to your firm, and how quickly you will be told about a security incident at the provider. Independent reports, such as a SOC 2 report or ISO 27001 certificate, can help, but read the scope. A certificate covering a different service proves little about the team that will support you.",
          "Finally, test the exit before you need it. The interagency guidance treats termination as a stage of its own, covering transition to another provider or back in-house, return or destruction of data, and removal of access. Ask how your data, passwords, documentation and licences are handed back, what notice period applies, and what leaving early costs. A provider that answers these questions plainly at the start is easier to trust during an incident.",
        ],
      },
      {
        heading: "How pricing works, and what drives the bill",
        paragraphs: [
          "There is no standard rate for managed IT support, and any firm quoting one without seeing your systems is guessing. Common models are a monthly fee per user, a fee per device, a flat fee for a defined scope, and hourly or project charges for work outside that scope. Security tools, backup storage, email filtering and after-hours cover may be bundled or billed separately. Compare quotes on the same list of systems, users and hours, or the cheaper quote is often just the smaller scope.",
          "The details that move the price are predictable. More users, more locations, older equipment, stricter response times, 24-hour cover and heavier compliance support all cost more. So do one-off projects such as moving email to the cloud, replacing a server or cleaning up years of unmanaged accounts. Ask for those as separate written quotes with a fixed scope, and ask what happens to the monthly fee when staff numbers rise or fall.",
          "Read the service levels with the same care as the fee. A response time is not a fix time, and a credit for missed targets is usually small compared with a day of lost work. Note the hours of cover, how urgent incidents are raised, who can authorise emergency work, and how performance is reported each month. Our guides on choosing a financial advisor for stock options and on stock fraud attorneys make the same point in their own fields: fees and conflicts belong in writing before work starts, and the same is true here.",
        ],
      },
      {
        heading: "A short checklist for choosing a provider",
        paragraphs: [
          "Write down what you need before you meet providers. List your systems, user count, locations, the customer information you hold, the rules that apply to your firm and the hours when support must answer. Share the same list with each provider and require written answers on scope, exclusions, security controls, incident notice, subcontractors, reporting and exit terms. That single habit removes most of the confusion from comparing quotes.",
          "Meet the people who will do the work, not only the salesperson. Ask who leads your account, how tickets are escalated, and for references from finance firms of a similar size. Check that the provider understands your regulator's expectations without claiming to guarantee compliance, which no provider can honestly promise. Start with a defined term and a review point, review the monthly reports yourself, and reassess the provider periodically, as the Safeguards Rule expects covered firms to do.",
          "This article is general information only, not legal, regulatory or security advice for a specific firm. The rules differ by firm type and state, and deadlines and duties change. Before signing, have your compliance adviser or attorney read the contract against the rules that apply to you, and confirm the security clauses match what the provider told you in the sales process.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is managed IT support for finance?",
        a: "It is an outside provider running day to day technology for a finance firm under a contract. The work usually covers help desk support, patching, account and device management, network care, security controls such as multi-factor authentication and endpoint detection, backups, logging and help with compliance records. Core finance systems are often supported by their own vendors, so the contract should name who supports each system.",
      },
      {
        q: "Does using a managed service provider transfer compliance responsibility?",
        a: "No. The FTC Safeguards Rule lets a service provider employ the Qualified Individual, but the firm must retain responsibility for compliance and oversee that person. Banking regulators make the same point for banks: using a third party does not diminish the organisation's responsibility to operate safely and follow the law. The provider runs controls, the firm remains answerable.",
      },
      {
        q: "What security should a finance firm require in the contract?",
        a: "Require safeguards in writing, as the Safeguards Rule expects for covered firms. Cover multi-factor authentication on provider accounts, unique admin credentials, patching, monitoring and logging with important logs kept for at least six months, tested backups, incident notice times, subcontractor disclosure and removal of access at exit. CISA's joint advisory for managed service providers and their customers lists these baseline measures.",
      },
      {
        q: "How much does managed IT support for finance cost?",
        a: "There is no standard rate. Providers commonly charge per user, per device or a flat monthly fee for a defined scope, with projects and some security tools billed separately. User count, locations, equipment age, response times, after-hours cover and compliance support all move the price. Compare quotes on the same scope and read exclusions before comparing fees.",
      },
      {
        q: "How do I check a provider before signing?",
        a: "Ask for written answers on scope and exclusions, sample patch, backup and access reports, proof of a test restore, subcontractor and tool lists, and references from similar finance firms. Read any SOC 2 report or ISO 27001 certificate for scope, confirm incident notice terms, and agree exit terms covering data return and access removal before you sign.",
      },
    ],
    sources: [
      { label: "16 CFR 314.4, Elements of an information security program (FTC Safeguards Rule)", url: "https://www.law.cornell.edu/cfr/text/16/314.4" },
      { label: "SEC: Final Rules, Enhancements to Regulation S-P, fact sheet", url: "https://www.sec.gov/files/34-100155-fact-sheet.pdf" },
      { label: "CISA: Cybersecurity advisory to protect managed service providers and customers", url: "https://www.cisa.gov/news-events/news/cisa-nsa-fbi-and-international-cyber-authorities-issue-cybersecurity-advisory-protect-managed" },
      { label: "Federal Reserve SR 23-4: Interagency Guidance on Third-Party Relationships", url: "https://www.federalreserve.gov/supervisionreg/srletters/sr2304.htm" },
    ],
    status: "published",
  },
  {
    slug: "stock-market-consultant",
    title: "Stock Market Consultant: What They Do, Consultant vs Advisor and Costs",
    excerpt:
      "A stock market consultant is a job title, not a licence. Here is what the work covers, how it differs from an advisor, and what to check on costs.",
    category: "investing",
    primaryKeyword: "stock market consultant",
    secondaryKeywords: ["stock consultant", "investment consultant", "consultant vs financial advisor", "stock market consultant cost"],
    publishedAt: "2026-12-26",
    updatedAt: "2026-12-26",
    readingMinutes: 7,
    image: "/images/stock-market-consultant.svg",
    imageAlt:
      "A checklist for hiring a stock market consultant, covering registration, services, fees in dollars and conflicts of interest",
    intro:
      "A stock market consultant is a person or firm that gives guidance on shares, portfolios or market strategy, usually for a fee, an hourly rate or commission. The title itself is not a licence, so the first job is to find out what the person is registered as. In the United States that usually means an investment adviser, a broker, or both, and the registration decides the standard of conduct, the disclosures and where you can check their record.",
    takeaways: [
      "Consultant is a description, not a registration. Investor.gov, the SEC site for individual investors, calls registration with the SEC or a state regulator the most important question to settle before hiring an investment professional.",
      "Advisers and brokers work differently. Advisers typically give ongoing advice and monitor a portfolio, while brokers typically work on a transactional basis and charge commission or a markup when you buy or sell.",
      "Both must put your interest first in their own setting, and both have conflicts. Ask how the person is paid, what products they can offer, and what limits apply to their service.",
      "Fees should be stated in dollars. If a charge is quoted as a percentage, Investor.gov advises making sure you understand what it means in dollars before you agree.",
    ],
    sections: [
      {
        heading: "What a stock market consultant actually does",
        paragraphs: [
          "The label covers several kinds of work, which is why two consultants can offer very different services. One may review a portfolio and suggest a mix of shares, funds and cash that fits a goal and a time frame. Another may research individual companies and give buy, sell or hold views. A third may work for pension funds, charities or companies rather than for individual investors, helping them choose investment managers and monitor performance. The common thread is advice or analysis about securities, given as a business and paid for in some way.",
          "For an individual investor, the practical work usually starts with questions. What is the money for, and when will it be needed. What other savings, debts and income sit behind the portfolio. How much of a fall could be tolerated without selling in a panic. From there a consultant may propose an asset mix, name specific shares or funds, set rules for rebalancing, and review the position at agreed intervals. Some also help with concentrated employer stock, a large cash sum after a sale, or a portfolio inherited from a relative.",
          "What a consultant does not do matters as well. They cannot guarantee returns, remove market risk or know which share will rise next. A promise of steady high returns with little risk is a warning sign, not a selling point. Our investing section explains the mechanics behind accounts and strategies in plain terms, and that background helps you judge whether a consultant is explaining a real process or selling a story.",
        ],
      },
      {
        heading: "Consultant vs advisor: the title is not the test",
        paragraphs: [
          "People use consultant, advisor, adviser, planner, coach and analyst as if they were ranks in one profession. They are not. Investor.gov warns that initials after a name do not by themselves make someone more qualified, and that some titles mean the person can only sell certain products. FINRA, the Financial Industry Regulatory Authority, keeps a long list of professional designations, which shows how varied these credentials are and why each one needs checking on its own terms.",
          "The legal split that matters is between an investment adviser and a broker. An investment adviser is a firm or person that, for compensation, is in the business of providing advice about securities or issuing reports and analyses about them. Advisers typically provide ongoing advice about buying, selling or holding investments and monitor performance against your objectives. A broker is a firm or individual in the business of buying and selling securities for customers, for its own account, or both. A typical broker carries out orders and may recommend investments or strategies, usually on a transactional basis.",
          "The same person can be registered in both roles, sometimes through different firms or accounts. That is where confusion starts. Advice given in an advisory account and a recommendation made in a brokerage account can carry different duties, fees and disclosures. Ask a plain question at the start: in this relationship, are you acting as an investment adviser, as a broker, or as something else, and will that ever change. Get the answer in the agreement, not only in conversation.",
        ],
        subsections: [
          {
            heading: "Where financial planners fit",
            paragraphs: [
              "A financial planner usually looks wider than the stock market, covering budgeting, insurance, tax planning, retirement income and estate documents alongside investments. A stock market consultant may be narrower and deeper on portfolios and shares. Neither is automatically better. Match the service to the problem you have, and check the registration behind either title. Our guide to a financial advisor for stock options shows the same checking habit applied to equity pay.",
            ],
          },
        ],
      },
      {
        heading: "The standard of conduct, in plain words",
        paragraphs: [
          "Investor.gov states the position for both roles in similar language. Investment advisers are required to act in your best interest and not put their interest ahead of yours. Brokers are required to act in your best interest when making a recommendation and not put their interest ahead of yours. In each case the page adds the same caution: the way they make money creates some conflicts with your interests, and you should understand and ask about those conflicts because they can affect the advice or recommendations you receive.",
          "The difference is mainly scope and duration. An advisory relationship is usually ongoing, with monitoring against your objectives built into the service and the fee. A brokerage relationship is usually built around transactions and recommendations at a point in time, although a broker may agree to monitor investments periodically in some accounts. If you want someone to watch the portfolio and tell you when it drifts, confirm that monitoring is part of the contract. Do not assume it from a friendly first meeting.",
          "Conflicts are normal and should be disclosed, not hidden. An adviser paid on assets under management earns more when you keep money invested with them. A broker paid commission earns more when you trade or buy certain products. A consultant tied to one fund company or insurance firm may only offer that firm's products. None of this proves bad advice, but it tells you where to press. Ask what the person earns if you follow the recommendation, and what they earn if you do nothing.",
        ],
      },
      {
        heading: "How stock market consultants charge",
        paragraphs: [
          "There is no standard price, and a quote given before the consultant knows your portfolio, goals and account type is only a rough guide. The common models are a percentage of assets managed, a flat fee for a review or plan, an hourly rate, a monthly or annual retainer, and commission or a markup on transactions. Some firms combine models, for example a planning fee plus an asset based charge, or an advisory fee in one account and commission in another. Ask for the full list of charges, including account, custody, fund and trading costs that sit outside the consultant's own fee.",
          "Turn every percentage into dollars. Investor.gov makes this point directly, and a simple example shows why. One percent a year on a 500,000 dollar portfolio is 5,000 dollars a year, every year, before fund charges and taxes. The same percentage on a 50,000 dollar portfolio is 500 dollars. Neither figure is automatically fair or unfair. The question is what work is done for that money, how often the portfolio is reviewed, and whether a flat or hourly arrangement would suit a one-off decision better.",
          "Also ask what happens when the relationship ends. Note any minimum account size, fee increases, notice period, transfer charges and whether records and cost basis information move with you. If the consultant will hold or control assets, ask which bank or broker holds them and how statements reach you. Read statements promptly and object in writing to anything you did not authorise, which Investor.gov calls one of your most important protections against unauthorised transactions.",
        ],
      },
      {
        heading: "How to check a consultant before you hire",
        paragraphs: [
          "Start with registration. Advisers generally must register with the SEC or state securities authorities. Brokers generally must register with the SEC and become members of FINRA. Investor.gov has a free search tool to check whether a professional is licensed and registered and whether the firm or person has had run-ins with regulators or complaints from investors. Check both the person and the firm, as the SEC advises, and check your state securities regulator as well if anything is unclear.",
          "Then read the relationship summary, known as Form CRS. Registered broker-dealers and registered investment advisers must provide this summary to retail investors. It covers the types of services offered, fees and costs, conflicts of interest, the required standard of conduct, and whether the firm and its professionals have reportable legal or disciplinary history. For an adviser, also ask for Form ADV, including the brochure and brochure supplement, and read the agreement before signing. If documents do not match what was said in the meeting, pause and ask why.",
          "Finally, test the advice process. Ask what experience they have with people in your circumstances, what products and services they offer, whether they are limited to a set range, and how they decide between two similar funds or shares. Ask how performance is reported, against what benchmark, and after which fees. A careful consultant answers in plain language and shows the workings. Pressure to act fast, secrecy about fees, or a request to pay into a personal account are reasons to stop.",
        ],
      },
      {
        heading: "When a consultant is worth it, and when to wait",
        paragraphs: [
          "Paid help is easiest to justify when the decision is large, hard to reverse or tied to a deadline. Examples include investing a lump sum after selling a business or property, holding a large share of wealth in one employer's stock, choosing between pension options, or sorting out several old accounts with different tax treatments. In those cases a written plan, a clear fee and a second pair of eyes can prevent an expensive mistake. A one-off review may be enough, with no need for an ongoing percentage fee.",
          "Waiting can be the right answer for a simple position. A young saver putting a fixed amount into a broad, low cost fund through a workplace plan may gain little from a consultant and lose return to fees. The same applies if the real problem is debt, no emergency savings or unclear goals, which no stock selection can fix. Spend first on the basics, then buy market advice when there is a portfolio decision that needs it.",
          "This article is general information only, not financial, tax or legal advice. Titles, fees and duties depend on the person's registration, your state and the agreement you sign. Before hiring, verify registration, read Form CRS and any Form ADV, and get services, limits, conflicts and the full fee in writing. If a dispute or suspected fraud arises, our guide to stock fraud attorneys explains how those cases are usually handled.",
        ],
      },
    ],
    faqs: [
      {
        q: "What does a stock market consultant do?",
        a: "A stock market consultant gives guidance on shares, portfolios or market strategy, usually for a fee, an hourly rate or commission. For individual investors the work often covers goals, asset mix, specific shares or funds, rebalancing rules and periodic reviews. Some consultants work for pension funds, charities or companies instead, helping them choose and monitor investment managers.",
      },
      {
        q: "Is a stock market consultant the same as a financial advisor?",
        a: "Not necessarily. Consultant and advisor are job titles, not registrations. In the United States the key question is whether the person is acting as a registered investment adviser, a broker, or both. Advisers typically give ongoing advice and monitor a portfolio. Brokers typically work on a transactional basis and may make recommendations. A financial planner usually covers wider topics such as insurance, tax planning and retirement income.",
      },
      {
        q: "How much does a stock market consultant cost?",
        a: "There is no standard price. Common models are a percentage of assets managed, a flat fee for a review or plan, an hourly rate, a retainer, and commission or a markup on transactions. Ask for the total in dollars, including account, fund and trading costs outside the consultant's own fee. For scale, one percent a year on 500,000 dollars is 5,000 dollars a year.",
      },
      {
        q: "How do I check a stock market consultant?",
        a: "Use the free search tool on Investor.gov to check whether the person and the firm are licensed and registered, and whether either has regulatory or complaint history. Read the firm's relationship summary, Form CRS, for services, fees, conflicts, standard of conduct and disciplinary history. For an adviser, also ask for Form ADV and read the agreement before signing.",
      },
      {
        q: "Do I need a stock market consultant?",
        a: "It depends on the decision. Help is easier to justify for a large lump sum, a concentrated employer stock position, a pension choice or several accounts with different tax treatments. A simple regular investment into a broad fund through a workplace plan may not need paid advice. If debt, emergency savings or unclear goals are the real problem, deal with those first.",
      },
    ],
    sources: [
      { label: "Investor.gov: Working with an Investment Professional", url: "https://www.investor.gov/introduction-investing/getting-started/working-investment-professional" },
      { label: "Investor.gov: Investment Advisers", url: "https://www.investor.gov/researching-managing-investments/working-investment-professionals/brokers-advisors/research-advisor" },
      { label: "Investor.gov: Brokers", url: "https://www.investor.gov/researching-managing-investments/working-investment-professionals/brokers-advisors" },
      { label: "FINRA: Professional Designations", url: "https://www.finra.org/investors/professional-designations" },
    ],
    status: "published",
  },
  {
    slug: "stock-trading-app-development-company",
    title: "Stock Trading App Development Company: Costs, Rules and How to Choose a Builder",
    excerpt:
      "A stock trading app is regulated software, not just screens and charts. Here is what drives cost, which rules apply, and how to check a builder.",
    category: "finance",
    primaryKeyword: "stock trading app development company",
    secondaryKeywords: ["stock trading app development", "trading app development cost", "build a stock trading app", "brokerage app development"],
    publishedAt: "2026-12-27",
    updatedAt: "2026-12-27",
    readingMinutes: 8,
    image: "/images/stock-trading-app-development-company.svg",
    imageAlt:
      "A checklist for choosing a stock trading app development company, covering licensing, brokerage partner, security testing and ongoing costs",
    intro:
      "A stock trading app development company builds the software, but it cannot give you the right to trade other people's money. In the United States, operating a platform that enables trading of securities can require registration as a broker-dealer, so most new apps either work through a registered brokerage partner or keep real trading out of the first version. Cost follows that choice, along with market data, identity checks, security work and ongoing support, which is why a fixed price quoted before the scope and the licence route are settled is not worth much.",
    takeaways: [
      "Start with the licence route, not the design. The SEC lists operating a platform enabling trading of securities as an activity that could require broker-dealer registration.",
      "There are three practical routes: an information or paper trading app with no real orders, an app built on a registered brokerage partner, or becoming a broker-dealer yourself through SEC registration and FINRA membership.",
      "App stores check this too. Apple asks financial apps for documentation showing the partnership with the institution providing the underlying service, and Google Play requires a financial features declaration that includes stock trading and portfolio management.",
      "Judge a builder on live finance work, security testing, who owns the code and accounts, and the full ongoing cost, not on a feature list or a low first quote.",
    ],
    sections: [
      {
        heading: "What a stock trading app development company actually builds",
        paragraphs: [
          "The visible part is familiar. Sign up and identity checks, a watchlist, search, charts, a portfolio view, order screens for market and limit orders, confirmations, statements, alerts and support tools. Behind that sits the harder work: connecting to a brokerage and market data provider, handling deposits and withdrawals, keeping balances and positions in step with the broker's records, and logging every action so a disputed order can be traced later.",
          "A good builder will separate those layers in the proposal. The phone app is one piece. The server side, the admin tools your staff use, the connections to outside providers and the records you must keep are separate pieces with separate costs. If a quote only describes screens, it is not yet a quote for a trading product. Our finance section covers the services that sit around the market in the same plain way, and the same habit applies here: name each part before you price it.",
          "Ask what the company has shipped that is live today, and whether it involved real money, real identity checks and real orders. A portfolio of shopping or booking apps shows general skill, but it does not show that the team understands order states, rejected orders, partial fills, market hours, corporate actions or the way a balance can look wrong while a deposit is still settling. Those details are where trading apps earn or lose trust.",
        ],
      },
      {
        heading: "The licence question comes before the build",
        paragraphs: [
          "In the United States, a broker is generally a person engaged in the business of buying or selling securities for the account of others, and broker-dealers generally must register with the SEC. The SEC also lists operating a platform enabling trading of securities, taking part in solicitation, negotiation or execution, receiving compensation tied to transactions, and handling other people's funds or securities as signs that registration may be required. Calling the product software does not settle the question if the business behind it is doing those things.",
          "Becoming a broker-dealer is a regulated business launch, not a form. FINRA membership involves reserving the firm name, system access, application fees, meeting the standards of admission, filing Form BD, submitting the New Member Application and other forms, registering at least two qualified principals and a Financial Operations Professional in most cases, registering a branch office and submitting fingerprints for specified individuals. State requirements and Securities Investor Protection Corporation membership can also apply. A development company can build systems that support that process, but it cannot replace the principals, compliance staff and legal advice the firm itself needs.",
          "That is why many founders start with a partner. A brokerage partner or brokerage API provider supplies the regulated accounts, order handling and custody arrangements under its own registration, while your company builds the customer experience. Alpaca's Broker API documentation is one public example of the pattern: it lets a firm create brokerage accounts for its users, fund those accounts, place and manage orders for them, and move cash and securities between accounts. The exact duties, fees and limits depend on the partner agreement, so read who is responsible for identity checks, disclosures, complaints, statements and tax forms before you sign.",
        ],
        subsections: [
          {
            heading: "The lighter first version",
            paragraphs: [
              "A third route avoids real trading at the start. Watchlists, education, news, portfolio tracking entered by hand and paper trading with pretend money can test demand without placing orders for customers. That still needs care with market data licences, privacy and clear labelling so users never mistake a pretend balance for a real account. It is often the sensible first release while a partner or licence route is settled.",
            ],
          },
        ],
      },
      {
        heading: "What drives the cost",
        paragraphs: [
          "There is no standard price for a stock trading app, and this article will not invent one. A quote depends on the licence route, the number of platforms, whether a web app is included, the brokerage and data providers chosen, the order types and products offered, and how much of the back office your own staff need. Stocks only is a smaller build than stocks plus options, margin, fractional shares, recurring buys, joint accounts, retirement accounts or trading in several countries. Each addition brings new disclosures, checks and support cases, not just a new screen.",
          "Ask for the quote in parts: discovery and design, the customer app, the server and admin tools, each outside connection, security testing, app store submission help, and training and handover. Then ask for the running costs in the same document. Market data, brokerage and clearing charges, identity verification, bank transfer services, cloud hosting, monitoring, customer support tools and compliance record keeping continue after launch. A low build price with heavy monthly charges, or a build that locks you to the builder's own accounts, can cost more over two years than a higher quote that leaves you in control.",
          "Also price the work after launch. Operating system updates, provider changes, new disclosures, bug fixes and security patches are normal. Agree what support covers, how urgent faults are handled during market hours, and what a change request costs. Our guide to managed IT support for finance sets out the same questions for ongoing support, including response times and who is accountable when a system fails.",
        ],
      },
      {
        heading: "Security and records are part of the product",
        paragraphs: [
          "A trading account is a target. The build should include strong sign in with a second factor, careful session handling, encryption in transit and at rest, limits on who inside your company can see or change customer records, and an audit trail for orders, transfers, password resets and staff actions. Backups need a tested restore, not just a setting switched on. Before launch, an independent security test should try to break the app and its server side, and the builder should fix what it finds and show the retest result.",
          "Records matter as much as locks. When a customer says an order was wrong, you need the order as submitted, the disclosures shown, the time stamps, the broker response and the messages sent. Keep those records in a form your compliance staff and auditors can use, and agree how long they are kept and how they can be exported if you change builder or brokerage partner. If the proposal is silent on records and export, treat that as a gap, not a detail.",
          "Privacy needs the same plain treatment. Identity documents, tax numbers, bank details and trading history are sensitive. Collect only what the account opening and legal duties require, say why each item is needed, and limit which outside services receive it. The app store privacy labels and your privacy policy should match what the app actually does.",
        ],
      },
      {
        heading: "App store checks to plan for",
        paragraphs: [
          "Apple and Google both treat trading apps as regulated products. Apple's App Review help says financial apps should provide documentation showing the partnership with the financial institution or bank providing the underlying service, and apps in highly regulated fields are expected to come from the legal entity providing the service rather than an individual developer. A demonstration mode with demonstration data can help reviewers see full features without a real account, but it does not replace the partnership documents.",
          "On Google Play, developers must complete the financial features declaration, and the list of features to declare includes stock trading and portfolio management. That declaration is reviewed as part of app review. Plan the store submissions early: the legal entity on the developer account, the licence or partner evidence, demo access, privacy declarations and support contact details should all tell the same story as your customer agreements. A mismatch between the store listing and the regulated service behind it is a common reason for delay.",
        ],
      },
      {
        heading: "How to choose a builder, step by step",
        paragraphs: [
          "Write the scope before you collect quotes. State the licence route, the countries and customer types, the products and order types, the platforms, the providers you already use, and what staff need in the admin tools. Give every bidder the same scope and ask each one to list assumptions and exclusions. Quotes that cannot be compared usually hide different assumptions, and the cheapest is often the one that assumed the least.",
          "Then check evidence. Ask for live apps you can download, the names of the brokerage, data and identity providers the team has connected before, and references from finance clients who will speak to you. Ask who will actually do the work, how testing is done in a sandbox or paper environment before real orders are allowed, and how a fault during market hours is handled. A builder that has connected to a brokerage API before should be able to explain account opening data, agreements, funding, order states and error handling in plain words.",
          "Finally, settle ownership and exit in the contract. Your company should own the code it paid for, the cloud and store accounts, the data and the documentation, with a clear handover if the relationship ends. Payments should follow tested milestones, not dates alone. This article is general information only, not legal or financial advice. Before you build or launch, take advice from a securities lawyer and, if you will offer advice to customers, check the adviser rules as well. Our guide to what a stock market consultant does shows why titles and registrations need checking on the advice side too.",
        ],
      },
    ],
    faqs: [
      {
        q: "What does a stock trading app development company do?",
        a: "It designs and builds the customer app, the server side, staff admin tools and the connections to brokerage, market data, identity check and bank transfer providers. It should also handle testing, security work, app store submission support and handover. It does not grant a licence to trade for customers, and it cannot replace your compliance staff or legal advice.",
      },
      {
        q: "How much does it cost to build a stock trading app?",
        a: "There is no standard price. Cost depends on the licence route, platforms, products and order types, the providers chosen, and the back office and support you need. Ask for an itemised quote covering design, app, server, admin tools, each outside connection, security testing and submission help, plus the monthly running costs for data, brokerage services, identity checks, hosting and support.",
      },
      {
        q: "Do I need a licence to launch a stock trading app in the United States?",
        a: "It depends on what the business does. The SEC says operating a platform enabling trading of securities, taking part in execution, receiving transaction based compensation or handling other people's funds or securities can point to broker-dealer registration. Many apps work through a registered brokerage partner instead. Take securities law advice before launch, because the label software does not settle the question.",
      },
      {
        q: "Can I build a trading app without a brokerage partner?",
        a: "You can build an information, watchlist, education or paper trading app with no real orders, with clear labelling and the right market data licence. For real customer trading you generally need either a registered brokerage partner or your own broker-dealer registration with SEC registration and FINRA membership, plus state requirements where they apply.",
      },
      {
        q: "What should I ask a development company before signing?",
        a: "Ask for live finance apps, provider connections the team has done before, references, who will do the work, how sandbox testing and security testing are handled, and what support covers during market hours. Confirm in the contract that your company owns the code, accounts, data and documentation, how records can be exported, and what happens if you change builder.",
      },
    ],
    sources: [
      { label: "SEC: Broker-Dealers", url: "https://www.sec.gov/resources-small-businesses/capital-raising-building-blocks/broker-dealers" },
      { label: "FINRA: How to Apply for membership", url: "https://www.finra.org/registration-exams-ce/broker-dealers/how-apply" },
      { label: "Apple Developer: Provide information for a complete review", url: "https://developer.apple.com/help/app-review/before-submitting-for-review/complete-review" },
      { label: "Google Play Console Help: Financial features declaration", url: "https://support.google.com/googleplay/android-developer/answer/13849271?hl=en-GB" },
      { label: "Alpaca: Broker API documentation", url: "https://alpaca.markets/sdks/python/broker.html" },
    ],
    status: "published",
  },
  {
    slug: "stock-bonus-plan",
    title: "Stock Bonus Plan: How It Works for Employers and Staff",
    excerpt:
      "A stock bonus plan is a qualified retirement plan paid in employer stock. Here is how contributions, vesting and distributions work.",
    category: "investing",
    primaryKeyword: "stock bonus plan",
    secondaryKeywords: ["stock bonus plan vs ESOP", "employee stock bonus plan", "stock bonus retirement plan", "how does a stock bonus plan work"],
    publishedAt: "2026-12-28",
    updatedAt: "2026-12-28",
    readingMinutes: 7,
    image: "/images/stock-bonus-plan.svg",
    imageAlt:
      "A checklist for a stock bonus plan, covering employer contributions, vesting, distribution in company stock and concentration risk",
    intro:
      "A stock bonus plan is a qualified retirement plan in which the benefit is distributable in stock of the employer. The Treasury regulation at 26 CFR 1.401-1 describes it as similar to a profit-sharing plan, except that employer contributions are not necessarily dependent on profits and benefits are distributable in employer stock. It is not a cash bonus, a stock option grant or a promise of a fixed pension, and the value in each account rises and falls with the company share price.",
    takeaways: [
      "The defining feature is the form of the benefit. A stock bonus plan provides benefits similar to a profit-sharing plan, but distributable in stock of the employer company.",
      "An ESOP is a special kind of stock bonus plan. The IRS describes an employee stock ownership plan as a stock bonus plan, or a stock bonus and money purchase combination, designed to invest primarily in qualifying employer securities.",
      "Only an ESOP can borrow on the credit of the company to buy employer stock. The National Center for Employee Ownership also notes that a stock bonus plan has no minimum percentage that must be held in company stock.",
      "Vesting decides what a leaver keeps. For employer contributions to a defined contribution plan, the slowest schedules the IRS allows are 100 percent after 3 years, or a graded schedule reaching 100 percent after 6 years.",
    ],
    sections: [
      {
        heading: "What a stock bonus plan is, in plain words",
        paragraphs: [
          "Start with the legal definition, because the name misleads people. It sounds like a bonus paid in shares at the end of a good year. In United States tax law it is a retirement plan. The regulation at 26 CFR 1.401-1 says a stock bonus plan is established and maintained by an employer to provide benefits similar to those of a profit-sharing plan, except that contributions are not necessarily dependent on profits and the benefits are distributable in stock of the employer company. For allocating and distributing that stock, the plan is subject to the same requirements as a profit-sharing plan.",
          "Three parts of that definition do the work. First, there is a written plan and a trust that holds the assets for employees and their beneficiaries. Second, each participant has an account, and what they eventually receive depends on contributions and investment results, so it is a defined contribution plan rather than a pension that promises a set monthly amount. Third, the benefit can be paid in the employer's own shares. That last point is what separates it from an ordinary profit-sharing plan, where the account is usually paid in cash.",
          "Our investing section covers accounts and strategies in the same plain way, and the same habit helps here. Ask what the plan is in law, who puts money or shares in, and in what form the benefit comes out. Those three answers tell you more than the word bonus does.",
        ],
      },
      {
        heading: "How money and shares get into accounts",
        paragraphs: [
          "In the usual design the employer makes the contributions. It can contribute shares of its own stock directly, or contribute cash that the plan trust uses to buy employer stock. Contributions do not have to follow profits, which is one difference from a classic profit-sharing plan, although a company can still link its contribution decision to how the year went. The plan document sets who is eligible, when people join, and the formula that allocates each contribution among participants.",
          "Allocation formulas vary, but they must be definite and must not discriminate in favour of highly compensated employees. The National Center for Employee Ownership, known as NCEO, notes that stock bonus plans can use permitted disparity and cross-testing in allocation, options that are not open to ESOPs. In plain terms, that gives an employer more ways to divide a contribution, provided the result passes the nondiscrimination rules that apply to qualified plans. Employees should be able to see the formula in the plan summary rather than guess from the amount that landed in an account.",
          "Tax treatment follows the qualified plan pattern. NCEO states that contributions to stock bonus plans are tax-deductible for the employer, up to 25 percent of eligible compensation, and that employees are taxed in the same way as in other defined contribution plans, based on distributions that are not rolled over to another qualified plan or an IRA. Limits, deadlines and the exact deduction depend on the plan year and the employer's position, so an employer setting one up needs its own tax advice rather than a general figure from an article.",
        ],
      },
      {
        heading: "Vesting: what you keep if you leave",
        paragraphs: [
          "An allocation is not the same as ownership. Vesting is the share of the employer-funded account that belongs to the participant if they leave, and the plan document sets the schedule within legal limits. NCEO notes that ESOPs, profit-sharing plans and stock bonus plans share the same general rules for eligibility, allocation and vesting, and are governed by the Employee Retirement Income Security Act, known as ERISA.",
          "The IRS sets out the slowest schedules allowed for employer contributions to a qualified defined contribution plan. Under 3-year cliff vesting, a participant is 0 percent vested before completing 3 years of service and 100 percent vested at 3 years. Under 6-year graded vesting, the vested share is 20 percent after 2 years, then 40, 60 and 80 percent, reaching 100 percent after 6 years. A plan can vest faster, including immediately, and the IRS notes that a participant must be 100 percent vested at normal retirement age and on plan termination.",
          "For staff, the practical questions are simple. When do I join the plan, what service counts, what is my vested percentage today, and what happens to the unvested part if I resign, retire, become disabled or die. For employers, vesting is a retention tool with a cost. A slow schedule may keep people longer, but it also means long-serving staff watch part of the account sit out of reach, which can weaken the ownership message the plan was meant to send.",
        ],
      },
      {
        heading: "Stock bonus plan vs ESOP vs profit-sharing plan",
        paragraphs: [
          "These three are close relatives, and the differences decide which one fits a company. A profit-sharing plan allocates employer contributions to accounts and usually pays the benefit in cash. It has no requirement to hold company stock. A stock bonus plan is similar, but the benefit is distributable in employer stock, and the participant generally must have the right to demand distribution in that form, with exceptions that NCEO lists for S corporations and for companies whose bylaws require shares to be held by employees.",
          "An ESOP goes further. The IRS describes it as an individually designed stock bonus plan qualified under Internal Revenue Code Section 401(a), or a stock bonus and money purchase combination, designed to invest primarily in qualifying employer securities. Every ESOP is built on a stock bonus plan, but not every stock bonus plan is an ESOP. The extra ESOP rules bring extra tax features, and they also bring stricter duties on valuation, diversification and distributions.",
          "The clearest practical difference is borrowing. Only an ESOP can borrow money from the company or on the credit of the company to buy employer stock, which is how a debt-funded ESOP buys a large block of shares at once, often from a departing owner. A stock bonus plan that is not an ESOP cannot do that. It receives shares or cash year by year. NCEO makes the related point that a company which does not need plan borrowing, the seller tax deferral available in some C corporation ESOP sales, or the S corporation ESOP tax benefits may find no special benefit in a statutory ESOP, and a stock bonus plan has less restrictive rules on distributions, valuation and how much must be held in company stock.",
        ],
        subsections: [
          {
            heading: "Not the same as stock options",
            paragraphs: [
              "A stock option is a right to buy shares at a set price during a set period. A stock bonus plan is a retirement plan trust that holds shares in participant accounts. The tax timing, the paperwork and the risk are different, which is why our guides to an employee stock option attorney and to a financial advisor for stock options deal with grants and exercise decisions rather than plan accounts. If an employer uses both, keep the two sets of documents apart and check each on its own terms.",
            ],
          },
        ],
      },
      {
        heading: "Distributions, valuation and the right to sell",
        paragraphs: [
          "Benefits are normally paid after a plan event such as leaving the company, retirement, disability or death, and the plan document sets the timing and form within the legal limits. NCEO summarises the stock bonus position as a distribution that generally must be offered starting within six years after the end of the plan year of termination, or within one year after the end of the plan year following termination for death, disability or retirement. Participants should check their own plan summary, because a plan can pay sooner than the latest date the law allows.",
          "Form matters as much as timing. Because the benefit is distributable in employer stock, a participant may receive actual shares rather than cash, subject to the exceptions noted earlier. For a listed company, shares can usually be sold in the market. For a private company there is no market, so the put option matters. NCEO states that employees must have a put option on shares distributed to them under a stock bonus plan, meaning a right to sell the shares back under the plan terms. Ask at what price, over what period, and whether payment can be made in instalments.",
          "Valuation sits behind every number in a private company plan. NCEO notes that an annual valuation is required by statute for an ESOP, while for a stock bonus plan it is not required by statute but is strongly advised for fiduciary protection. That is a sensible warning. Without a regular independent valuation, neither the employer nor the staff can tell whether allocations, distributions and buybacks use a fair price, and the trustee who runs the plan for the exclusive benefit of participants carries the risk if the price is wrong.",
        ],
      },
      {
        heading: "Risks and questions to ask before you rely on one",
        paragraphs: [
          "The main risk is concentration. A stock bonus account can hold a large share of its value in one company, which is also the source of the participant's wages. If the company does badly, income and retirement savings can fall together. Diversification rights depend on the type of company and plan. NCEO notes no diversification requirement for a private company stock bonus plan, while public company participants generally can diversify out of company stock, with a possible three years of service condition for employer contribution shares. Check what your plan allows, and when.",
          "Employers should ask a different set of questions. Is the aim broad employee ownership, a retirement benefit, a retention tool, or a route for an owner to sell. Does the company need the plan to borrow, which points to an ESOP, or will annual contributions do the job. Who will act as trustee, who will value the shares, how will the company fund buybacks when people leave, and what will administration, testing and annual filings cost each year. A plan that is cheap to start can still be expensive to run badly.",
          "This article is general information only, not financial, tax or legal advice. Plan documents control eligibility, allocation, vesting, distributions and any right to sell shares back, and tax rules change. Staff should read the plan summary and their account statements, and ask the plan administrator about anything unclear. Employers should take advice from a benefits lawyer and a tax adviser before adopting or amending a plan, and should not copy another company's design without checking that it fits their own workforce and cash flow.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is a stock bonus plan?",
        a: "It is a qualified retirement plan that provides benefits similar to a profit-sharing plan, except that employer contributions are not necessarily dependent on profits and benefits are distributable in stock of the employer company. That is the definition in the Treasury regulation at 26 CFR 1.401-1. Each participant has an account, and its value depends on contributions and the share price.",
      },
      {
        q: "How is a stock bonus plan different from an ESOP?",
        a: "An ESOP is a special kind of stock bonus plan designed to invest primarily in qualifying employer securities, as the IRS describes it. Only an ESOP can borrow on the credit of the company to buy employer stock. A stock bonus plan has no minimum percentage that must be held in company stock and has less restrictive rules on valuation and distributions, but it does not get the extra ESOP tax features.",
      },
      {
        q: "Do employees pay for shares in a stock bonus plan?",
        a: "In the usual design, no. The employer contributes shares directly or contributes cash that the plan trust uses to buy employer stock, and the contribution is allocated to participant accounts under the plan formula. NCEO notes that employer contributions are tax-deductible up to 25 percent of eligible compensation, and employees are taxed on distributions that are not rolled over, as in other defined contribution plans.",
      },
      {
        q: "When do I own the shares in my account?",
        a: "Ownership follows the plan vesting schedule. For employer contributions to a defined contribution plan, the slowest schedules the IRS allows are 100 percent vested after 3 years of service, or a graded schedule of 20 percent after 2 years rising to 100 percent after 6 years. A plan can vest faster. You must be fully vested at normal retirement age and on plan termination.",
      },
      {
        q: "What happens when I leave the company?",
        a: "The plan document sets the timing and form of payment within legal limits. NCEO summarises the general rule as a distribution offered starting within six years after the end of the plan year of termination, sooner for death, disability or retirement. You may be able to demand payment in employer stock, subject to exceptions, and distributed shares carry a put option to sell them back under the plan terms.",
      },
    ],
    sources: [
      { label: "26 CFR 1.401-1: Qualified pension, profit-sharing, and stock bonus plans", url: "https://www.law.cornell.edu/cfr/text/26/1.401-1" },
      { label: "IRS: Employee stock ownership plans determination letter application review process", url: "https://www.irs.gov/retirement-plans/employee-stock-ownership-plans-determination-letter-application-review-process" },
      { label: "NCEO: How ESOPs, Profit Sharing and Stock Bonus Plans Differ as EO Vehicles", url: "https://www.nceo.org/articles/esops-profit-sharing-stock-bonus-plans" },
      { label: "IRS: Issue Snapshot, Vesting schedules for matching contributions", url: "https://www.irs.gov/retirement-plans/issue-snapshot-vesting-schedules-for-matching-contributions" },
    ],
    status: "published",
  },
  {
    slug: "stock-plan-administration",
    title: "Stock Plan Administration: What a Stock Plan Administrator Does",
    excerpt:
      "Stock plan administration is the record keeping behind employee equity. Here is what an administrator does, and how to choose one.",
    category: "finance",
    primaryKeyword: "stock plan administration",
    secondaryKeywords: ["stock plan administrator", "equity plan administration", "employee stock plan administrator", "stock plan administration services"],
    publishedAt: "2026-12-29",
    updatedAt: "2026-12-29",
    readingMinutes: 7,
    image: "/images/stock-plan-administration.svg",
    imageAlt:
      "A checklist for stock plan administration, covering grants, vesting records, exercises, tax forms and participant statements",
    intro:
      "Stock plan administration is the day to day record keeping and processing behind an employee equity plan, from grant and vesting records to exercises, share deliveries and tax forms. A stock plan administrator is the person, team or outside provider who keeps those records accurate. The plan document and the board still set the rules, so administration is about applying those rules correctly, not deciding who gets what.",
    takeaways: [
      "Administration covers the full life of an award. Grants, vesting, exercises, releases, cancellations and share deliveries all need a dated record that payroll, accounting and the participant can rely on.",
      "The award type drives the work. The National Center for Employee Ownership lists five basic kinds of individual equity compensation: stock options, restricted stock and restricted stock units, stock appreciation rights, phantom stock, and employee stock purchase plans.",
      "Tax forms are part of the job. The IRS notes that an employee who exercises an incentive stock option should receive Form 3921, and a participant in an employee stock purchase plan should receive Form 3922 after the first transfer or sale of the shares.",
      "A provider does not remove the employer's duties. The company still owns the plan, the share pool, board approvals and the accuracy of the data it sends to any outside administrator.",
    ],
    sections: [
      {
        heading: "What stock plan administration means",
        paragraphs: [
          "A stock plan is a set of promises made over many years. A company grants options or units today, they vest over time, some people leave, some exercise, shares are issued or sold, and tax has to be reported at each step. Stock plan administration is the work of tracking every one of those events against the plan document and each grant agreement, so that the number of shares promised, issued and still available is never a guess.",
          "It helps to separate three roles that are often mixed up. The board, or a committee it appoints, approves the plan, the share pool and individual grants. The stock plan administrator records and processes what was approved. A broker or transfer agent, where one is used, holds or moves the actual shares. One provider may do more than one of these jobs, but they are different jobs, and a contract should say which ones are included.",
          "Our finance section covers the services around the stock market in the same way, by asking what a service is, when people need it, and what to check before hiring anyone. That approach fits here. Administration looks like software, but the risk sits in the records, the deadlines and the handoffs between human resources, payroll, finance and legal.",
        ],
      },
      {
        heading: "The records an administrator keeps",
        paragraphs: [
          "The starting record is the share pool. The administrator tracks how many shares the plan allows, how many have been granted, how many were forfeited or cancelled and returned to the pool, and how many remain for future grants. If that count is wrong, a company can promise more shares than the plan or its charter allows, and fixing that later can mean new approvals and amended grants.",
          "Next comes the grant record for each person. It should show the award type, grant date, number of shares or units, exercise price where there is one, vesting schedule, expiry date and any special terms such as acceleration on a sale of the company. The National Center for Employee Ownership, known as NCEO, notes that in most option plans the exercise price is the fair market value of the stock at the time the grant is made. That price, and the valuation behind it, belong in the file, because tax and accounting both depend on them.",
          "Vesting and status changes are where errors creep in. Start dates, leaves of absence, part time changes, promotions, transfers between group companies and leaving dates can all change what vests and how long a leaver has to exercise. The administrator needs those changes from human resources in good time, and needs a clear rule for each one. Our guide to a financial advisor for stock options makes the same point from the employee side: the grant agreement and the equity plan control your rights, not a summary in an offer letter.",
        ],
      },
      {
        heading: "Work by award type",
        paragraphs: [
          "Options need exercise processing. When a participant exercises, the administrator checks the vested amount, takes payment or arranges a cashless exercise where the plan allows one, works out the tax withholding with payroll, and arranges for shares to be issued or delivered. NCEO describes the common exercise routes as paying cash, exchanging shares already owned, a same day sale through a broker, or selling enough shares to cover the exercise price and possibly the taxes. A private company may offer only some of these, and may restrict sale of the shares until a sale or public offering.",
          "Restricted stock and restricted stock units, known as RSUs, need release processing instead. Shares or units vest, tax is withheld, often by holding back some shares, and the rest are delivered to the participant. Restricted stock can involve a Section 83(b) election at grant, while RSU recipients cannot make that election, as NCEO explains. The administrator should keep any election copy with the grant record, because payroll treatment years later may depend on it.",
          "Employee stock purchase plans, known as ESPPs, run on payroll deductions. Administration means enrolment windows, deduction changes, purchase periods, refunds for people who withdraw or leave, and the purchase itself at the plan price. Stock appreciation rights and phantom stock are different again. They pay cash or shares based on share value rather than giving shares at grant, so the administrator tracks a liability and a payout date instead of a share delivery. One system has to handle all of these without mixing up their rules.",
        ],
        subsections: [
          {
            heading: "Incentive stock options need extra tracking",
            paragraphs: [
              "Incentive stock options, known as ISOs, carry qualification rules that an administrator has to watch. NCEO lists conditions that include holding the stock for at least one year after exercise and two years after grant for the best tax treatment, an exercise price not below market value at grant, and a limit of $100,000 of stock, measured at grant date value, first becoming exercisable in any calendar year. Tracking that limit across overlapping grants is a classic administration task, because any portion above the limit is treated as a nonqualified option.",
            ],
          },
        ],
      },
      {
        heading: "Tax, accounting and reporting support",
        paragraphs: [
          "Tax reporting is built into the calendar. The IRS explains that options granted under an employee stock purchase plan or an incentive stock option plan are statutory stock options, while other options are nonstatutory, and the timing of income differs between them. For most nonstatutory options, there is no tax at grant, and the participant includes in income the fair market value of the stock received on exercise, less the amount paid. Payroll needs that amount in the right pay period, with withholding handled under the rules that apply to wages.",
          "Two information forms are easy to miss. After exercising an ISO, the employee should receive Form 3921 from the employer, reporting dates and values needed for the tax return. After the first transfer or sale of ESPP shares, the employee should receive Form 3922. The IRS also notes that for a Section 423 ESPP, no amount is included in gross income at grant or exercise, and the holding period test looks at the later of one year after the stock was transferred and two years after the option was granted. An administrator who cannot produce those dates and values has a gap in the record.",
          "Accounting needs its own feed. NCEO notes that companies must use an option pricing model to calculate the value of option awards at grant and show it as an expense on the income statement, adjusted for vesting experience. Finance will ask for grant, forfeiture and exercise data each period, plus share counts for earnings per share. Public companies add proxy and annual report disclosure, insider reporting support and blackout controls. None of that is glamorous, and all of it is checked by auditors.",
        ],
      },
      {
        heading: "In house, software, or an outside provider",
        paragraphs: [
          "A small private company with a handful of option grants can often administer the plan in house, with a careful spreadsheet, a named owner and legal review of grants. The risk is not the tool. It is key person risk, weak version control and a vesting error that nobody spots until a financing or sale, when investors check the cap table line by line. If one person holds the only copy of the records, the company has a problem whatever software it buys.",
          "As headcount and award types grow, companies usually move to equity administration software, a broker led stock plan service, or a transfer agent that also administers plans. Names people commonly see in this market include Carta for private company cap tables and equity plans, and broker or transfer agent services linked to firms such as Fidelity, Morgan Stanley and Computershare for larger and public company plans. Treat that as a starting list for research, not a ranking. Services, pricing and minimum sizes change, so check each provider's current offer in writing before relying on it.",
          "Whichever route a company takes, the employer keeps real duties. It must approve grants properly, keep valuations current where they are needed, send accurate joiner and leaver data, run payroll withholding, and answer participant questions about their own awards. Outsourcing the system does not outsource responsibility for a wrong grant or a missed tax form. Our earlier guide to a stock bonus plan shows the same pattern in retirement plans: a trustee or administrator helps, but the plan document and the employer still control the outcome.",
        ],
      },
      {
        heading: "How to choose and check an administrator",
        paragraphs: [
          "Start with fit. List your award types, countries, participant count, private or public status, and the events you expect in the next two years, such as a financing, a tender offer or a public listing. Then ask each provider to show, in a live demonstration with sample data, a grant, a vesting change, a leaver, an exercise, an RSU release and an ESPP purchase. A sales deck will not reveal whether leaver processing matches your plan rules. A worked example usually will.",
          "Ask about the handoffs. How does human resources data arrive, and how are errors flagged. How does the system send taxable amounts to payroll, and in what format. What reports does finance get for expense and share counts. Who issues Forms 3921 and 3922, and who checks them. What participant support is included, in which hours and languages, and what happens when an employee disputes a vesting balance. Put service levels and correction duties in the contract, not in an email thread.",
          "Finally, check cost and exit. Ask for the full fee picture: platform or per participant fees, implementation, broker or transfer agent charges, and fees for corporate actions. Ask how you get your data out if you leave, in what format, and how long the provider keeps records after termination. This article is general information only, not financial, tax or legal advice. Equity plans sit under tax, securities and employment rules that vary by country and company type, so take advice from your own lawyers and tax advisers before adopting a plan or signing an administration contract.",
        ],
      },
    ],
    faqs: [
      {
        q: "What does a stock plan administrator do?",
        a: "The administrator keeps the records and processes the events behind an employee equity plan. That includes the share pool count, grant and vesting records, exercises and share deliveries, leaver processing, participant statements, and data for payroll, accounting and tax forms. The board still approves the plan and grants, so the administrator applies approved rules rather than setting them.",
      },
      {
        q: "What is the difference between a stock plan administrator and a transfer agent?",
        a: "An administrator tracks awards and plan events for participants. A transfer agent maintains the official record of issued shares and shareholders and handles transfers of those shares. Some providers do both, and a broker may hold delivered shares in participant accounts. A contract should state which of these roles the provider is taking on.",
      },
      {
        q: "Which award types need administration?",
        a: "All of them. NCEO lists five basic kinds of individual equity compensation: stock options, restricted stock and restricted stock units, stock appreciation rights, phantom stock, and employee stock purchase plans. Each has different vesting, payment, tax and reporting steps, so the system has to apply the right rules to each award.",
      },
      {
        q: "What tax forms does stock plan administration produce?",
        a: "The common ones are Form 3921 after an incentive stock option exercise and Form 3922 after the first transfer or sale of shares bought through an employee stock purchase plan. The IRS says both forms report dates and values the employee needs for the tax return. Payroll also needs taxable amounts from exercises and releases for wage reporting and withholding.",
      },
      {
        q: "Can a small company administer its own stock plan?",
        a: "Often yes, while grants are few and simple, provided one named person owns the records, grants get legal review, and the share pool and vesting data are checked regularly. Companies usually move to software or an outside provider as participants, award types and countries grow, or when a financing or sale makes cap table accuracy critical.",
      },
    ],
    sources: [
      { label: "NCEO: Stock Options, ESPPs and Other Individual Equity Compensation Plans", url: "https://www.nceo.org/employee-ownership/equity-compensation" },
      { label: "IRS: Topic No. 427, Stock Options", url: "https://www.irs.gov/taxtopics/tc427" },
      { label: "IRS: Stocks (Options, Splits, Traders) 4, employee stock purchase plans", url: "https://www.irs.gov/faqs/capital-gains-losses-and-sale-of-home/stocks-options-splits-traders/stocks-options-splits-traders-4" },
    ],
    status: "published",
  },
  {
    slug: "how-to-accept-stock-donations-as-a-nonprofit",
    title: "How to Accept Stock Donations as a Nonprofit: Steps, Forms and Benefits",
    excerpt:
      "How to accept stock donations as a nonprofit, from opening a brokerage account to the donor acknowledgement, IRS forms and selling the shares.",
    category: "finance",
    primaryKeyword: "how to accept stock donations as a nonprofit",
    secondaryKeywords: ["nonprofit accepting stock donations", "accept stock donations nonprofit", "stock donation acknowledgement letter", "donate stock to charity"],
    publishedAt: "2026-12-30",
    updatedAt: "2026-12-30",
    readingMinutes: 7,
    image: "/images/how-to-accept-stock-donations-as-a-nonprofit.svg",
    imageAlt:
      "A checklist for accepting stock donations as a nonprofit, covering a brokerage account, DTC transfer instructions, the donor acknowledgement and selling the shares",
    intro:
      "To accept stock donations, a nonprofit needs a brokerage account in its legal name, clear transfer instructions for donors, and a board policy on selling shares when they arrive. The donor's broker then transfers the shares unsold into that account. Your job is to match the shares to the donor, send a written acknowledgement that describes the shares without stating a value, and sell under your policy.",
    takeaways: [
      "A bank account cannot receive shares. The organisation needs a brokerage account, and donors need the broker name, the DTC number, the account name and the account number to make the transfer.",
      "Ask donors to tell you before they transfer. Electronic transfers often arrive with no donor name attached, so a short notice form or email is how you match shares to the person who gave them.",
      "For a gift of $250 or more, the donor needs a contemporaneous written acknowledgement. The IRS says it must describe the property contributed and say whether any goods or services were provided in return.",
      "Publicly traded shares are the simple case. The IRS treats them separately from other donated property, and the donee signing duty on Form 8283 does not apply to publicly traded securities.",
    ],
    sections: [
      {
        heading: "Why donors give stock instead of cash",
        paragraphs: [
          "Stock donations usually involve shares that have risen in value since the donor bought them. Bloomerang, which writes for nonprofit fundraisers, explains the two attractions for the donor. A donor can generally claim a charitable deduction based on the full fair market value of long term appreciated securities at the time of the transfer, and by giving the shares directly instead of selling first, the donor generally avoids capital gains tax on the growth in value. Tax situations vary, so donors should take their own tax advice, and your giving page should say so.",
          "The holding period matters. Bloomerang notes that to deduct the full fair market value, the donor generally must have owned the shares for more than one year. Shares held for one year or less are treated less generously, with the deduction limited to the lower of the current value or what the donor paid. That is the donor's calculation, not yours, but knowing the outline helps you answer basic questions without giving tax advice.",
          "There is also a limit on who benefits. The IRS says charitable contributions are generally deductible only if the donor itemises, and that from tax year 2026 people who do not itemise may deduct a limited amount of cash contributions. That cash route does not cover stock. So stock giving mainly suits donors who itemise and hold appreciated shares, which is why it tends to feature in year end appeals and planned giving conversations rather than small monthly giving.",
        ],
      },
      {
        heading: "Set up before the first gift arrives",
        paragraphs: [
          "Start with eligibility and a route for receiving shares. Confirm the organisation is a qualified charity in good standing, because only qualified organisations can receive tax deductible contributions, as the IRS puts it. Then choose how shares will reach you. The common routes are your own brokerage account, a stock donation platform that handles intake and sale for a fee, or a community foundation or donor advised fund sponsor that processes the gift on your behalf. A platform costs money on each gift but saves staff time. Your own account costs little to run but needs a named person to watch for arrivals and place sales.",
          "If you open a brokerage account, open it in the organisation's legal name. Bloomerang lists the documents brokers commonly ask for: the IRS determination letter, articles of incorporation and bylaws, the tax identification number, and a board resolution authorising named officers to open and trade on the account. Ask about fees before you sign, including any account fee, charge per sale, fee to receive shares and fee to move cash to your bank. Then record the two details every donor will need, the account number and the broker's DTC number, the code brokers use to route shares to each other.",
          "Our finance section covers the services around the stock market by asking what a service is, when people need it, and what to check before hiring anyone. The same checks apply to a donation platform. Ask what percentage or flat fee it takes, how long cash takes to reach your bank, who issues the acknowledgement, and what donor details you receive. A fee that looks small on a large gift can still be worth paying if it means gifts are matched and thanked properly, but the board should see the numbers in writing.",
        ],
      },
      {
        heading: "Write the gift acceptance policy",
        paragraphs: [
          "A short written policy, approved by the board before you promote stock giving, prevents most arguments later. It should say which securities you accept, who may authorise a sale, how quickly shares are sold, and which gifts need board or finance committee review before acceptance. Publicly traded stock, mutual funds and exchange traded funds are the straightforward cases. Closely held stock in a private company, restricted shares, options and thinly traded securities are not, because they can be hard to value, hard to sell, or carry legal restrictions.",
          "Most small and mid sized nonprofits sell donated shares as soon as they arrive. Bloomerang describes this immediate sale approach as the usual practice, because holding shares turns a gift into a market bet. If the price falls the following week, programme funding falls with it, and nobody gave the shares so the charity could trade. Selling promptly also fixes the cash amount close to the value the donor had in mind. If your board wants to hold some gifts as investments, that belongs in an investment policy with clear limits, not in a case by case decision by whoever opens the account that day.",
          "The policy should also cover donor restrictions and minimum gift size. A donor may ask for proceeds to fund a named programme, which is normal, or may ask you to hold a named company's shares, which conflicts with a sell on arrival rule and needs a polite no or a board decision. Some organisations set a minimum for stock transfers, because matching, acknowledging and selling a very small gift takes the same staff time as a large one. Whatever you decide, publish the essentials so donors are not surprised.",
        ],
      },
      {
        heading: "Give donors clear transfer instructions",
        paragraphs: [
          "Donors cannot guess your account details, so put one clean instruction block on your ways to give page and in a one page sheet you can email. It should name your broker, the DTC number, the account name exactly as registered, the account number, your legal name and tax identification number, and a contact name and email for questions. Tell donors plainly not to sell the shares first. The tax benefit they are aiming for depends on the shares reaching you unsold.",
          "The most useful line in the instructions is the request to notify you before transferring. Bloomerang warns that electronic DTC transfers often arrive with no donor name attached. Without notice, you may see 200 shares land in the account and have no idea whom to thank, which acknowledgement to send, or whether the gift was restricted. Ask the donor to email your contact with their name, the company and ticker, the number of shares, their broker's name and the expected date. A short form on the giving page does the same job and creates a record.",
          "Timing deserves a plain warning near year end. A transfer takes time to settle, and a donor who instructs a broker on the last day of December may find the shares arrive in January. The gift date for the donor is tied to delivery into your account, so encourage donors to start early and confirm arrival with you. If a donor is working to a deadline, your prompt confirmation that shares have landed is part of good stewardship, not an extra.",
        ],
      },
      {
        heading: "Acknowledge the gift the IRS way",
        paragraphs: [
          "Once shares arrive, match them to the donor notice, record the company, ticker, number of shares and arrival date, and send the acknowledgement promptly. For any contribution of $250 or more, the IRS requires the donor to obtain and keep a contemporaneous written acknowledgement from the organisation. It must describe any property contributed, and it must say whether the organisation provided any goods or services in exchange for the gift, with a description and good faith estimate of value if it did. For a pure stock gift, the usual sentence is that no goods or services were provided in return.",
          "Do not put a dollar value on the shares in your letter. The description is the security and the number of shares, for example 100 shares of a named company, received on a stated date. Valuing the gift is the donor's task. Bloomerang notes that the value of publicly traded stock is worked out from the average of the highest and lowest quoted selling prices on the date the shares are delivered into the nonprofit's account, not simply the closing price. If your letter states a value and the donor's calculation differs, you have created confusion you did not need.",
          "Keep your own file for each gift. It should hold the donor notice, the broker confirmation showing shares received, a copy of the acknowledgement, the sale confirmation and the amount that reached your bank. Book the gift at its value on arrival under your accounting policy, and treat any difference on sale as your gain or loss. That file is what your accountant or auditor will ask for, and it is far easier to build on the day than to rebuild at year end.",
        ],
        subsections: [
          {
            heading: "Forms 8283 and 8282, in plain terms",
            paragraphs: [
              "Form 8283 is the donor's form for noncash contributions. The IRS says a donor whose deduction for a noncash contribution is more than $500 must attach Form 8283, and larger gifts of most property need a qualified appraisal and Section B of the form. Publicly traded securities are the exception that makes stock giving simple. The IRS states that the donee must sign Part V of Section B unless publicly traded securities are donated, and that a qualified appraisal is required for property other than money or publicly traded securities. So for listed shares, you normally sign nothing on the donor's form.",
              "Form 8282 is the donee information return, and it applies to a narrower set of gifts. The IRS explains that if an organisation receives charitable deduction property and sells or disposes of it within three years, it must file Form 8282 within 125 days of the disposition and give a copy to the donor. Charitable deduction property means property, other than money or publicly traded securities, for which the organisation signed an appraisal summary or Form 8283. In practice, Form 8282 is a concern for private company stock and other appraised property, not for listed shares you sold on arrival. If a donor offers private shares, take legal and tax advice before accepting, and diary the three year window if you do.",
            ],
          },
        ],
      },
      {
        heading: "Promote it, then handle the awkward cases",
        paragraphs: [
          "Setup alone does not produce gifts. Donors who see stock giving on other charity websites and not on yours will assume you do not accept it. Add appreciated securities to your ways to give page, mention it in year end appeals, and train anyone who talks to major donors to raise it when a supporter mentions a portfolio. Keep the explanation short: give shares instead of cash, do not sell first, tell us before you transfer, and take your own tax advice. Link the instruction sheet and the notice form from the same page.",
          "Awkward cases will still arrive. Shares may land with no name despite your instructions, so check the account regularly in December and keep a list of unmatched arrivals to work through with your broker. A donor may send shares in a company you would rather not hold, which your sell on arrival policy already answers. A donor may offer private company stock with a hopeful valuation and no buyer, which is where the gift acceptance policy earns its keep, because an unsellable asset still costs time, filings and possibly tax. Declining politely, with the policy as the reason, protects the relationship better than accepting and struggling.",
          "This article is general information only, not financial, tax or legal advice. Charitable deduction rules, acknowledgement requirements and state charity rules change, and private or restricted stock raises questions this guide only flags. Before you launch stock giving, or accept anything other than listed shares, have your accountant and lawyer check your policy, your acknowledgement template and your account arrangements against the current IRS guidance.",
        ],
      },
    ],
    faqs: [
      {
        q: "What does a nonprofit need to accept stock donations?",
        a: "A brokerage account in the organisation's legal name, or a platform or community foundation that receives shares for you, plus transfer instructions for donors and a board policy on selling. Donors need your broker name, DTC number, account name and account number, and they should tell you before transferring so you can match the shares to them.",
      },
      {
        q: "Should a nonprofit sell donated stock straight away?",
        a: "Usually yes. Most small and mid sized nonprofits sell on arrival, which locks in the cash value and avoids turning a gift into a market risk. Holding shares should only happen under a written investment policy approved by the board, with clear limits.",
      },
      {
        q: "What must the acknowledgement letter for a stock gift say?",
        a: "For a gift of $250 or more, the IRS requires a contemporaneous written acknowledgement describing the property contributed and stating whether any goods or services were provided in return. For stock, describe the company and number of shares and the date received. Do not state a dollar value, because valuing the gift is the donor's task.",
      },
      {
        q: "Does the nonprofit sign Form 8283 for donated shares?",
        a: "Not for publicly traded securities. The IRS says the donee must sign Part V of Section B of Form 8283 unless publicly traded securities are donated. Signing, qualified appraisals and possible Form 8282 filing come into play for other property, such as private company stock, which is why those gifts need advice before acceptance.",
      },
      {
        q: "Why do donors give appreciated stock instead of selling and giving cash?",
        a: "A donor who has held shares for more than one year can generally deduct the full fair market value at transfer and avoids capital gains tax on the growth, instead of selling, paying tax on the gain, and giving what is left. The deduction generally requires itemising, limits apply, and donors should take their own tax advice.",
      },
    ],
    sources: [
      { label: "IRS: Charitable organizations, substantiating noncash contributions", url: "https://www.irs.gov/charities-non-profits/charitable-organizations/charitable-organizations-substantiating-noncash-contributions" },
      { label: "IRS: Topic No. 506, Charitable contributions", url: "https://www.irs.gov/taxtopics/tc506" },
      { label: "Bloomerang: Should nonprofits accept stock donations? How to get started", url: "https://bloomerang.com/blog/should-nonprofits-set-up-stock-donations" },
    ],
    status: "published",
  },
  {
    slug: "thrivent-global-stock-fund",
    title: "Thrivent Global Stock Fund: Tickers, Fees, Holdings and Risks",
    excerpt:
      "Thrivent Global Stock Fund (IILGX and AALGX) holds US and foreign shares for long term growth. Here are its fees, holdings, minimums and risks.",
    category: "investing",
    primaryKeyword: "thrivent global stock fund",
    secondaryKeywords: ["IILGX", "AALGX", "Thrivent Global Stock Fund expense ratio", "Thrivent Global Stock Fund holdings"],
    publishedAt: "2026-12-31",
    updatedAt: "2026-12-31",
    readingMinutes: 7,
    image: "/images/thrivent-global-stock-fund.svg",
    imageAlt:
      "A summary card for Thrivent Global Stock Fund showing its two tickers, IILGX and AALGX, its global share holdings and its expense ratios",
    intro:
      "Thrivent Global Stock Fund is an actively managed mutual fund that seeks long term capital growth from shares in the United States and other countries. It has two share classes, Class S under the ticker IILGX and Class A under AALGX, which hold the same portfolio at different costs. Thrivent describes it as a fund for investors with a long time horizon and a moderately aggressive risk tolerance.",
    takeaways: [
      "One portfolio, two prices. On Thrivent's fact sheet dated 30 September 2026, Class S (IILGX) charged 0.64% a year and Class A (AALGX) charged 0.95%, and Class A also carries a maximum sales charge of 4.50%.",
      "The fund is global, not foreign only. The United States was 67.40% of the fund on that fact sheet, followed by Japan at 6.80% and the United Kingdom at 4.30%.",
      "It is broadly spread but not an index fund. Thrivent reported 1,324 holdings and a 50% rolling turnover ratio, and the fund is measured against the MSCI ACWI Index.",
      "Past returns lagged that benchmark over the periods shown. To 30 September 2026, Class S returned 11.60% a year over ten years against 12.38% for the index, before any sales charge on Class A.",
    ],
    sections: [
      {
        heading: "What the fund is trying to do",
        paragraphs: [
          "Thrivent states the objective in one line: the fund seeks long term capital growth. It holds a diversified portfolio of global securities, which may include companies from all countries including the United States, and it typically spreads money across both growth and value shares. Growth companies are expected to grow earnings faster than the market, while value shares trade at a lower price against measures such as earnings. The fund leans towards large companies, which Thrivent notes are generally more stable but may grow more slowly than smaller companies.",
          "This is an actively managed fund, so a team chooses the shares rather than copying an index. Thrivent's fact sheet says the fund seeks to use fundamental and quantitative research to add value, and that it employs a multi-manager approach so each manager can focus on an area of expertise. The named managers are David Spangler, who has managed the fund since 2019, and David S. Royal and Stephen D. Lowe, who are both shown as managing it since 2026. A change of named managers is worth noting when you read older performance, because the record was not all produced by the current team.",
          "Morningstar places the fund in its Global Large-Stock Blend category, and Thrivent measures it against the MSCI ACWI Index in US dollars with net returns. That index covers large and mid sized companies in developed and emerging markets, including the United States. It is a fair yardstick for a global fund, and it also sets the question an active fund has to answer: after fees, did the managers beat simply owning the broad global market?",
        ],
      },
      {
        heading: "Class S and Class A, and what each costs",
        paragraphs: [
          "The two tickers confuse many readers, so it helps to be plain. IILGX is Class S and AALGX is Class A. They are two ways of owning the same underlying portfolio, not two different strategies. The difference is cost, and over long periods cost is one of the few things about a fund you can know in advance.",
          "On the fact sheet dated 30 September 2026, the gross and net expense ratios were the same for both classes: 0.64% a year for Class S and 0.95% for Class A. In money terms, that is about $64 a year on every $10,000 invested in Class S and about $95 in Class A, taken from the fund rather than billed to you. Class A also has a maximum sales charge of 4.50% when you buy, and Thrivent's published Class A returns do not reflect that charge. If it applied in full, returns would be lower. Ask what you would actually pay, because sales charges can vary by amount and by how you buy.",
          "Do not assume both classes are open to you. Which class you are offered can depend on the account type and the route you buy through, so confirm the ticker on any application before you sign. If you are offered Class A, ask why, and what the total first year cost looks like next to Class S. Our investing section makes the same point about brokerage and fund costs generally: the headline return means little until you know every charge between you and the market.",
        ],
      },
      {
        heading: "What it owned at the last fact sheet",
        paragraphs: [
          "Holdings change, so treat the figures in this section as a dated snapshot from Thrivent's fact sheet of 30 September 2026, with holdings data as of 31 August 2026. Total fund assets were $2.49 billion and the fund held 1,324 positions. The top ten holdings made up 17.21% of the fund, which means no single company dominates, although the largest names will still look familiar to anyone who follows global markets.",
          "The largest holding was Thrivent Core EM Eq Fd at 3.74%, followed by NVIDIA at 2.39%, Amazon at 2.32% and Microsoft at 2.26%. Alphabet appeared twice, Class C at 1.40% and Class A at 1.00%, then Apple at 1.35%, ASML at 0.97%, Meta at 0.89% and JPMorgan Chase at 0.89%. By sector, information technology was the biggest weight at 28.34%, then financials at 17.78%, industrials at 12.09% and health care at 9.06%. A technology weight near three tenths of the fund is a real exposure to keep in mind if you already own a US index fund heavy in the same names.",
          "By country, the United States accounted for 67.40%, Japan 6.80%, the United Kingdom 4.30%, Taiwan 2.40% and Switzerland 2.30%. Developed markets were 92.16% of the fund and emerging markets 7.85%, based on country of domicile. So roughly two thirds of your money stays in US shares and one third goes abroad. If your aim is to add foreign exposure to a portfolio that is already all American, this fund dilutes that aim, because most of it is American too. If your aim is one fund covering the world, the mix is closer to the point.",
        ],
        subsections: [
          {
            heading: "Turnover, in plain terms",
            paragraphs: [
              "Thrivent reported a turnover ratio of 50% on a rolling twelve month basis to 31 August 2026. Turnover is a rough measure of how much of the portfolio was replaced over a year. At 50%, about half the portfolio turned over, which is active management rather than buy and hold. Trading creates costs inside the fund, and in a taxable account, selling holdings can also create taxable gains that get passed to shareholders. Neither point rules the fund out, but both belong in a decision, especially outside a retirement account.",
            ],
          },
        ],
      },
      {
        heading: "Performance, with the dates attached",
        paragraphs: [
          "Thrivent's fact sheet shows average annual returns to 30 September 2026, with dividends and capital gains reinvested. Class S returned 15.33% over one year, 20.12% a year over three years, 10.34% a year over five years and 11.60% a year over ten years. Class A was a little lower over each period, at 15.00%, 19.75%, 9.99% and 11.23%, which is what you would expect from its higher annual charge, and those Class A figures still leave out the sales charge.",
          "Against the benchmark, the fund trailed. The MSCI ACWI Index returned 16.75% over one year, 21.73% a year over three years, 11.57% a year over five years and 12.38% a year over ten years. The gap is not huge, but it is consistent across the periods shown, and it is the gap after the fund's fees. An index itself carries no fees and you cannot invest in it directly, so the comparison is not perfectly like for like. Still, a reader deciding between this fund and a low cost global index fund should see that record plainly.",
          "The fund is not new. Class A began on 16 July 1987 and Class S on 29 December 1997, so there is a long history to inspect in the prospectus and shareholder reports. Long history cuts both ways. It gives you more evidence, and it also means the record spans several managers and market cycles. Thrivent repeats the standard warning on the fact sheet, and it is worth repeating here: past performance does not guarantee future results, and the value of shares will fluctuate so they may be worth more or less than the original cost when redeemed.",
        ],
      },
      {
        heading: "Minimums and how people buy it",
        paragraphs: [
          "Thrivent's how to buy page sets out the general minimums for its mutual funds. New accounts can start with as little as $50 a month through the automatic investment plan. Otherwise, the minimum initial investment is $2,000 for non-retirement accounts and $1,000 for IRA or tax-deferred accounts, with a $50 minimum for later investments in all account types. Minimums for other options vary, so confirm the figure for the account and share class you are opening rather than relying on a general page.",
          "Before buying, read the current prospectus and summary prospectus, which Thrivent makes available on its funds site and by phone. Check four things in writing: the share class and ticker you will receive, the expense ratio for that class, any sales charge and whether a discount applies at your investment amount, and the fund's principal risks. If an adviser recommends Class A, ask how they are paid on the sale. That question is normal, and a clear answer is part of a sound recommendation.",
          "Also check overlap with what you already own. A global fund that is two thirds American shares, with technology as its largest sector, will overlap heavily with a US large company index fund. Overlap is not automatically bad, but paying active fees for holdings you already own cheaply deserves a reason. Write down what job this fund does in your portfolio that your current holdings do not. If you cannot, that is useful information too.",
        ],
      },
      {
        heading: "Risks and who it may suit",
        paragraphs: [
          "Thrivent describes the fund as suitable for investors who seek long term growth, have a long investment time horizon and a moderately aggressive risk tolerance, and can withstand a moderately high level of risk and volatility in pursuit of moderately high long term returns. That wording matters. This is an all share fund, so in a bad year for global markets it will fall with them. Money needed soon, for a house deposit or a tax bill, does not belong in a fund of this kind.",
          "The fact sheet names the main risks. Investing primarily in domestic and international shares involves market risk. Foreign securities can add currency fluctuations, higher political and economic risks, and a lack of reliable information. Exposure to companies of different sizes and investment styles may result in performance volatility. Currency deserves a plain explanation: if the dollar strengthens, foreign holdings are worth fewer dollars even if the local share price is unchanged, and the reverse also holds.",
          "This article is general information only, not financial advice and not a recommendation to buy or sell this fund. Fund facts change with each fact sheet and prospectus, so check the current documents on Thrivent's site before acting, and take advice from a licensed adviser if you want a view on your own situation. The honest summary is simple: a long established, broadly spread global fund with clear costs, a benchmark it has recently trailed, and a share class choice that can change what you pay by a wide margin.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the ticker for Thrivent Global Stock Fund?",
        a: "There are two. Class S trades under IILGX and Class A under AALGX. Both own the same portfolio. On the fact sheet dated 30 September 2026, Class S charged 0.64% a year and Class A charged 0.95%, with a maximum sales charge of 4.50% on Class A purchases.",
      },
      {
        q: "Is Thrivent Global Stock Fund an index fund?",
        a: "No. It is actively managed using fundamental and quantitative research and a multi-manager approach. It is measured against the MSCI ACWI Index, and to 30 September 2026 it trailed that index over one, three, five and ten years on the figures Thrivent published.",
      },
      {
        q: "How much of the fund is invested outside the United States?",
        a: "About one third, on the last fact sheet. The United States was 67.40% of the fund, followed by Japan at 6.80% and the United Kingdom at 4.30%. Developed markets were 92.16% and emerging markets 7.85%, based on country of domicile.",
      },
      {
        q: "What is the minimum investment in Thrivent mutual funds?",
        a: "Thrivent says new accounts can start at $50 a month through its automatic investment plan. Otherwise the minimum initial investment is $2,000 for non-retirement accounts and $1,000 for IRA or tax-deferred accounts, with $50 minimums for later investments. Confirm the figure for your account and share class before applying.",
      },
      {
        q: "Does the fund pay dividends?",
        a: "It is a growth fund, so income is not its aim. Thrivent's published performance assumes dividends and capital gains are reinvested. Check the current prospectus for distribution details, and remember that distributions in a taxable account can be taxable even when reinvested.",
      },
    ],
    sources: [
      { label: "Thrivent: Thrivent Global Stock Fund, Class S and A", url: "https://fp.thriventfunds.com/mutual-funds/equity/global-stock-fund.class-s.html" },
      { label: "Thrivent: Thrivent Global Stock Fund fact sheet, 30 September 2026", url: "https://fp.thriventfunds.com/content/dam/thrivent/mcs/site-media/mutual-funds/fact-sheets/thrivent-global-stock-fund.pdf" },
      { label: "Thrivent: How to buy funds", url: "https://www.thriventfunds.com/how-to-buy-funds.html" },
    ],
    status: "published",
  },
  {
    slug: "hartford-schroders-international-stock-fund",
    title: "Hartford Schroders International Stock Fund: Tickers, Fees, Holdings and Risks",
    excerpt:
      "Hartford Schroders International Stock Fund holds 45 foreign shares. Here are its tickers, fees, holdings, performance and risks.",
    category: "investing",
    primaryKeyword: "hartford schroders international stock fund",
    secondaryKeywords: ["SCVEX", "HSWFX", "HSWYX", "Hartford Schroders International Stock Fund expense ratio", "Hartford Schroders International Stock Fund holdings"],
    publishedAt: "2027-01-01",
    updatedAt: "2027-01-01",
    readingMinutes: 7,
    image: "/images/hartford-schroders-international-stock-fund.svg",
    imageAlt:
      "A summary card for Hartford Schroders International Stock Fund showing its share class tickers, 45 holdings and expense ratios",
    intro:
      "Hartford Schroders International Stock Fund is an actively managed mutual fund that seeks long term capital appreciation from securities markets outside the United States. It is sub-advised by Schroders and, on Hartford Funds data dated 30 November 2026, held just 45 shares with $8.4 billion in net assets. The same portfolio is sold in several share classes at very different costs, so the ticker you are offered matters as much as the fund itself.",
    takeaways: [
      "It is a foreign fund, not a global one. Hartford states the objective as long term capital appreciation through investment in securities markets outside the United States, and North America was only 5% of the fund on 30 November 2026.",
      "It is concentrated. The fund held 45 positions, the top ten made up 33.84% of the portfolio, and its largest holding, Taiwan Semiconductor Manufacturing, was 7.12%.",
      "Share class costs differ widely. On 30 November 2026 total operating expenses were 0.69% for Class F (HSWFX), 0.80% for Class Y (HSWYX) and 1.05% for Class A (SCVEX), and Class A also carries a maximum sales charge of 5.5%.",
      "Recent returns trailed its benchmark. To 30 November 2026 Class F returned 6.17% over one year and 13.99% a year over three years, against 10.70% and 16.40% for the benchmark Hartford shows.",
    ],
    sections: [
      {
        heading: "What the fund is trying to do",
        paragraphs: [
          "Hartford states the objective in one sentence: the fund seeks long term capital appreciation through investment in securities markets outside the United States. That word outside is the key difference from a global fund. A global fund holds American shares as well as foreign ones, often with the United States as the largest weight. This fund is built to give you the foreign part on its own, so it is normally paired with US holdings you already own rather than used as a complete portfolio. Our earlier guide to Thrivent Global Stock Fund shows the other pattern, a single fund that was about two thirds American shares.",
          "The fund is sub-advised by Schroders, which Hartford describes as a global asset manager with more than 220 years of experience. Hartford says the approach looks for companies whose forward earnings growth potential has yet to be identified by the market, and combines core long term holdings with shorter term holdings based on the portfolio managers' best ideas. In plain terms, this is stock picking, not index tracking. The managers choose a short list of companies they expect to grow faster than other investors expect, and they accept that the result will differ from the broad foreign market, sometimes by a lot.",
        ],
      },
      {
        heading: "Share classes and what each one costs",
        paragraphs: [
          "The fund has many share classes, and readers often meet three of them. Class A trades under the ticker SCVEX, Class Y under HSWYX and Class F under HSWFX. They own the same portfolio. What changes is the annual charge, any sales charge, and who is allowed to buy each class. On Hartford's fund pages dated 30 November 2026, total operating expenses were 1.05% a year for Class A, 0.80% for Class Y and 0.69% for Class F. In money terms, that is about $105, $80 and $69 a year on every $10,000 invested, taken from the fund rather than billed to you.",
          "Class A also has a maximum sales charge of 5.5% when you buy. Hartford shows what that does to returns: to 30 November 2026, Class A returned 5.76% over one year before the charge and minus 0.03% with the maximum charge applied. Over ten years the figures were 10.13% a year and 9.51% a year. A sales charge may be lower at larger investment amounts or through certain accounts, so ask what you would actually pay and get the answer in writing. If the full charge applies, you start more than five percent behind and need years of returns just to catch up with a no-load class of the same fund.",
        ],
      },
      {
        heading: "What it owned at the last update",
        paragraphs: [
          "Holdings change, so treat this section as a dated snapshot from Hartford's data as of 30 November 2026. The fund held 45 positions and had $8.4 billion in net assets. Forty five holdings is a concentrated portfolio for a foreign fund. An index fund covering the same markets would hold well over a thousand companies. Concentration is a deliberate choice here, and Hartford reports an active share of 80%, which means the portfolio differs a great deal from its benchmark. When the managers are right, that difference helps. When they are wrong, there is less to cushion the mistake.",
          "The top ten holdings made up 33.84% of the fund. Taiwan Semiconductor Manufacturing was by far the largest at 7.12%, followed by Roche Holding at 3.55%, ASML Holding at 3.40%, SAP at 3.11%, Samsung Electronics at 2.97%, Recruit Holdings at 2.97%, London Stock Exchange Group at 2.96%, Reckitt Benckiser at 2.65%, Shell at 2.56% and Mitsubishi UFJ Financial Group at 2.55%. A single company at more than seven percent means its share price moves matter to your return in a way they would not in a broad index fund. All holdings were in companies with a market value above $10 billion, so this is firmly a large company fund.",
        ],
        subsections: [
          {
            heading: "Turnover and trading",
            paragraphs: [
              "Hartford reported turnover of 35%. Turnover is a rough measure of how much of the portfolio was replaced over a year, so about a third of the holdings turned over. That is active management, but not frantic trading. Trading creates costs inside the fund, and in a taxable account, selling holdings can create taxable gains passed on to shareholders. The fund's distribution history shows why this matters in practice. Class A paid an ordinary income distribution of $0.5313 a share on 29 December 2025. Past distributions do not predict future ones, but they are a reminder that a growth fund held outside a retirement account can still create a tax bill.",
            ],
          },
        ],
      },
      {
        heading: "Performance, with the dates attached",
        paragraphs: [
          "Hartford's pages show average annual total returns to 30 November 2026. Class F returned 6.17% over one year, 13.99% a year over three years, 6.98% a year over five years and 10.53% a year over ten years. Class Y was a little lower over each period, at 6.04%, 13.85%, 6.86% and 10.44%, and Class A lower again at 5.76%, 13.57%, 6.60% and 10.13%, before any sales charge. The gaps between classes are mostly the fee gaps described above, which is exactly what you would expect when the underlying shares are identical.",
          "Against its benchmark, the fund trailed over the shorter periods and led over ten years. The benchmark returned 10.70% over one year, 16.40% a year over three years, 8.71% a year over five years and 9.00% a year over ten years. So the fund lagged by a wide margin over one, three and five years, then came out ahead over the full decade. The Morningstar Foreign Large Blend category averaged 9.21% over one year and 15.12% a year over three years, so the fund also lagged similar funds recently. An index carries no fees and you cannot invest in it directly, so the comparison is not perfectly like for like. Even so, a reader choosing between this fund and a low cost foreign index fund should see that record plainly.",
        ],
      },
      {
        heading: "How people buy it and what to check first",
        paragraphs: [
          "This is a fund most people meet through an adviser, a workplace retirement plan or a brokerage platform rather than by applying to Hartford directly. That route decides which share class you are offered, and the classes range from 0.69% a year to 1.80% a year for the same shares. Minimum investments and eligibility also vary by class and account type, and Hartford's public fund pages do not state a single minimum that covers every route. We have not verified a universal minimum, so do not rely on a figure quoted for a different class or platform. Ask for the minimum, the ticker and the charges for your exact account, in writing, before you commit.",
          "Read the current prospectus and summary prospectus, which Hartford links from each fund page under its regulatory documents. Check five things: the share class and ticker you will receive, total operating expenses for that class, any sales charge or deferred charge and whether a discount applies at your amount, the principal risks, and how distributions are taxed in your account type. If an adviser recommends Class A or Class C, ask why that class rather than a cheaper one, and how they are paid. That is a normal question, and a clear answer is part of a sound recommendation.",
        ],
      },
      {
        heading: "Risks and who it may suit",
        paragraphs: [
          "Hartford's risk wording is direct. Investing involves risk, including possible loss of principal, and security prices move with market and economic conditions and the prospects of individual companies. Foreign investments may be more volatile and less liquid than US investments and carry currency risk and adverse political, economic and regulatory developments. Those risks may be greater in emerging markets, which were 19% of this fund, or where the fund focuses on a particular region or country. Currency deserves a plain explanation: if the dollar strengthens, foreign holdings are worth fewer dollars even if local share prices are unchanged, and the reverse also holds.",
          "This article is general information only, not financial advice and not a recommendation to buy or sell this fund. Fund facts change with each update and prospectus, so check the current documents on Hartford's site before acting, and take advice from a licensed adviser if you want a view on your own situation. The honest summary is simple: a long established, concentrated foreign share fund run by Schroders, with a strong ten year record against its benchmark, weaker recent years, and a share class choice that can change what you pay by more than one percent a year.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the ticker for Hartford Schroders International Stock Fund?",
        a: "It depends on the share class. Class A is SCVEX, Class C is HSWCX, Class Y is HSWYX and Class F is HSWFX, with further retirement plan classes besides. All classes own the same portfolio. On 30 November 2026 expenses ranged from 0.69% a year for Class F to 1.80% for Class C.",
      },
      {
        q: "Does the fund invest in US shares?",
        a: "Its objective is long term capital appreciation through investment in securities markets outside the United States, so it is a foreign fund rather than a global fund. North America was 5% of the portfolio on 30 November 2026, with continental Europe at 31%, the United Kingdom at 22% and Japan at 20%.",
      },
      {
        q: "How many holdings does the fund have?",
        a: "Hartford reported 45 holdings as of 30 November 2026, with the top ten making up 33.84% of the fund and Taiwan Semiconductor Manufacturing the largest at 7.12%. That is concentrated compared with a foreign index fund, and Hartford warns that a limited number of securities brings a greater risk of loss if any holding declines.",
      },
      {
        q: "What is the expense ratio of Hartford Schroders International Stock Fund?",
        a: "There is no single figure, because it varies by share class. On 30 November 2026 total operating expenses were 0.69% a year for Class F (HSWFX), 0.80% for Class Y (HSWYX), 1.05% for Class A (SCVEX) and 1.80% for Class C (HSWCX). Class A also has a maximum sales charge of 5.5%.",
      },
      {
        q: "Has the fund beaten its benchmark?",
        a: "Over ten years yes, over recent periods no, on Hartford's figures to 30 November 2026. Class F returned 10.53% a year over ten years against 9.00% for the benchmark, but 6.17% over one year against 10.70%, and 13.99% a year over three years against 16.40%. Past performance does not guarantee future results.",
      },
    ],
    sources: [
      { label: "Hartford Funds: Hartford Schroders International Stock Fund, Class A (SCVEX)", url: "https://www.hartfordfunds.com/funds/sints.classA.html" },
      { label: "Hartford Funds: Hartford Schroders International Stock Fund, Class Y (HSWYX)", url: "https://www.hartfordfunds.com/funds/sints.classY.html" },
      { label: "Hartford Funds: Hartford Schroders International Stock Fund, Class F (HSWFX)", url: "https://www.hartfordfunds.com/funds/sints.classF.html" },
      { label: "Hartford Funds: Funds list and share class information", url: "https://www.hartfordfunds.com/funds.html" },
    ],
    status: "published",
  },
  {
    slug: "stock-and-flow",
    title: "Stock and Flow in Economics: The Difference, With Examples",
    excerpt:
      "Stock and flow sound similar but measure different things. A stock is a level at one moment, and a flow is movement over a period.",
    category: "finance",
    primaryKeyword: "stock and flow",
    secondaryKeywords: ["stock vs flow", "stock variable", "flow variable", "stock and flow examples", "stock and flow economics"],
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    readingMinutes: 7,
    image: "/images/stock-and-flow.svg",
    imageAlt:
      "A tank showing a stock as the level of water at one moment, with inflow and outflow arrows showing flows over time",
    intro:
      "In economics, a stock is a quantity measured at one point in time, such as your bank balance today or the total government debt on a given date. A flow is a quantity measured over a period, such as income earned during a year or a budget deficit for one fiscal year. The two are linked, because flows over time are what make stocks rise or fall.",
    takeaways: [
      "A stock is a level at a moment in time. Wealth, debt, inventory and population are stocks, and each needs a date rather than a period.",
      "A flow needs a period. Income, spending, saving, GDP and a budget deficit only make sense per week, per quarter or per year.",
      "Flows change stocks. Saving adds to wealth, deficits add to government debt, and investment adds to the capital stock, while spending, surpluses and depreciation reduce them.",
      "Stocks can also change without a matching flow. When share or house prices move, measured wealth changes through revaluation, as the Federal Reserve reports each quarter.",
    ],
    sections: [
      {
        heading: "The basic difference, in one picture",
        paragraphs: [
          "The clearest picture is a tank of water. The amount of water in the tank right now is a stock. Water running in from the tap is an inflow, and water leaving through the drain is an outflow. Both flows are measured over time, for example in gallons per minute. If more water comes in than goes out, the level rises. If more leaves than arrives, the level falls. Nothing about the level alone tells you how fast it is changing, and nothing about the tap alone tells you how full the tank is. You need both numbers, and they answer different questions.",
          "Economics uses the same split for money and goods. A stock variable describes a position at a date, so it is stated in plain units such as dollars, people or units in a warehouse. A flow variable describes activity during a period, so its unit always carries time with it, such as dollars per year. That unit test is the fastest way to sort any new term you meet. Ask whether the number needs the words per month or per year to mean anything. If it does, it is a flow. If it only needs a date, it is a stock.",
        ],
      },
      {
        heading: "Common pairs, stock first and flow second",
        paragraphs: [
          "Wealth and income are the pair most people meet first. Wealth is what you own minus what you owe at a moment, so it is a stock. Income is what you earn over a month or a year, so it is a flow. Saving is also a flow, because it is the part of income in a period that you do not spend. This is why a high income does not always mean high wealth, and why a retired person can have large wealth with modest income. One number is the tank, the other is the tap, and confusing them leads to poor conclusions about who is secure and who is not.",
          "Government debt and the budget deficit work the same way. Debt is the total amount owed on a date, a stock built up over many years. The deficit is the gap between spending and revenue in one fiscal year, a flow that adds to that stock. A smaller deficit still adds to debt, just more slowly, while a surplus reduces it. Headlines that say the deficit fell can therefore sit next to headlines that say debt rose, with no contradiction at all. The flow got smaller, but it was still flowing in.",
        ],
        subsections: [
          {
            heading: "More pairs worth knowing",
            paragraphs: [
              "Capital and investment are another standard pair. The capital stock is the machinery, buildings and equipment a firm or a country has at a date. Investment is spending on new capital during a period, and depreciation is the wearing out that reduces the stock over the same period. Inventory follows the same pattern in a warehouse: units on the shelf today are a stock, while units received or sold this week are flows. Our stock management guides, including the barcode stock management software article, deal with exactly that shelf level and the movements that change it. Population is a stock counted at a census date, while births, deaths and migration during a year are flows. Unemployment is a stock of people without work at a point in time, fed by people losing jobs and drained by people finding them.",
            ],
          },
        ],
      },
      {
        heading: "GDP is a flow, and that explains its odd reporting",
        paragraphs: [
          "Gross domestic product is a flow, because it measures the value of final goods and services produced during a period. The Bureau of Economic Analysis estimates GDP for each year and each quarter, and quarterly figures are usually reported at annual rates. That phrase simply means the quarter has been scaled up as if the same pace continued for a full year, which makes quarters easier to compare with annual figures. It does not mean the country produced that full amount in three months. Readers who miss the annual rate point often think the economy is far larger in a single quarter than it really is.",
          "Because GDP is a flow, ratios that mix it with a stock need care. Debt as a share of GDP compares a stock, total debt on a date, with a flow, one year of production. The result is useful, since it shows the debt against the income available to service it, but it is not a share of a pile of money sitting somewhere. The same logic sits behind wealth compared with income. In its Financial Accounts release, the Federal Reserve reported household and nonprofit net worth of $196.3 trillion in the third quarter of 2026, and a ratio of net worth to disposable personal income of 8.11. In plain terms, the stock of wealth was a little over eight times one year of disposable income.",
        ],
      },
      {
        heading: "How flows change stocks, and where the simple story breaks",
        paragraphs: [
          "The accounting link is simple to state. Closing stock equals opening stock plus inflows minus outflows during the period. A bank balance follows it exactly: opening balance, plus deposits, minus withdrawals and charges, equals closing balance. A warehouse count follows it too, which is why stock records go wrong when a delivery or a sale is missed. If the count on the shelf does not match the record, a flow was recorded wrongly, recorded twice, or not recorded at all. Good inventory practice is mostly the discipline of recording every flow so the stock can be trusted.",
          "Market valued stocks add one more term, revaluation. Your wealth can fall in a quarter when you saved money, if the shares or house you own lost value. The Federal Reserve makes this split in plain language: transactions happen when households buy or sell assets or take on and pay down liabilities, while revaluations come from changes in the market value of assets already owned. In the third quarter of 2026, household net worth fell by $1.3 trillion, and the Fed attributed the move mainly to declines in the value of corporate equities and debt securities. Saving was still a flow in, but prices moved the stock down by more.",
        ],
      },
      {
        heading: "Why the distinction matters for decisions",
        paragraphs: [
          "For a household or a small business, the practical lesson is to watch both numbers and never let one stand in for the other. A healthy bank balance, the stock, can hide a monthly deficit, the flow, for a while, until the balance runs down. A strong month of sales can hide a weak stock position, such as low inventory, old equipment or debts coming due. Lenders look at both sides for this reason. They ask what you own and owe today, and they ask what cash comes in and goes out each month, because either one alone can mislead.",
          "For public policy the same point applies at larger scale. Cutting a deficit changes a flow, and the debt stock responds slowly, over years. Raising employment depends on flows into and out of unemployment, not just the current count. Building housing depends on completions per year against the existing stock of homes. In each case, a policy that moves the flow a little can take a long time to move the stock a lot, and judging it after one quarter is usually too early. This article is general information only, not financial advice. If you want more plain explanations of money terms, the finance section of Kidawood collects them in one place.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the difference between stock and flow in economics?",
        a: "A stock is measured at a point in time, such as wealth today or debt on 31 December. A flow is measured over a period, such as income during a year or spending during a month. Flows are what change stocks over time, so the closing stock equals the opening stock plus inflows minus outflows, with price changes adding a revaluation term for market valued assets.",
      },
      {
        q: "Is GDP a stock or a flow?",
        a: "GDP is a flow. It measures the value of final goods and services produced during a quarter or a year, not a pile of wealth existing at a date. The Bureau of Economic Analysis reports quarterly GDP at annual rates, meaning the quarter is scaled to a yearly pace for comparison.",
      },
      {
        q: "Is wealth a stock or a flow, and what about income?",
        a: "Wealth is a stock, the value of assets minus liabilities at a moment. Income is a flow, earned over a week, month or year. Saving is the flow that adds to wealth, while spending beyond income reduces it. Wealth can also move through price changes, which the Federal Reserve calls revaluations.",
      },
      {
        q: "Is government debt a stock or a flow?",
        a: "Debt is a stock, the total owed on a given date. The budget deficit is a flow, the shortfall in one fiscal year, and it adds to the debt. A falling deficit can therefore go with rising debt, because a smaller flow in still raises the level.",
      },
      {
        q: "How can I tell whether a variable is a stock or a flow?",
        a: "Check the unit. If the number needs a period, such as dollars per year or units per week, it is a flow. If it only needs a date, such as dollars held today or units on a shelf this morning, it is a stock. Inventory, population and unemployment are stocks, while sales, births and job losses are flows.",
      },
    ],
    sources: [
      { label: "Encyclopedia.com: Stocks and Flows", url: "https://www.Encyclopedia.Com/social-sciences/applied-and-social-sciences-magazines/stocks-and-flows" },
      { label: "Bureau of Economic Analysis: What to know about GDP", url: "https://www.bea.gov/resources/learning-center/what-to-know-gdp" },
      { label: "Federal Reserve: Financial Accounts of the United States, recent developments", url: "https://www.federalreserve.gov/releases/z1/current/recent_developments.htm" },
      { label: "Congressional Budget Office: Measures of the U.S. Government's Fiscal Position Under Current Law", url: "https://www.cbo.gov/sites/default/files/cbofiles/ftpdocs/57xx/doc5771/08-31-measuringfinancialposition.pdf" },
    ],
    status: "published",
  }
];

export function publishedArticles(): Article[] {
  return ARTICLES.filter((a) => a.status === "published").sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt)
  );
}

export function articlesByCategory(category: CategorySlug): Article[] {
  return publishedArticles().filter((a) => a.category === category);
}

export function getLocalArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug && a.status === "published");
}

export function relatedArticles(article: Article, count = 3): Article[] {
  const same = publishedArticles().filter(
    (a) => a.slug !== article.slug && a.category === article.category
  );
  const rest = publishedArticles().filter(
    (a) => a.slug !== article.slug && a.category !== article.category
  );
  return [...same, ...rest].slice(0, count);
}

export function formatDate(iso: string): string {
  const d = new Date(iso + "T00:00:00Z");
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
