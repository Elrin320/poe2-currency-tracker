"use client";

import { useMemo, useState } from "react";
import { useI18n } from "@/lib/i18n/context";
import { useCurrencies } from "@/lib/hooks/useCurrencies";
import CurrencyIcon from "./CurrencyIcon";
import StatusBadge from "./StatusBadge";
import type { CurrencyRow } from "@/lib/currency-service";

function displayName(row: CurrencyRow, locale: string) {
  return locale === "fr" ? row.nameFr : row.nameEn;
}

export default function ConverterWidget({ initialFromId }: { initialFromId?: string }) {
  const { t, locale } = useI18n();
  const { data, loading } = useCurrencies();
  const rows = useMemo(() => data?.rows ?? [], [data]);

  const [fromId, setFromId] = useState<string | undefined>(initialFromId);
  const [toId, setToId] = useState<string | undefined>(undefined);
  const [amount, setAmount] = useState("1");
  const [copied, setCopied] = useState(false);

  const sorted = useMemo(
    () =>
      [...rows].sort((a, b) => (b.primaryValue ?? 0) - (a.primaryValue ?? 0)),
    [rows]
  );

  const fromRow = rows.find((r) => r.id === fromId) ?? sorted[0];
  const toRow = rows.find((r) => r.id === toId) ?? sorted[1];

  const rate = useMemo(() => {
    if (!fromRow?.primaryValue || !toRow?.primaryValue) return null;
    return fromRow.primaryValue / toRow.primaryValue;
  }, [fromRow, toRow]);

  const amountNum = Number(amount.replace(",", ".")) || 0;
  const total = rate !== null ? rate * amountNum : null;

  function swap() {
    setFromId(toRow?.id);
    setToId(fromRow?.id);
  }

  function copyRate() {
    if (rate === null) return;
    navigator.clipboard?.writeText(rate.toFixed(4)).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  }

  if (!loading && rows.length === 0) {
    return (
      <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-panel)] p-6 text-center text-[var(--text-muted)]">
        {t.exchange.noData}
        {data && (
          <div className="mt-3">
            <StatusBadge source={data.source} lastSyncedAt={data.lastSyncedAt} error={data.error} />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-panel)] p-5 space-y-5">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-end">
        <CurrencySelect
          label={t.exchange.from}
          rows={sorted}
          value={fromRow?.id}
          onChange={setFromId}
          locale={locale}
        />

        <button
          onClick={swap}
          title={t.exchange.swap}
          className="mb-1 mx-auto rounded-full border border-[var(--gold)] text-[var(--gold-bright)] h-10 w-10 flex items-center justify-center hover:bg-[var(--gold)] hover:text-black transition-colors"
        >
          ⇄
        </button>

        <CurrencySelect
          label={t.exchange.to}
          rows={sorted}
          value={toRow?.id}
          onChange={setToId}
          locale={locale}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs text-[var(--text-muted)] mb-1">{t.exchange.amount}</label>
          <div className="flex items-center gap-2 rounded border border-[var(--border)] bg-[var(--bg-panel-raised)] px-3 py-2">
            {fromRow && <CurrencyIcon src={fromRow.icon} alt={fromRow.nameEn} category={fromRow.category} size={24} />}
            <input
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              inputMode="decimal"
              className="bg-transparent outline-none w-full text-[var(--text)]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs text-[var(--text-muted)] mb-1">{t.exchange.total}</label>
          <div className="flex items-center gap-2 rounded border border-[var(--border)] bg-[var(--bg-panel-raised)] px-3 py-2">
            {toRow && <CurrencyIcon src={toRow.icon} alt={toRow.nameEn} category={toRow.category} size={24} />}
            <span className="text-[var(--gold-bright)] font-medium">
              {total !== null ? total.toLocaleString(locale === "fr" ? "fr-FR" : "en-US", { maximumFractionDigits: 4 }) : "—"}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm">
        <div className="text-[var(--text-muted)]">
          {t.exchange.rate}:{" "}
          <span className="text-[var(--text)]">
            {rate !== null
              ? `1 ${fromRow ? displayName(fromRow, locale) : ""} ≈ ${rate.toFixed(4)} ${
                  toRow ? displayName(toRow, locale) : ""
                }`
              : "—"}
          </span>
        </div>
        <button
          onClick={copyRate}
          disabled={rate === null}
          className="text-xs rounded border border-[var(--border)] px-2 py-1 text-[var(--text-muted)] hover:text-[var(--gold-bright)] hover:border-[var(--gold)] disabled:opacity-40"
        >
          {copied ? t.exchange.copied : t.exchange.copy}
        </button>
      </div>

      {data && (
        <StatusBadge source={data.source} lastSyncedAt={data.lastSyncedAt} error={data.error} />
      )}
    </div>
  );
}

function CurrencySelect({
  label,
  rows,
  value,
  onChange,
  locale,
}: {
  label: string;
  rows: CurrencyRow[];
  value?: string;
  onChange: (id: string) => void;
  locale: string;
}) {
  return (
    <div>
      <label className="block text-xs text-[var(--text-muted)] mb-1">{label}</label>
      <select
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded border border-[var(--border)] bg-[var(--bg-panel-raised)] px-3 py-2 text-[var(--text)] outline-none focus:border-[var(--gold)]"
      >
        {rows.map((r) => (
          <option key={r.id} value={r.id}>
            {displayName(r, locale)}
          </option>
        ))}
      </select>
    </div>
  );
}
