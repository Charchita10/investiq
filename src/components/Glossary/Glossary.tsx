import { useState, useMemo } from "react";
import styles from "./Glossary.module.css";

const TERMS = [
  { term: "SIP", full: "Systematic Investment Plan", cat: "Mutual Funds", def: "Investing a fixed amount every month automatically — like an EMI but building wealth instead of paying debt. Rs 2,000/month for 20 years at 12% return = Rs 19.8 lakhs!" },
  { term: "NAV", full: "Net Asset Value", cat: "Mutual Funds", def: "The price of one unit of a mutual fund today. If NAV is Rs 50 and you invest Rs 5,000, you get 100 units. When NAV becomes Rs 100, your investment becomes Rs 10,000." },
  { term: "Mutual Fund", full: "", cat: "Mutual Funds", def: "A pool where thousands of investors put their money together. A professional fund manager invests it in stocks, bonds, etc. You get units proportional to your investment." },
  { term: "Index Fund", full: "", cat: "Mutual Funds", def: "A fund that automatically copies a stock market index like Nifty 50. No fund manager, very low fees (0.1-0.2%), and historically beats most actively managed funds over 10+ years." },
  { term: "ELSS", full: "Equity Linked Savings Scheme", cat: "Tax", def: "A mutual fund that saves tax under Section 80C (up to Rs 1.5 lakh deduction) while also growing your wealth in equity markets. 3-year lock-in period." },
  { term: "Expense Ratio", full: "", cat: "Mutual Funds", def: "The annual fee a mutual fund charges to manage your money. Lower is always better. Index funds charge 0.1-0.2%; actively managed funds charge 1-2.5%. Over 20 years, a 1% difference is massive." },
  { term: "Nifty 50", full: "", cat: "Markets", def: "An index of the 50 largest companies listed on NSE. Think of it as a report card for India's top 50 companies. When Nifty goes up, the economy is generally doing well." },
  { term: "Sensex", full: "Sensitive Index", cat: "Markets", def: "An index of 30 major companies on BSE (Bombay Stock Exchange). India's oldest and most famous market index, often used to gauge the overall market mood." },
  { term: "Equity", full: "", cat: "Markets", def: "Ownership in a company. When you buy a stock or equity mutual fund, you own a tiny piece of that company. High risk but highest long-term returns — historically 12-15% per year in India." },
  { term: "Debt Fund", full: "", cat: "Mutual Funds", def: "A mutual fund that invests in bonds, government securities, and fixed-income instruments. Lower risk than equity, more tax-efficient than FD for people in higher tax brackets." },
  { term: "Compounding", full: "", cat: "Basics", def: "Earning returns on your returns. If you invest Rs 1 lakh at 12% for 30 years, it becomes Rs 29.9 lakhs. Start early — the difference between starting at 25 vs 35 is enormous." },
  { term: "FD", full: "Fixed Deposit", cat: "Basics", def: "A safe investment where you deposit money with a bank for a fixed period at a guaranteed interest rate (6-7.5% currently). No risk of losing principal but returns barely beat inflation." },
  { term: "PPF", full: "Public Provident Fund", cat: "Tax", def: "A government-backed savings scheme with guaranteed returns (~7.1%) and complete tax exemption — contributions, interest, and maturity are all tax-free. 15-year lock-in." },
  { term: "NPS", full: "National Pension System", cat: "Tax", def: "A government pension scheme for retirement. Additional Rs 50,000 tax deduction under 80CCD(1B) beyond the 80C limit. Funds locked till retirement (60 years)." },
  { term: "80C", full: "Section 80C", cat: "Tax", def: "A tax deduction section allowing up to Rs 1.5 lakh deduction per year. Instruments: ELSS, PPF, EPF, NSC, 5-year FD, life insurance premiums, home loan principal." },
  { term: "Diversification", full: "", cat: "Basics", def: "Don't put all your eggs in one basket. Spread investments across different assets (equity, debt, gold) and sectors so one bad investment doesn't ruin your entire portfolio." },
  { term: "Lumpsum", full: "", cat: "Basics", def: "Investing a large amount at once vs SIP. Lumpsum is good when markets have corrected. SIP is better for salaried people — it averages out market highs and lows over time." },
  { term: "AMC", full: "Asset Management Company", cat: "Mutual Funds", def: "The company that runs a mutual fund. Examples: SBI Mutual Fund, HDFC AMC, Mirae Asset. SEBI regulates all AMCs to protect investors." },
  { term: "SEBI", full: "Securities and Exchange Board of India", cat: "Markets", def: "India's market regulator — the 'police' for stock markets and mutual funds. They make rules to protect investors and ensure fair markets." },
  { term: "Dividend", full: "", cat: "Markets", def: "A portion of a company's profits paid to shareholders. If you hold Infosys stock and they declare Rs 20 dividend per share, you get Rs 20 for every share you own." },
  { term: "Portfolio", full: "", cat: "Basics", def: "The total collection of all your investments — stocks, mutual funds, FDs, gold, etc. A healthy portfolio is diversified across assets and aligned to your risk profile." },
  { term: "Gold ETF", full: "Gold Exchange Traded Fund", cat: "Mutual Funds", def: "Invest in gold digitally without buying physical gold. Each unit = 1 gram of gold. No making charges, easy to buy/sell on stock exchange." },
  { term: "Demat Account", full: "Dematerialised Account", cat: "Markets", def: "An account that holds your shares and mutual fund units in digital form — like a bank account but for investments. You need demat + trading account to buy stocks in India." },
  { term: "SWP", full: "Systematic Withdrawal Plan", cat: "Mutual Funds", def: "The opposite of SIP — withdraw a fixed amount from a mutual fund every month. Great for retirement income — your corpus stays invested while you withdraw monthly." },
  { term: "Risk", full: "", cat: "Basics", def: "The chance that your investment will lose value. Higher potential return always comes with higher risk. Equity is high risk/high return; debt is low risk/low return." },
];

const CATS = ["All", "Basics", "Mutual Funds", "Markets", "Tax"];

export function Glossary() {
  const [search, setSearch] = useState("");
  const [cat, setCat] = useState("All");
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return TERMS.filter(t => {
      const matchCat = cat === "All" || t.cat === cat;
      const q = search.toLowerCase();
      const matchSearch = !q || t.term.toLowerCase().includes(q) || t.def.toLowerCase().includes(q) || t.full.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [search, cat]);

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Investing Glossary</h1>
        <p className={styles.subtitle}>Every term explained in plain, simple language — no MBA required</p>
      </div>
      <div className={styles.controls}>
        <input className={styles.search} type="text" placeholder="Search terms..."
          value={search} onChange={e => setSearch(e.target.value)} />
        <div className={styles.tabs}>
          {CATS.map(c => (
            <button key={c} className={`${styles.tab} ${cat === c ? styles.tabActive : ""}`} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
      </div>
      <div className={styles.list}>
        {filtered.length === 0 && <div className={styles.empty}>No terms found for "{search}"</div>}
        {filtered.map(t => (
          <div key={t.term} className={`${styles.item} ${expanded === t.term ? styles.itemOpen : ""}`}
            onClick={() => setExpanded(expanded === t.term ? null : t.term)}>
            <div className={styles.itemHeader}>
              <div className={styles.itemLeft}>
                <span className={styles.term}>{t.term}</span>
                {t.full && <span className={styles.full}>{t.full}</span>}
              </div>
              <div className={styles.itemRight}>
                <span className={styles.catBadge}>{t.cat}</span>
                <span className={styles.chevron}>{expanded === t.term ? "▲" : "▼"}</span>
              </div>
            </div>
            {expanded === t.term && <p className={styles.def}>{t.def}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
