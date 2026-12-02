"use client";
import { StatCount } from "@/components/stat-count";
import Image from "next/image";
import { useState } from "react";
import data from "@/data/home.json";

export function MarketTabs() {
  const [i, setI] = useState(0);
  const tab = data.market.tabs[i];
  return (
    <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_1.3fr]">
      <div>
        <div className="flex gap-3">
          {data.market.tabs.map((t, k) => (
            <button key={t.label} onClick={() => setI(k)}
              className={`rounded-full px-6 py-2 font-semibold transition ${k === i ? "btn-grad text-white" : "border border-brand text-brand"}`}>
              {t.label}
            </button>
          ))}
        </div>
        <div className="mt-6 flex flex-wrap gap-8">
          {tab.stats.map((s) => (
            <div key={s.label}>
              <div className="text-4xl font-bold text-brand"><StatCount key={s.value} value={s.value} /><span className="text-hot">{s.suffix}</span></div>
              <div className="mt-1 text-sm font-semibold">{s.label}</div>
            </div>
          ))}
        </div>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {tab.regions.map((r) => (
            <li key={r.name} className="rounded-xl border border-black/10 bg-white p-4">
              <h3 className="font-bold text-brand">{r.name}</h3>
              <p className="text-sm">{r.share}</p>
            </li>
          ))}
        </ul>
      </div>
      <Image src={tab.map} alt={`Bản đồ ${tab.label}`} width={900} height={600} className="h-auto w-full" />
    </div>
  );
}
