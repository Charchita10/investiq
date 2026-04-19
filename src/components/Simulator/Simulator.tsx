import { useState, useMemo } from "react";
import styles from "./Simulator.module.css";

const formatINR = (val: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(val);

const formatLabel = (val: number) => {
  if (val >= 10000000) return `₹${(val / 10000000).toFixed(1)}Cr`;
  if (val >= 100000) return `₹${(val / 100000).toFixed(1)}L`;
  if (val >= 1000) return `₹${(val / 1000).toFixed(0)}K`;
  return `₹${val}`;
};

function calcSIP(monthly: number, years: number, rate: number) {
  const r = rate / 100 / 12;
  const n = years * 12;
  if (r === 0) return monthly * n;
  return monthly * ((Math.pow(1 + r, n) - 1) / r) * (1 + r);
}

const PRESETS = [
  { label: "Conservative", rate: 8, desc: "Debt / FD-like" },
  { label: "Moderate", rate: 12, desc: "Large cap funds" },
  { label: "Aggressive", rate: 15, desc: "Mid & small cap" },
];

const YEAR_MARKS = [1, 3, 5, 10, 15, 20, 25, 30];

export function Simulator() {
  const [monthly, setMonthly] = useState(5000);
  const [years, setYears] = useState(10);
  const [rate, setRate] = useState(12);

  const totalInvested = monthly * years * 12;
  const maturity = useMemo(() => calcSIP(monthly, years, rate), [monthly, years, rate]);
  const returns = maturity - totalInvested;
  const gainPct = ((returns / totalInvested) * 100).toFixed(0);

  const chartData = YEAR_MARKS.filter(y => y <= years || y === years).map(y => ({
    year: y,
    invested: monthly * y * 12,
    maturity: calcSIP(monthly, y, rate),
  }));
  // always include final year
  if (!chartData.find(d => d.year === years)) {
    chartData.push({ year: years, invested: totalInvested, maturity });
  }

  const maxVal = Math.max(...chartData.map(d => d.maturity));

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>SIP Simulator</h1>
        <p className={styles.subtitle}>See how your money grows with disciplined monthly investing</p>
      </div>

      <div className={styles.body}>
        <div className={styles.controls}>

          {/* Monthly SIP */}
          <div className={styles.inputGroup}>
            <div className={styles.inputLabelRow}>
              <span className={styles.inputLabel}>Monthly SIP</span>
              <span className={styles.inputValue}>{formatINR(monthly)}</span>
            </div>
            <input type="range" min={500} max={100000} step={500}
              value={monthly} onChange={e => setMonthly(+e.target.value)}
              className={styles.slider} />
            <div className={styles.rangeHints}><span>₹500</span><span>₹1L</span></div>
          </div>

          {/* Duration */}
          <div className={styles.inputGroup}>
            <div className={styles.inputLabelRow}>
              <span className={styles.inputLabel}>Duration</span>
              <span className={styles.inputValue}>{years} years</span>
            </div>
            <input type="range" min={1} max={30} step={1}
              value={years} onChange={e => setYears(+e.target.value)}
              className={styles.slider} />
            <div className={styles.rangeHints}><span>1 yr</span><span>30 yrs</span></div>
          </div>

          {/* Return rate presets */}
          <div className={styles.inputGroup}>
            <div className={styles.inputLabelRow}>
              <span className={styles.inputLabel}>Expected return</span>
              <span className={styles.inputValue}>{rate}% p.a.</span>
            </div>
            <input type="range" min={4} max={20} step={0.5}
              value={rate} onChange={e => setRate(+e.target.value)}
              className={styles.slider} />
            <div className={styles.presets}>
              {PRESETS.map(p => (
                <button key={p.label}
                  className={`${styles.preset} ${rate === p.rate ? styles.presetActive : ""}`}
                  onClick={() => setRate(p.rate)}>
                  <span>{p.label}</span>
                  <span className={styles.presetDesc}>{p.desc} · {p.rate}%</span>
                </button>
              ))}
            </div>
          </div>

          {/* Result cards */}
          <div className={styles.resultCards}>
            <div className={styles.card}>
              <div className={styles.cardLabel}>Total invested</div>
              <div className={styles.cardValue}>{formatLabel(totalInvested)}</div>
            </div>
            <div className={styles.card}>
              <div className={styles.cardLabel}>Est. returns</div>
              <div className={`${styles.cardValue} ${styles.green}`}>{formatLabel(returns)}</div>
            </div>
            <div className={styles.card}>
              <div className={styles.cardLabel}>Maturity value</div>
              <div className={`${styles.cardValue} ${styles.green}`}>{formatLabel(maturity)}</div>
            </div>
          </div>

          <div className={styles.gainBadge}>
            Your money grows <strong>{gainPct}%</strong> over {years} years 🌱
          </div>
        </div>

        {/* Chart */}
        <div className={styles.chartSection}>
          <p className={styles.chartTitle}>Growth over time</p>
          <div className={styles.chart}>
            {chartData.map((d, i) => {
              const investedH = Math.round((d.invested / maxVal) * 100);
              const maturityH = Math.round((d.maturity / maxVal) * 100);
              return (
                <div key={i} className={styles.barGroup}>
                  <div className={styles.bars}>
                    <div className={styles.barMaturity} style={{ height: `${maturityH}%` }} title={formatINR(d.maturity)} />
                    <div className={styles.barInvested} style={{ height: `${investedH}%` }} title={formatINR(d.invested)} />
                  </div>
                  <div className={styles.barLabel}>Y{d.year}</div>
                </div>
              );
            })}
          </div>
          <div className={styles.legend}>
            <span><span className={styles.dotInvested} />Invested</span>
            <span><span className={styles.dotMaturity} />Maturity value</span>
          </div>

          <div className={styles.note}>
            <strong>Note:</strong> Returns are estimated and not guaranteed. Past performance of mutual funds does not guarantee future results. Start early — compounding rewards patience!
          </div>
        </div>
      </div>
    </div>
  );
}
