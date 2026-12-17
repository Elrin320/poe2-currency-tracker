"use client";

import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { useI18n } from "@/lib/i18n/context";

interface Point {
  t: string;
  v: number | null;
}

export default function PriceHistoryChart({
  league,
  currencyId,
}: {
  league: string;
  currencyId: string;
}) {
  const { t, locale } = useI18n();
  const [days, setDays] = useState(30);
  const [points, setPoints] = useState<Point[] | null>(null);

  useEffect(() => {
    if (!league) return;
    let cancelled = false;
    fetch(`/api/history?league=${encodeURIComponent(league)}&id=${encodeURIComponent(currencyId)}&days=${days}`)
      .then((r) => r.json())
      .then((json) => {
        if (!cancelled) setPoints(json.points ?? []);
      })
      .catch(() => {
        if (!cancelled) setPoints([]);
      });
    return () => {
      cancelled = true;
    };
  }, [league, currencyId, days]);

  const data = (points ?? [])
    .filter((p) => p.v !== null)
    .map((p) => ({
      time: new Date(p.t).toLocaleDateString(locale === "fr" ? "fr-FR" : "en-US", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      }),
      value: p.v as number,
    }));

  return (
    <div className="rounded-lg border border-[var(--border)] bg-[var(--bg-panel)] p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display text-[var(--gold-bright)]">{t.history.title}</h3>
        <div className="flex gap-1 text-xs">
          {[
            { label: t.history.day, value: 1 },
            { label: t.history.week, value: 7 },
            { label: t.history.month, value: 30 },
          ].map((opt) => (
            <button
              key={opt.value}
              onClick={() => setDays(opt.value)}
              className={`px-2 py-1 rounded border ${
                days === opt.value
                  ? "border-[var(--gold)] text-[var(--gold-bright)]"
                  : "border-[var(--border)] text-[var(--text-muted)]"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {data.length < 2 ? (
        <p className="text-sm text-[var(--text-muted)] py-10 text-center">{t.history.noHistory}</p>
      ) : (
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={data}>
            <CartesianGrid stroke="#2d2b26" strokeDasharray="3 3" />
            <XAxis dataKey="time" stroke="#9a958a" fontSize={11} tickLine={false} />
            <YAxis stroke="#9a958a" fontSize={11} tickLine={false} width={50} />
            <Tooltip
              contentStyle={{
                background: "#1d1d22",
                border: "1px solid #2d2b26",
                borderRadius: 6,
                color: "#e9e6df",
              }}
            />
            <Line type="monotone" dataKey="value" stroke="#c9a227" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
