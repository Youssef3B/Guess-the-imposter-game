import { useState, useEffect, useRef } from "react";
import {
  animalsInArabic,
  animeListEnglish,
  famousHistoricalFigures,
  foodsInArabic,
  jobsInArabic,
  objectsInArabic,
  popularFootballPlayers,
  popularTVShows,
  popularVideoGames,
  worldCountriesArabic,
} from "./words";

// ─── Import your arrays here ───────────────────────────────────────────────
// import { worldCountriesArabic } from "./data/worldCountriesArabic";
// import { foodsInArabic } from "./data/foodsInArabic";
// ... etc
//
// Then replace the placeholder arrays below with your actual imported arrays.
// Example:
//   { id: "worldCountriesArabic", words: worldCountriesArabic, ... }
// ───────────────────────────────────────────────────────────────────────────

const CATEGORY_DEFS = [
  {
    id: "worldCountriesArabic",
    label: "دول العالم",
    labelEn: "World Countries",
    emoji: "🌍",
    color: "#4D96FF",
    words: worldCountriesArabic, // ← replace with: worldCountriesArabic
  },
  {
    id: "foodsInArabic",
    label: "الأطعمة",
    labelEn: "Foods",
    emoji: "🍕",
    color: "#FF922B",
    words: foodsInArabic, // ← replace with: foodsInArabic
  },
  {
    id: "objectsInArabic",
    label: "الأشياء",
    labelEn: "Objects",
    emoji: "📦",
    color: "#FFD93D",
    words: objectsInArabic, // ← replace with: objectsInArabic
  },
  {
    id: "animalsInArabic",
    label: "الحيوانات",
    labelEn: "Animals",
    emoji: "🐾",
    color: "#6BCB77",
    words: animalsInArabic, // ← replace with: animalsInArabic
  },
  {
    id: "jobsInArabic",
    label: "المهن",
    labelEn: "Jobs",
    emoji: "💼",
    color: "#20C997",
    words: jobsInArabic, // ← replace with: jobsInArabic
  },
  {
    id: "animeListEnglish",
    label: "Anime",
    labelEn: "Anime",
    emoji: "⚡",
    color: "#F06595",
    words: animeListEnglish, // ← replace with: animeListEnglish
  },
  {
    id: "popularFootballPlayers",
    label: "Football Players",
    labelEn: "Football Players",
    emoji: "⚽",
    color: "#74C0FC",
    words: popularFootballPlayers, // ← replace with: popularFootballPlayers
  },
  {
    id: "famousHistoricalFigures",
    label: "Historical Figures",
    labelEn: "Historical Figures",
    emoji: "🏛️",
    color: "#A9E34B",
    words: famousHistoricalFigures, // ← replace with: famousHistoricalFigures
  },
  {
    id: "popularVideoGames",
    label: "Video Games",
    labelEn: "Video Games",
    emoji: "🎮",
    color: "#CC5DE8",
    words: popularVideoGames, // ← replace with: popularVideoGames
  },
  {
    id: "popularTVShows",
    label: "TV Shows",
    labelEn: "TV Shows",
    emoji: "📺",
    color: "#FF6B6B",
    words: popularTVShows, // ← replace with: popularTVShows
  },
];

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

function getWordFromCategories(selectedIds) {
  const pool = [];
  for (const id of selectedIds) {
    const cat = CATEGORY_DEFS.find((c) => c.id === id);
    if (cat && cat.words.length > 0) pool.push(...cat.words);
  }
  // fallback demo words if arrays are empty (remove once you plug in real data)
  // if (pool.length === 0) {
  //   const demos = {
  //     worldCountriesArabic: ["مصر", "فرنسا", "اليابان", "البرازيل", "كندا"],
  //     foodsInArabic: ["بيتزا", "برغر", "كباب", "سوشي", "فلافل"],
  //     objectsInArabic: ["كرسي", "مكتب", "هاتف", "مصباح", "ساعة"],
  //     animalsInArabic: ["أسد", "فيل", "زرافة", "دلفين", "ببغاء"],
  //     jobsInArabic: ["طبيب", "مهندس", "معلم", "طاهي", "محامي"],
  //     animeListEnglish: [
  //       "Naruto",
  //       "One Piece",
  //       "Attack on Titan",
  //       "Dragon Ball",
  //       "Death Note",
  //     ],
  //     popularFootballPlayers: [
  //       "Ronaldo",
  //       "Messi",
  //       "Neymar",
  //       "Mbappé",
  //       "Haaland",
  //     ],
  //     famousHistoricalFigures: [
  //       "Cleopatra",
  //       "Napoleon",
  //       "Einstein",
  //       "Da Vinci",
  //       "Gandhi",
  //     ],
  //     popularVideoGames: ["Minecraft", "Fortnite", "GTA V", "FIFA", "Valorant"],
  //     popularTVShows: [
  //       "Breaking Bad",
  //       "Friends",
  //       "Game of Thrones",
  //       "Stranger Things",
  //       "The Office",
  //     ],
  //   };
  //   for (const id of selectedIds) {
  //     if (demos[id]) pool.push(...demos[id]);
  //   }
  // }
  if (pool.length === 0) return "???";
  return pool[Math.floor(Math.random() * pool.length)];
}

export default function App() {
  const [screen, setScreen] = useState("setup"); // setup | categories | reveal | starter | game
  const [players, setPlayers] = useState(["Player 1", "Player 2", "Player 3"]);
  const [editingIdx, setEditingIdx] = useState(null);
  const [imposters, setImposters] = useState(1);
  const [selectedCats, setSelectedCats] = useState([]);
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

  const toggleCat = (id) => {
    setSelectedCats((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id],
    );
  };

  const selectAll = () => setSelectedCats(CATEGORY_DEFS.map((c) => c.id));
  const clearAll = () => setSelectedCats([]);

  const proceedToGame = () => {
    if (selectedCats.length === 0) return;
    const word = getWordFromCategories(selectedCats);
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
      setSpinDisplay(count % assignments.length);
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
    <div style={s.root}>
      <div style={s.bg} />
      <div style={s.container}>
        {/* ── SETUP ── */}
        {screen === "setup" && (
          <div style={s.card}>
            <div style={s.titleRow}>
              <span style={s.emoji}>🕵️</span>
              <h1 style={s.title}>
                Guess the
                <br />
                <span style={s.titleAccent}>Imposter</span>
              </h1>
            </div>

            <section style={s.section}>
              <label style={s.label}>PLAYERS</label>
              <div style={s.playerList}>
                {players.map((p, i) => (
                  <div
                    key={i}
                    style={{
                      ...s.playerRow,
                      borderLeft: `4px solid ${COLORS[i % COLORS.length]}`,
                    }}
                  >
                    <span
                      style={{
                        ...s.playerDot,
                        background: COLORS[i % COLORS.length],
                      }}
                    >
                      {i + 1}
                    </span>
                    {editingIdx === i ? (
                      <input
                        style={s.nameInput}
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
                        style={s.playerName}
                        onClick={() => setEditingIdx(i)}
                      >
                        {p} <span style={s.editHint}>✏️</span>
                      </span>
                    )}
                    <button style={s.removeBtn} onClick={() => removePlayer(i)}>
                      ✕
                    </button>
                  </div>
                ))}
              </div>
              {players.length < 10 && (
                <button style={s.addBtn} onClick={addPlayer}>
                  <span style={s.addIcon}>+</span> Add Player
                </button>
              )}
            </section>

            <section style={s.section}>
              <label style={s.label}>IMPOSTERS</label>
              <div style={s.counter}>
                <button
                  style={{ ...s.countBtn, opacity: imposters <= 1 ? 0.3 : 1 }}
                  onClick={() => setImposters(Math.max(1, imposters - 1))}
                  disabled={imposters <= 1}
                >
                  −
                </button>
                <span style={s.countNum}>{imposters}</span>
                <button
                  style={{
                    ...s.countBtn,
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

            <button style={s.startBtn} onClick={() => setScreen("categories")}>
              CHOOSE CATEGORY 🗂️
            </button>
          </div>
        )}

        {/* ── CATEGORY SELECTION ── */}
        {screen === "categories" && (
          <div style={s.card}>
            <button style={s.backBtn} onClick={() => setScreen("setup")}>
              ← Back
            </button>
            <h2 style={s.catHeading}>Choose Categories</h2>
            <p style={s.catSub}>
              Select one or more — words will be mixed together
            </p>

            {/* Select all / Clear */}
            <div style={s.catTopRow}>
              <button style={s.selectAllBtn} onClick={selectAll}>
                Select All
              </button>
              <button style={s.clearAllBtn} onClick={clearAll}>
                Clear
              </button>
              <span style={s.selectedCount}>
                {selectedCats.length > 0
                  ? `${selectedCats.length} selected`
                  : "None selected"}
              </span>
            </div>

            {/* Category grid */}
            <div style={s.catGrid}>
              {CATEGORY_DEFS.map((cat) => {
                const active = selectedCats.includes(cat.id);
                return (
                  <button
                    key={cat.id}
                    style={{
                      ...s.catCard,
                      borderColor: active ? cat.color : "rgba(255,255,255,0.1)",
                      background: active
                        ? `${cat.color}22`
                        : "rgba(255,255,255,0.04)",
                      transform: active ? "scale(1.03)" : "scale(1)",
                      boxShadow: active ? `0 0 16px ${cat.color}44` : "none",
                    }}
                    onClick={() => toggleCat(cat.id)}
                  >
                    {active && (
                      <span style={{ ...s.catCheck, background: cat.color }}>
                        ✓
                      </span>
                    )}
                    <span style={s.catEmoji}>{cat.emoji}</span>
                    <span
                      style={{
                        ...s.catLabel,
                        color: active ? cat.color : "#fff",
                      }}
                    >
                      {cat.label}
                    </span>
                    <span style={s.catLabelEn}>{cat.labelEn}</span>
                  </button>
                );
              })}
            </div>

            <button
              style={{
                ...s.startBtn,
                opacity: selectedCats.length === 0 ? 0.4 : 1,
                cursor: selectedCats.length === 0 ? "not-allowed" : "pointer",
              }}
              onClick={proceedToGame}
              disabled={selectedCats.length === 0}
            >
              START GAME 🚀
            </button>
          </div>
        )}

        {/* ── REVEAL ── */}
        {screen === "reveal" && (
          <div style={s.card}>
            <h2 style={s.revealTitle}>Pass to</h2>
            <div
              style={{ ...s.revealName, color: assignments[revealIdx]?.color }}
            >
              {assignments[revealIdx]?.name}
            </div>
            {!showRole ? (
              <button style={s.revealBtn} onClick={nextReveal}>
                👁 Reveal My Role
              </button>
            ) : (
              <div style={s.roleBox}>
                <div style={s.roleBadge}>
                  {assignments[revealIdx]?.isImposter
                    ? "🔴 IMPOSTER"
                    : "🟢 CREWMATE"}
                </div>
                {!assignments[revealIdx]?.isImposter && (
                  <div style={s.wordBox}>
                    <span style={s.wordLabel}>Your word:</span>
                    <span style={s.wordValue}>
                      {assignments[revealIdx]?.word}
                    </span>
                  </div>
                )}
                {assignments[revealIdx]?.isImposter && (
                  <p style={s.imposterHint}>Blend in. Don't get caught! 🎭</p>
                )}
                <button style={s.nextBtn} onClick={nextReveal}>
                  {revealIdx + 1 >= assignments.length
                    ? "Pick Who Goes First 🎲"
                    : "Next Player →"}
                </button>
              </div>
            )}
            <div style={s.dots}>
              {assignments.map((_, i) => (
                <span
                  key={i}
                  style={{
                    ...s.dot,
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
          <div style={s.card}>
            <h2 style={s.starterHeading}>Who Goes First?</h2>
            <p style={s.starterSub}>
              Spin to randomly pick the starting player
            </p>
            <div
              style={{
                ...s.slotBox,
                borderColor:
                  spinDisplay !== null
                    ? assignments[spinDisplay]?.color
                    : "rgba(255,255,255,0.15)",
                boxShadow:
                  starterIdx !== null
                    ? `0 0 40px ${assignments[starterIdx]?.color}55`
                    : "none",
                transition: "box-shadow 0.4s, border-color 0.15s",
              }}
            >
              {spinDisplay === null ? (
                <span style={s.slotPlaceholder}>?</span>
              ) : (
                <>
                  <span style={s.slotEmoji}>{isSpinning ? "🎰" : "🎉"}</span>
                  <span
                    style={{
                      ...s.slotName,
                      color: assignments[spinDisplay]?.color,
                      transform: isSpinning ? "scale(0.92)" : "scale(1)",
                      transition: "transform 0.08s",
                    }}
                  >
                    {assignments[spinDisplay]?.name}
                  </span>
                  {!isSpinning && starterIdx !== null && (
                    <span style={s.slotStarts}>starts first! 🎤</span>
                  )}
                </>
              )}
            </div>
            <div style={s.starterBubbles}>
              {assignments.map((a, i) => (
                <div
                  key={i}
                  style={{
                    ...s.bubble,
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
                  <span style={{ ...s.bubbleDot, background: a.color }} />
                  <span style={s.bubbleName}>{a.name}</span>
                </div>
              ))}
            </div>
            <button
              style={{
                ...s.spinBtn,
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
              <button style={s.continueBtn} onClick={() => setScreen("game")}>
                Let's Play! ▶
              </button>
            )}
          </div>
        )}

        {/* ── GAME ── */}
        {screen === "game" && (
          <div style={s.card}>
            <h2 style={s.gameTitle}>🕵️ Game On!</h2>
            <p style={s.gameHint}>
              Discuss, debate, and vote out the imposter!
            </p>
            {starterIdx !== null && (
              <div
                style={{
                  ...s.starterBanner,
                  borderColor: assignments[starterIdx]?.color,
                  background: `${assignments[starterIdx]?.color}18`,
                }}
              >
                <span style={s.starterBannerEmoji}>🎤</span>
                <div>
                  <span style={s.starterBannerLabel}>STARTING PLAYER</span>
                  <span
                    style={{
                      ...s.starterBannerName,
                      color: assignments[starterIdx]?.color,
                    }}
                  >
                    {assignments[starterIdx]?.name}
                  </span>
                </div>
              </div>
            )}
            <div style={s.playerGrid}>
              {assignments.map((a, i) => (
                <div
                  key={i}
                  style={{
                    ...s.gamePlayer,
                    borderColor: a.color,
                    background:
                      starterIdx === i
                        ? `${a.color}18`
                        : "rgba(255,255,255,0.06)",
                  }}
                >
                  <span style={{ ...s.gamePlayerDot, background: a.color }}>
                    {i + 1}
                  </span>
                  <span style={s.gamePlayerName}>{a.name}</span>
                  {starterIdx === i && <span style={{ fontSize: 13 }}>🎤</span>}
                </div>
              ))}
            </div>
            <button style={s.startBtn} onClick={() => setScreen("setup")}>
              🔄 New Game
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

const s = {
  root: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "flex-start",
    justifyContent: "center",
    fontFamily: "'Trebuchet MS', 'Segoe UI', sans-serif",
    background: "#0a0a0f",
    padding: "16px",
    boxSizing: "border-box",
    position: "relative",
  },
  bg: {
    position: "fixed",
    inset: 0,
    background:
      "radial-gradient(ellipse at 20% 50%, #1a0533 0%, transparent 60%), radial-gradient(ellipse at 80% 20%, #001a33 0%, transparent 60%)",
    zIndex: 0,
  },
  container: {
    width: "100%",
    maxWidth: 420,
    position: "relative",
    zIndex: 1,
    paddingTop: 16,
    paddingBottom: 32,
  },
  card: {
    background: "rgba(255,255,255,0.04)",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 24,
    padding: "24px 20px",
    backdropFilter: "blur(20px)",
    boxShadow: "0 20px 60px rgba(0,0,0,0.5)",
  },
  titleRow: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    marginBottom: 24,
  },
  emoji: { fontSize: 40 },
  title: {
    margin: 0,
    fontSize: 26,
    fontWeight: 900,
    color: "#fff",
    lineHeight: 1.2,
  },
  titleAccent: { color: "#FF6B6B", fontStyle: "italic" },
  section: { marginBottom: 20 },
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
    transition: "opacity 0.2s",
  },

  // Categories
  backBtn: {
    background: "none",
    border: "none",
    color: "rgba(255,255,255,0.5)",
    fontSize: 14,
    fontWeight: 600,
    cursor: "pointer",
    padding: "0 0 12px",
    display: "block",
  },
  catHeading: {
    color: "#fff",
    fontSize: 24,
    fontWeight: 900,
    margin: "0 0 4px",
  },
  catSub: { color: "rgba(255,255,255,0.4)", fontSize: 13, margin: "0 0 16px" },
  catTopRow: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    marginBottom: 16,
  },
  selectAllBtn: {
    background: "rgba(255,255,255,0.1)",
    border: "1px solid rgba(255,255,255,0.2)",
    borderRadius: 8,
    color: "#fff",
    fontSize: 12,
    fontWeight: 700,
    padding: "6px 12px",
    cursor: "pointer",
  },
  clearAllBtn: {
    background: "rgba(255,80,80,0.12)",
    border: "1px solid rgba(255,80,80,0.3)",
    borderRadius: 8,
    color: "#FF6B6B",
    fontSize: 12,
    fontWeight: 700,
    padding: "6px 12px",
    cursor: "pointer",
  },
  selectedCount: {
    marginLeft: "auto",
    color: "rgba(255,255,255,0.4)",
    fontSize: 12,
    fontWeight: 600,
  },
  catGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 10,
    marginBottom: 20,
  },
  catCard: {
    position: "relative",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 4,
    border: "1.5px solid",
    borderRadius: 16,
    padding: "16px 8px",
    cursor: "pointer",
    transition: "all 0.18s",
    textAlign: "center",
  },
  catCheck: {
    position: "absolute",
    top: 8,
    right: 8,
    width: 18,
    height: 18,
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 10,
    fontWeight: 900,
    color: "#000",
  },
  catEmoji: { fontSize: 28, marginBottom: 2 },
  catLabel: { fontSize: 15, fontWeight: 800, lineHeight: 1.2 },
  catLabelEn: {
    fontSize: 10,
    color: "rgba(255,255,255,0.35)",
    fontWeight: 500,
  },

  // Reveal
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

  // Starter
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
    margin: "0 0 20px",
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

  // Game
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
