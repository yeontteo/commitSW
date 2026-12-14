"use client";

import { useEffect, useState } from "react";

type Check = { ok: boolean; detail: string };
type Health = { ok: boolean; publishable: Check; secret: Check };

function Row({ label, check }: { label: string; check?: Check }) {
  const color = !check ? "bg-zinc-300" : check.ok ? "bg-green-500" : "bg-red-500";
  return (
    <li className="flex items-center gap-2">
      <span className={`inline-block h-2.5 w-2.5 rounded-full ${color}`} />
      <span className="font-medium">{label}</span>
      <span className="text-zinc-500">{check ? check.detail : "확인 중…"}</span>
    </li>
  );
}

export default function HealthStatus() {
  const [health, setHealth] = useState<Health | null>(null);

  useEffect(() => {
    fetch("/api/health", { cache: "no-store" })
      .then((r) => r.json())
      .then(setHealth)
      .catch(() =>
        setHealth({
          ok: false,
          publishable: { ok: false, detail: "API 호출 실패" },
          secret: { ok: false, detail: "API 호출 실패" },
        }),
      );
  }, []);

  return (
    <section className="rounded-lg border border-zinc-200 p-4 text-sm">
      <h2 className="mb-2 font-semibold">Supabase 연결 상태</h2>
      <ul className="space-y-1">
        <Row label="공개 키" check={health?.publishable} />
        <Row label="서버 비밀 키" check={health?.secret} />
      </ul>
    </section>
  );
}
