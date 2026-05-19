"use client";

import { useState, useEffect, useCallback } from "react";
import {
  CATEGORIES,
  Category,
  CategoryId,
  formatResult,
  getCategoryById,
} from "@/lib/conversions";
import styles from "./ConverterCard.module.css";

export default function ConverterCard() {
  const [activeCategoryId, setActiveCategoryId] = useState<CategoryId>("temperature");
  const [inputValue, setInputValue] = useState<string>("0");
  const [fromUnit, setFromUnit] = useState<string>("celsius");
  const [toUnit, setToUnit] = useState<string>("fahrenheit");
  const [result, setResult] = useState<string>("");
  const [isSwapping, setIsSwapping] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  const [inputError, setInputError] = useState(false);

  const activeCategory: Category | undefined = getCategoryById(activeCategoryId);

  // ── switch category ──────────────────────────────────────
  const handleCategoryChange = useCallback(
    (catId: CategoryId) => {
      if (catId === activeCategoryId) return;
      const cat = getCategoryById(catId);
      if (!cat) return;
      setActiveCategoryId(catId);
      setFromUnit(cat.units[0].id);
      setToUnit(cat.units[1]?.id ?? cat.units[0].id);
      setInputValue("0");
      setInputError(false);
    },
    [activeCategoryId]
  );

  // ── calculate result (real-time via useEffect) ────────────
  useEffect(() => {
    if (!activeCategory) return;
    const num = parseFloat(inputValue);
    if (isNaN(num)) {
      setResult("—");
      return;
    }
    const converted = activeCategory.convert(num, fromUnit, toUnit);
    setResult(formatResult(converted));
  }, [inputValue, fromUnit, toUnit, activeCategory]);

  // ── handle input change ───────────────────────────────────
  const handleInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInputValue(val);
    setInputError(val !== "" && isNaN(parseFloat(val)));
  };

  // ── swap units ────────────────────────────────────────────
  const handleSwap = () => {
    setIsSwapping(true);
    setTimeout(() => setIsSwapping(false), 400);
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  // ── copy result ───────────────────────────────────────────
  const handleCopy = () => {
    if (!result || result === "—") return;
    navigator.clipboard.writeText(result.replace(/\./g, "").replace(/,/g, "."));
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const fromUnitObj = activeCategory?.units.find((u) => u.id === fromUnit);
  const toUnitObj = activeCategory?.units.find((u) => u.id === toUnit);

  return (
    <div className={styles.wrapper}>
      {/* ── HERO ── */}
      <header className={styles.hero}>
        <div className={styles.heroBadge}>✦ No API Required</div>
        <h1 className={styles.heroTitle}>
          Uni<span className={styles.heroAccent}>Convert</span>
        </h1>
        <p className={styles.heroSubtitle}>
          Konversi unit & mata uang secara real-time — kurs statis, tanpa koneksi API
        </p>
      </header>

      {/* ── CATEGORY TABS ── */}
      <nav className={styles.tabs} aria-label="Pilih kategori konversi">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            id={`tab-${cat.id}`}
            aria-selected={cat.id === activeCategoryId}
            role="tab"
            onClick={() => handleCategoryChange(cat.id as CategoryId)}
            className={`${styles.tab} ${cat.id === activeCategoryId ? styles.tabActive : ""}`}
            style={
              cat.id === activeCategoryId
                ? ({ "--tab-gradient": cat.gradient } as React.CSSProperties)
                : undefined
            }
          >
            <span className={styles.tabIcon}>{cat.icon}</span>
            <span className={styles.tabLabel}>{cat.label}</span>
          </button>
        ))}
      </nav>

      {/* ── MAIN CARD ── */}
      <main
        className={styles.card}
        style={{ "--card-color": activeCategory?.color } as React.CSSProperties}
      >
        {/* Category header */}
        <div className={styles.cardHeader}>
          <span className={styles.cardIcon}>{activeCategory?.icon}</span>
          <span
            className={styles.cardTitle}
            style={{ background: activeCategory?.gradient, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
          >
            Konversi {activeCategory?.label}
          </span>
          {activeCategoryId === "currency" && (
            <span className={styles.rateNote}>Kurs: Mei 2025 (hardcoded)</span>
          )}
        </div>

        {/* Converter grid */}
        <div className={styles.converterGrid}>
          {/* FROM side */}
          <div className={styles.side}>
            <label className={styles.sideLabel} htmlFor="from-unit-select">Dari</label>
            <select
              id="from-unit-select"
              className={styles.unitSelect}
              value={fromUnit}
              onChange={(e) => setFromUnit(e.target.value)}
            >
              {activeCategory?.units.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label} ({u.symbol})
                </option>
              ))}
            </select>

            <div className={`${styles.inputWrap} ${inputError ? styles.inputError : ""}`}>
              <input
                id="value-input"
                type="number"
                className={styles.valueInput}
                value={inputValue}
                onChange={handleInput}
                placeholder="Masukkan angka..."
                autoComplete="off"
                aria-label="Nilai yang akan dikonversi"
              />
              <span className={styles.inputSymbol}>{fromUnitObj?.symbol}</span>
            </div>
            {inputError && (
              <p className={styles.errorMsg}>⚠ Masukkan angka yang valid</p>
            )}
          </div>

          {/* SWAP button */}
          <button
            id="swap-btn"
            className={`${styles.swapBtn} ${isSwapping ? styles.swapping : ""}`}
            onClick={handleSwap}
            aria-label="Tukar unit asal dan tujuan"
            title="Tukar unit"
          >
            ⇄
          </button>

          {/* TO side */}
          <div className={styles.side}>
            <label className={styles.sideLabel} htmlFor="to-unit-select">Ke</label>
            <select
              id="to-unit-select"
              className={styles.unitSelect}
              value={toUnit}
              onChange={(e) => setToUnit(e.target.value)}
            >
              {activeCategory?.units.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.label} ({u.symbol})
                </option>
              ))}
            </select>

            <div className={styles.resultWrap}>
              <span
                id="result-display"
                className={styles.resultValue}
                style={{ background: activeCategory?.gradient, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
              >
                {result || "—"}
              </span>
              <span className={styles.resultSymbol}>{toUnitObj?.symbol}</span>
            </div>
          </div>
        </div>

        {/* Full equation banner */}
        <div className={styles.equationBanner}>
          <span className={styles.equationText}>
            {parseFloat(inputValue) || 0}
            <strong> {fromUnitObj?.symbol} </strong>
            =
            <strong> {result} </strong>
            {toUnitObj?.symbol}
          </span>
          <button
            id="copy-btn"
            className={`${styles.copyBtn} ${isCopied ? styles.copied : ""}`}
            onClick={handleCopy}
            aria-label="Salin hasil"
          >
            {isCopied ? "✓ Disalin!" : "⎘ Salin"}
          </button>
        </div>
      </main>

      {/* ── QUICK REFS ── */}
      <section className={styles.quickRef}>
        <h2 className={styles.quickRefTitle}>Referensi Cepat</h2>
        <div className={styles.quickRefGrid}>
          {activeCategory?.units.slice(0, 4).map((u) => {
            const num = parseFloat(inputValue) || 1;
            const val = activeCategory.convert(num, fromUnit, u.id);
            return (
              <div key={u.id} className={styles.quickRefItem}>
                <span className={styles.quickRefLabel}>{u.label}</span>
                <span
                  className={styles.quickRefValue}
                  style={{ color: activeCategory.color }}
                >
                  {formatResult(val)} {u.symbol}
                </span>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className={styles.footer}>
        <p>
          ✦ UniConvert · Dibuat dengan <span style={{ color: "#f43f5e" }}>♥</span> menggunakan Next.js · Semua konversi bersifat
          <strong> statis &amp; offline</strong>
        </p>
      </footer>
    </div>
  );
}
