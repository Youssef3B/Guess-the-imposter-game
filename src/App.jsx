import { useState, useEffect, useRef } from "react";
import WORDS from "./words";

const COLORS = [
  "#FF6B6B",
  "#FFD93D",
  "#6BCB77",
  "#4D96FF",
  "#FF922B",
  "#CC5DE8",
  "#20C997",
  "#F06595",
  "#74C0FC",
  "#A9E34B",
];

function getWord() {
  return WORDS[Math.floor(Math.random() * WORDS.length)];
}

export default function App() {
  const [screen, setScreen] = useState("setup");
  const [players, setPlayers] = useState(["Player 1", "Player 2", "Player 3"]);
  const [editingIdx, setEditingIdx] = useState(null);
  const [imposters, setImposters] = useState(1);
  const [assignments, setAssignments] = useState([]);
  const [revealIdx, setRevealIdx] = useState(0);
  const [showRole, setShowRole] = useState(false);
  const [starterIdx, setStarterIdx] = useState(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinDisplay, setSpinDisplay] = useState(null);
  const [spunOnce, setSpunOnce] = useState(false);
  const spinRef = useRef(null);

  const addPlayer = () => {
    if (players.length >= 10) return;
    setPlayers([...players, `Player ${players.length + 1}`]);
  };

  const removePlayer = (i) => {
    if (players.length <= 2) return;
    const next = players.filter((_, idx) => idx !== i);
    setPlayers(next);
    if (imposters >= next.length) setImposters(next.length - 1);
  };

  const updateName = (i, val) => {
    const next = [...players];
    next[i] = val;
    setPlayers(next);
  };

  const startGame = () => {
    const word = getWord();
    const indices = [...Array(players.length).keys()];
    const shuffled = [...indices].sort(() => Math.random() - 0.5);
    const imposterIndices = new Set(shuffled.slice(0, imposters));
    const result = players.map((name, i) => ({
      name,
      isImposter: imposterIndices.has(i),
      word: imposterIndices.has(i) ? "???" : word,
      color: COLORS[i % COLORS.length],
    }));
    setAssignments(result);
    setRevealIdx(0);
    setShowRole(false);
    setStarterIdx(null);
    setSpinDisplay(null);
    setSpunOnce(false);
    setScreen("reveal");
  };

  const nextReveal = () => {
    if (showRole) {
      if (revealIdx + 1 >= assignments.length) {
        setScreen("starter");
      } else {
        setRevealIdx(revealIdx + 1);
        setShowRole(false);
      }
    } else {
      setShowRole(true);
    }
  };

  const spinForStarter = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setSpunOnce(true);
    setStarterIdx(null);

    const finalIdx = Math.floor(Math.random() * assignments.length);
    let count = 0;
    const totalSpins = 22 + Math.floor(Math.random() * 8);

    const spin = () => {
      const currentIdx = count % assignments.length;
      setSpinDisplay(currentIdx);
      count++;
      const progress = count / totalSpins;
      const delay = progress < 0.5 ? 70 : 70 + ((progress - 0.5) / 0.5) * 350;

      if (count < totalSpins) {
        spinRef.current = setTimeout(spin, delay);
      } else {
        setSpinDisplay(finalIdx);
        setStarterIdx(finalIdx);
        setIsSpinning(false);
      }
    };

    spinRef.current = setTimeout(spin, 70);
  };

  useEffect(() => () => clearTimeout(spinRef.current), []);

  const maxImposters = Math.max(1, players.length - 1);

  return (
    <div style={styles.root}>
      <div style={styles.bg} />
      <div style={styles.container}>
        {/* ── SETUP ── */}
        {screen === "setup" && (
          <div style={styles.card}>
            <div style={styles.titleRow}>
              <span style={styles.emoji}>🕵️</span>
              <h1 style={styles.title}>
                Guess the
                <br />
                <span style={styles.titleAccent}>Imposter</span>
              </h1>
            </div>

            <section style={styles.section}>
              <label style={styles.label}>PLAYERS</label>
              <div style={styles.playerList}>
                {players.map((p, i) => (
                  <div
                    key={i}
                    style={{
                      ...styles.playerRow,
                      borderLeft: `4px solid ${COLORS[i % COLORS.length]}`,
                    }}
                  >
                    <span
                      style={{
                        ...styles.playerDot,
                        background: COLORS[i % COLORS.length],
                      }}
                    >
                      {i + 1}
                    </span>
                    {editingIdx === i ? (
                      <input
                        style={styles.nameInput}
                        value={p}
                        autoFocus
                        onChange={(e) => updateName(i, e.target.value)}
                        onBlur={() => setEditingIdx(null)}
                        onKeyDown={(e) =>
                          e.key === "Enter" && setEditingIdx(null)
                        }
                        maxLength={16}
                      />
                    ) : (
                      <span
                        style={styles.playerName}
                        onClick={() => setEditingIdx(i)}
                      >
                        {p} <span style={styles.editHint}>✏️</span>
                      </span>
                    )}
                    <button
                      style={styles.removeBtn}
                      onClick={() => removePlayer(i)}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
              {players.length < 10 && (
                <button style={styles.addBtn} onClick={addPlayer}>
                  <span style={styles.addIcon}>+</span> Add Player
                </button>
              )}
            </section>

            <section style={styles.section}>
              <label style={styles.label}>IMPOSTERS</label>
              <div style={styles.counter}>
                <button
                  style={{
                    ...styles.countBtn,
                    opacity: imposters <= 1 ? 0.3 : 1,
                  }}
                  onClick={() => setImposters(Math.max(1, imposters - 1))}
                  disabled={imposters <= 1}
                >
                  −
                </button>
                <span style={styles.countNum}>{imposters}</span>
                <button
                  style={{
                    ...styles.countBtn,
                    opacity: imposters >= maxImposters ? 0.3 : 1,
                  }}
                  onClick={() =>
                    setImposters(Math.min(maxImposters, imposters + 1))
                  }
                  disabled={imposters >= maxImposters}
                >
                  +
                </button>
              </div>
            </section>

            <button style={styles.startBtn} onClick={startGame}>
              START GAME 🚀
            </button>
          </div>
        )}

        {/* ── REVEAL ── */}
        {screen === "reveal" && (
          <div style={styles.card}>
            <h2 style={styles.revealTitle}>Pass to</h2>
            <div
              style={{
                ...styles.revealName,
                color: assignments[revealIdx]?.color,
              }}
            >
              {assignments[revealIdx]?.name}
            </div>

            {!showRole ? (
              <button style={styles.revealBtn} onClick={nextReveal}>
                👁 Reveal My Role
              </button>
            ) : (
              <div style={styles.roleBox}>
                <div style={styles.roleBadge}>
                  {assignments[revealIdx]?.isImposter
                    ? "🔴 IMPOSTER"
                    : "🟢 CREWMATE"}
                </div>
                {!assignments[revealIdx]?.isImposter && (
                  <div style={styles.wordBox}>
                    <span style={styles.wordLabel}>Your word:</span>
                    <span style={styles.wordValue}>
                      {assignments[revealIdx]?.word}
                    </span>
                  </div>
                )}
                {assignments[revealIdx]?.isImposter && (
                  <p style={styles.imposterHint}>
                    Blend in. Don't get caught! 🎭
                  </p>
                )}
                <button style={styles.nextBtn} onClick={nextReveal}>
                  {revealIdx + 1 >= assignments.length
                    ? "Pick Who Goes First 🎲"
                    : "Next Player →"}
                </button>
              </div>
            )}

            <div style={styles.dots}>
              {assignments.map((_, i) => (
                <span
                  key={i}
                  style={{
                    ...styles.dot,
                    background:
                      i < revealIdx
                        ? "#6BCB77"
                        : i === revealIdx
                          ? assignments[i].color
                          : "#333",
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* ── STARTER PICKER ── */}
        {screen === "starter" && (
          <div style={styles.card}>
            <h2 style={styles.starterHeading}>Who Goes First?</h2>
            <p style={styles.starterSub}>
              Spin to randomly pick the starting player
            </p>

            {/* Slot machine display */}
            <div
              style={{
                ...styles.slotBox,
                borderColor:
                  spinDisplay !== null
                    ? assignments[spinDisplay]?.color
                    : "rgba(255,255,255,0.15)",
                boxShadow:
                  starterIdx !== null
                    ? `0 0 40px ${assignments[starterIdx]?.color}55, 0 0 80px ${assignments[starterIdx]?.color}22`
                    : "none",
                transition: "box-shadow 0.4s, border-color 0.15s",
              }}
            >
              {spinDisplay === null ? (
                <span style={styles.slotPlaceholder}>?</span>
              ) : (
                <>
                  <span style={styles.slotEmoji}>
                    {isSpinning ? "🎰" : "🎉"}
                  </span>
                  <span
                    style={{
                      ...styles.slotName,
                      color: assignments[spinDisplay]?.color,
                      transform: isSpinning ? "scale(0.92)" : "scale(1)",
                      transition: "transform 0.08s, color 0.1s",
                    }}
                  >
                    {assignments[spinDisplay]?.name}
                  </span>
                  {!isSpinning && starterIdx !== null && (
                    <span style={styles.slotStarts}>starts first! 🎤</span>
                  )}
                </>
              )}
            </div>

            {/* Player bubbles showing who could be picked */}
            <div style={styles.starterBubbles}>
              {assignments.map((a, i) => (
                <div
                  key={i}
                  style={{
                    ...styles.bubble,
                    borderColor: a.color,
                    background:
                      spinDisplay === i
                        ? `${a.color}28`
                        : "rgba(255,255,255,0.04)",
                    transform:
                      spinDisplay === i && isSpinning
                        ? "scale(1.1)"
                        : "scale(1)",
                    opacity: starterIdx !== null && starterIdx !== i ? 0.35 : 1,
                    transition: "all 0.12s",
                  }}
                >
                  <span style={{ ...styles.bubbleDot, background: a.color }} />
                  <span style={styles.bubbleName}>{a.name}</span>
                </div>
              ))}
            </div>

            <button
              style={{
                ...styles.spinBtn,
                opacity: isSpinning ? 0.55 : 1,
                cursor: isSpinning ? "not-allowed" : "pointer",
              }}
              onClick={spinForStarter}
              disabled={isSpinning}
            >
              {isSpinning
                ? "Spinning... 🎰"
                : spunOnce
                  ? "🎲 Spin Again"
                  : "🎲 Spin!"}
            </button>

            {starterIdx !== null && !isSpinning && (
              <button
                style={styles.continueBtn}
                onClick={() => setScreen("game")}
              >
                Let's Play! ▶
              </button>
            )}
          </div>
        )}

        {/* ── GAME ── */}
        {screen === "game" && (
          <div style={styles.card}>
            <h2 style={styles.gameTitle}>🕵️ Game On!</h2>
            <p style={styles.gameHint}>
              Discuss, debate, and vote out the imposter!
            </p>

            {starterIdx !== null && (
              <div
                style={{
                  ...styles.starterBanner,
                  borderColor: assignments[starterIdx]?.color,
                  background: `${assignments[starterIdx]?.color}18`,
                }}
              >
                <span style={styles.starterBannerEmoji}>🎤</span>
                <div>
                  <span style={styles.starterBannerLabel}>STARTING PLAYER</span>
                  <span
                    style={{
                      ...styles.starterBannerName,
                      color: assignments[starterIdx]?.color,
                    }}
                  >
                    {assignments[starterIdx]?.name}
                  </span>
                </div>
              </div>
            )}

            <div style={styles.playerGrid}>
              {assignments.map((a, i) => (
                <div
                  key={i}
                  style={{
                    ...styles.gamePlayer,
                    borderColor: a.color,
                    background:
                      starterIdx === i
                        ? `${a.color}18`
                        : "rgba(255,255,255,0.06)",
                  }}
                >
                  <span
                    style={{ ...styles.gamePlayerDot, background: a.color }}
                  >
                    {i + 1}
                  </span>
                  <span style={styles.gamePlayerName}>{a.name}</span>
                  {starterIdx === i && <span style={{ fontSize: 13 }}>🎤</span>}
                </div>
              ))}
            </div>

            <button style={styles.startBtn} onClick={() => setScreen("setup")}>
              🔄 New Game
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  root: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Trebuchet MS', 'Segoe UI', sans-serif",
    background: "#0a0a0f",
    padding: "16px",
    boxSizing: "border-box",
    position: "relative",
    overflow: "hidden",
  },
  bg: {
    position: "fixed",
    inset: 0,
    background:
      "radial-gradient(ellipse at 20% 50%, #1a0533 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, #001a33 0%, transparent 60%)",
    zIndex: 0,
  },
  container: { width: "100%", maxWidth: 420, position: "relative", zIndex: 1 },
  card: {
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 24,
    padding: "28px 24px",
    backdropFilter: "blur(20px)",
    boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
  },
  titleRow: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    marginBottom: 28,
  },
  emoji: { fontSize: 40 },
  title: {
    margin: 0,
    fontSize: 26,
    fontWeight: 900,
    color: "#fff",
    lineHeight: 1.2,
    letterSpacing: "-0.5px",
  },
  titleAccent: { color: "#FF6B6B", fontStyle: "italic" },
  section: { marginBottom: 24 },
  label: {
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: 2,
    color: "rgba(255,255,255,0.4)",
    display: "block",
    marginBottom: 10,
  },
  playerList: { display: "flex", flexDirection: "column", gap: 8 },
  playerRow: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    background: "rgba(255,255,255,0.06)",
    borderRadius: 12,
    padding: "10px 12px",
  },
  playerDot: {
    width: 26,
    height: 26,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 12,
    fontWeight: 700,
    color: "#000",
    flexShrink: 0,
  },
  playerName: {
    flex: 1,
    color: "#fff",
    fontSize: 15,
    fontWeight: 600,
    cursor: "pointer",
  },
  editHint: { fontSize: 12, opacity: 0.5 },
  nameInput: {
    flex: 1,
    background: "rgba(255,255,255,0.1)",
    border: "1px solid rgba(255,255,255,0.3)",
    borderRadius: 8,
    padding: "4px 8px",
    color: "#fff",
    fontSize: 15,
    fontWeight: 600,
    outline: "none",
  },
  removeBtn: {
    background: "none",
    border: "none",
    color: "rgba(255,100,100,0.6)",
    fontSize: 16,
    cursor: "pointer",
    padding: 4,
    lineHeight: 1,
  },
  addBtn: {
    marginTop: 10,
    width: "100%",
    background: "rgba(255,255,255,0.08)",
    border: "1px dashed rgba(255,255,255,0.2)",
    borderRadius: 12,
    color: "rgba(255,255,255,0.7)",
    fontSize: 14,
    fontWeight: 600,
    padding: "12px",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  addIcon: { fontSize: 20, color: "#6BCB77" },
  counter: {
    display: "flex",
    alignItems: "center",
    gap: 20,
    background: "rgba(255,255,255,0.06)",
    borderRadius: 16,
    padding: "8px 16px",
    width: "fit-content",
  },
  countBtn: {
    background: "rgba(255,255,255,0.1)",
    border: "none",
    color: "#fff",
    fontSize: 22,
    width: 40,
    height: 40,
    borderRadius: 10,
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 700,
  },
  countNum: {
    color: "#FF6B6B",
    fontSize: 32,
    fontWeight: 900,
    minWidth: 30,
    textAlign: "center",
  },
  startBtn: {
    width: "100%",
    padding: "16px",
    background: "linear-gradient(135deg, #FF6B6B, #FF922B)",
    border: "none",
    borderRadius: 16,
    color: "#fff",
    fontSize: 16,
    fontWeight: 800,
    letterSpacing: 1,
    cursor: "pointer",
    boxShadow: "0 8px 24px rgba(255,107,107,0.4)",
  },
  revealTitle: {
    color: "rgba(255,255,255,0.5)",
    fontSize: 14,
    fontWeight: 600,
    letterSpacing: 2,
    textAlign: "center",
    margin: "0 0 8px",
    textTransform: "uppercase",
  },
  revealName: {
    fontSize: 36,
    fontWeight: 900,
    textAlign: "center",
    marginBottom: 28,
  },
  revealBtn: {
    width: "100%",
    padding: "16px",
    background: "rgba(255,255,255,0.1)",
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: 16,
    color: "#fff",
    fontSize: 16,
    fontWeight: 700,
    cursor: "pointer",
  },
  roleBox: { textAlign: "center" },
  roleBadge: {
    display: "inline-block",
    fontSize: 22,
    fontWeight: 900,
    padding: "10px 24px",
    borderRadius: 50,
    background: "rgba(255,255,255,0.1)",
    color: "#fff",
    marginBottom: 16,
    border: "1px solid rgba(255,255,255,0.15)",
  },
  wordBox: {
    background: "rgba(107,203,119,0.15)",
    border: "1px solid rgba(107,203,119,0.3)",
    borderRadius: 16,
    padding: "16px",
    marginBottom: 16,
  },
  wordLabel: {
    display: "block",
    color: "rgba(255,255,255,0.5)",
    fontSize: 11,
    letterSpacing: 2,
    marginBottom: 4,
    textTransform: "uppercase",
  },
  wordValue: { fontSize: 30, fontWeight: 900, color: "#6BCB77" },
  imposterHint: {
    color: "rgba(255,255,255,0.5)",
    fontSize: 14,
    marginBottom: 16,
  },
  nextBtn: {
    width: "100%",
    padding: "14px",
    background: "linear-gradient(135deg, #4D96FF, #CC5DE8)",
    border: "none",
    borderRadius: 14,
    color: "#fff",
    fontSize: 15,
    fontWeight: 700,
    cursor: "pointer",
    boxShadow: "0 6px 20px rgba(77,150,255,0.3)",
  },
  dots: { display: "flex", justifyContent: "center", gap: 6, marginTop: 20 },
  dot: {
    width: 8,
    height: 8,
    borderRadius: "50%",
    transition: "background 0.3s",
  },

  // Starter picker
  starterHeading: {
    color: "#fff",
    fontSize: 26,
    fontWeight: 900,
    textAlign: "center",
    margin: "0 0 6px",
  },
  starterSub: {
    color: "rgba(255,255,255,0.4)",
    textAlign: "center",
    fontSize: 13,
    margin: "0 0 24px",
  },
  slotBox: {
    border: "2px solid",
    borderRadius: 20,
    padding: "24px 16px",
    textAlign: "center",
    marginBottom: 20,
    minHeight: 120,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    background: "rgba(255,255,255,0.04)",
  },
  slotPlaceholder: {
    fontSize: 52,
    color: "rgba(255,255,255,0.12)",
    fontWeight: 900,
  },
  slotEmoji: { fontSize: 28, marginBottom: 6 },
  slotName: {
    fontSize: 34,
    fontWeight: 900,
    display: "block",
    lineHeight: 1.1,
  },
  slotStarts: {
    fontSize: 13,
    color: "rgba(255,255,255,0.5)",
    marginTop: 8,
    display: "block",
  },
  starterBubbles: {
    display: "flex",
    flexWrap: "wrap",
    gap: 8,
    justifyContent: "center",
    marginBottom: 20,
  },
  bubble: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    border: "1.5px solid",
    borderRadius: 50,
    padding: "6px 14px",
  },
  bubbleDot: { width: 10, height: 10, borderRadius: "50%", flexShrink: 0 },
  bubbleName: { color: "#fff", fontSize: 13, fontWeight: 600 },
  spinBtn: {
    width: "100%",
    padding: "16px",
    background: "linear-gradient(135deg, #FFD93D, #FF922B)",
    border: "none",
    borderRadius: 16,
    color: "#000",
    fontSize: 16,
    fontWeight: 800,
    letterSpacing: 0.5,
    boxShadow: "0 8px 24px rgba(255,217,61,0.35)",
  },
  continueBtn: {
    width: "100%",
    padding: "14px",
    marginTop: 12,
    background: "linear-gradient(135deg, #6BCB77, #20C997)",
    border: "none",
    borderRadius: 16,
    color: "#000",
    fontSize: 15,
    fontWeight: 800,
    cursor: "pointer",
    boxShadow: "0 6px 20px rgba(107,203,119,0.3)",
  },
  gameTitle: {
    color: "#fff",
    fontSize: 28,
    fontWeight: 900,
    textAlign: "center",
    margin: "0 0 6px",
  },
  gameHint: {
    color: "rgba(255,255,255,0.4)",
    textAlign: "center",
    fontSize: 13,
    marginBottom: 16,
  },
  starterBanner: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    border: "1.5px solid",
    borderRadius: 14,
    padding: "12px 16px",
    marginBottom: 16,
  },
  starterBannerEmoji: { fontSize: 24 },
  starterBannerLabel: {
    display: "block",
    fontSize: 10,
    letterSpacing: 2,
    color: "rgba(255,255,255,0.4)",
    textTransform: "uppercase",
  },
  starterBannerName: { display: "block", fontSize: 20, fontWeight: 900 },
  playerGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 10,
    marginBottom: 20,
  },
  gamePlayer: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    border: "1px solid",
    borderRadius: 12,
    padding: "10px 12px",
  },
  gamePlayerDot: {
    width: 24,
    height: 24,
    borderRadius: "50%",
    flexShrink: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 11,
    fontWeight: 700,
    color: "#000",
  },
  gamePlayerName: {
    flex: 1,
    color: "#fff",
    fontSize: 13,
    fontWeight: 600,
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
};
