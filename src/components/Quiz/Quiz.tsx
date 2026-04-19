import { useState } from "react";
import styles from "./Quiz.module.css";

const QUESTIONS = [
  {
    q: "How old are you?",
    options: ["Under 25", "25–35", "35–45", "Above 45"],
    scores: [4, 3, 2, 1],
  },
  {
    q: "What is your primary investment goal?",
    options: ["Grow wealth aggressively", "Beat inflation steadily", "Save for a goal in 5 years", "Preserve capital safely"],
    scores: [4, 3, 2, 1],
  },
  {
    q: "If your investment drops 20% in a month, you would:",
    options: ["Invest more — great opportunity!", "Stay calm and hold", "Feel worried but not sell", "Sell immediately to cut losses"],
    scores: [4, 3, 2, 1],
  },
  {
    q: "How long can you stay invested without needing the money?",
    options: ["10+ years", "5–10 years", "3–5 years", "Less than 3 years"],
    scores: [4, 3, 2, 1],
  },
  {
    q: "What percentage of your monthly income do you invest?",
    options: ["More than 30%", "15–30%", "5–15%", "Less than 5%"],
    scores: [4, 3, 2, 1],
  },
  {
    q: "You prefer investments that:",
    options: [
      "Can give very high returns even if risky",
      "Give good returns with moderate risk",
      "Are stable with low risk",
      "Are guaranteed — I hate losing money",
    ],
    scores: [4, 3, 2, 1],
  },
  {
    q: "Do you have an emergency fund (6 months expenses) in place?",
    options: ["Yes, comfortably covered", "Yes, about 3–4 months", "Working on it", "No"],
    scores: [4, 3, 2, 1],
  },
];

const PROFILES = [
  {
    label: "Conservative Investor",
    emoji: "🛡️",
    color: "#3B6D11",
    bg: "#EAF3DE",
    border: "#C0DD97",
    desc: "You prioritize capital safety over high returns. You're comfortable with stable, lower-risk instruments.",
    allocation: "70% Debt (FD, PPF, Debt Funds) · 30% Equity (Large Cap Index Funds)",
    tips: [
      "Start with a Nifty 50 index fund SIP for equity exposure",
      "PPF is great for you — guaranteed returns + tax benefit",
      "Keep 70% in FD or debt mutual funds for stability",
      "Focus on emergency fund first before investing",
    ],
  },
  {
    label: "Moderate Investor",
    emoji: "⚖️",
    color: "#185FA5",
    bg: "#E6F1FB",
    border: "#85B7EB",
    desc: "You seek a balance between growth and safety. You can handle some market volatility for better long-term returns.",
    allocation: "60% Equity (Index + Large Cap) · 40% Debt (PPF, Debt Funds)",
    tips: [
      "A Nifty 50 SIP is your best friend — start with ₹2,000/month",
      "ELSS funds give equity growth + save tax under 80C",
      "Keep 3–6 months expenses in liquid fund or FD",
      "Review portfolio once a year — don't check daily",
    ],
  },
  {
    label: "Balanced Growth Investor",
    emoji: "🌱",
    color: "#0F6E56",
    bg: "#E1F5EE",
    border: "#5DCAA5",
    desc: "You're comfortable with moderate-to-high risk for better returns. You think long-term and stay calm during market dips.",
    allocation: "70% Equity (Index + Mid Cap) · 30% Debt (PPF, Debt Funds)",
    tips: [
      "Mix large cap and mid cap index funds for better growth",
      "Step up SIP by 10% every year as income grows",
      "Consider NPS for retirement + tax benefits",
      "Stay invested through market corrections — don't panic sell",
    ],
  },
  {
    label: "Aggressive Investor",
    emoji: "🚀",
    color: "#854F0B",
    bg: "#FAEEDA",
    border: "#FAC775",
    desc: "You're growth-oriented, have a long horizon, and can stomach high volatility. You understand that short-term drops are part of the journey.",
    allocation: "90% Equity (Index + Mid + Small Cap) · 10% Debt",
    tips: [
      "Diversify across large, mid, and small cap index funds",
      "Small cap funds can give high returns over 10+ years",
      "Avoid checking portfolio daily — monthly or quarterly is enough",
      "Keep a separate emergency fund untouched from investments",
    ],
  },
];

function getProfile(answers: number[]) {
  const total = answers.reduce((a, b) => a + b, 0);
  if (total <= 10) return PROFILES[0];
  if (total <= 17) return PROFILES[1];
  if (total <= 23) return PROFILES[2];
  return PROFILES[3];
}

export function Quiz() {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [done, setDone] = useState(false);

  const progress = Math.round((current / QUESTIONS.length) * 100);

  const handleSelect = (idx: number) => setSelected(idx);

  const handleNext = () => {
    if (selected === null) return;
    const newAnswers = [...answers, QUESTIONS[current].scores[selected]];
    setAnswers(newAnswers);
    if (current + 1 >= QUESTIONS.length) {
      setDone(true);
    } else {
      setCurrent(current + 1);
      setSelected(null);
    }
  };

  const handleRestart = () => {
    setCurrent(0);
    setAnswers([]);
    setSelected(null);
    setDone(false);
  };

  if (done) {
    const profile = getProfile(answers);
    return (
      <div className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>Your Investor Profile</h1>
          <p className={styles.subtitle}>Based on your answers, here's what suits you best</p>
        </div>
        <div className={styles.resultBody}>
          <div className={styles.profileCard} style={{ background: profile.bg, borderColor: profile.border }}>
            <div className={styles.profileEmoji}>{profile.emoji}</div>
            <div className={styles.profileLabel} style={{ color: profile.color }}>{profile.label}</div>
            <p className={styles.profileDesc}>{profile.desc}</p>
            <div className={styles.allocation} style={{ borderColor: profile.border }}>
              <span className={styles.allocLabel}>Suggested allocation</span>
              <span className={styles.allocValue} style={{ color: profile.color }}>{profile.allocation}</span>
            </div>
          </div>

          <div className={styles.tips}>
            <p className={styles.tipsTitle}>What to do next</p>
            {profile.tips.map((tip, i) => (
              <div key={i} className={styles.tip}>
                <span className={styles.tipNum}>{i + 1}</span>
                <span>{tip}</span>
              </div>
            ))}
          </div>

          <div className={styles.disclaimer}>
            This is for educational purposes only. Please consult a SEBI-registered financial advisor before investing.
          </div>

          <button className={styles.restartBtn} onClick={handleRestart}>Retake quiz</button>
        </div>
      </div>
    );
  }

  const q = QUESTIONS[current];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Risk Profile Quiz</h1>
        <p className={styles.subtitle}>7 questions to discover your investor personality</p>
      </div>

      <div className={styles.quizBody}>
        <div className={styles.progressRow}>
          <span className={styles.progressLabel}>Question {current + 1} of {QUESTIONS.length}</span>
          <span className={styles.progressPct}>{progress}%</span>
        </div>
        <div className={styles.progressBar}>
          <div className={styles.progressFill} style={{ width: `${progress}%` }} />
        </div>

        <div className={styles.questionCard}>
          <p className={styles.question}>{q.q}</p>
          <div className={styles.options}>
            {q.options.map((opt, i) => (
              <button
                key={i}
                className={`${styles.option} ${selected === i ? styles.optionSelected : ""}`}
                onClick={() => handleSelect(i)}
              >
                <span className={styles.optionDot} />
                {opt}
              </button>
            ))}
          </div>
        </div>

        <button
          className={styles.nextBtn}
          onClick={handleNext}
          disabled={selected === null}
        >
          {current + 1 === QUESTIONS.length ? "See my profile →" : "Next →"}
        </button>
      </div>
    </div>
  );
}
