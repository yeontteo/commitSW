// Supabase 연결 테스트. 테이블이 없어도 URL과 두 키가 맞는지 확인할 수 있다.
// 응답에는 성공 여부만 담고 키 값은 절대 내보내지 않는다.
import { connection } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";
import { supabasePublishableKey, supabaseUrl } from "@/lib/supabase/env";

type Check = { ok: boolean; detail: string };

async function checkPublishableKey(): Promise<Check> {
  if (!supabaseUrl || !supabasePublishableKey) {
    return { ok: false, detail: "환경 변수 없음" };
  }
  try {
    const res = await fetch(`${supabaseUrl}/auth/v1/health`, {
      headers: { apikey: supabasePublishableKey },
      cache: "no-store",
    });
    return { ok: res.ok, detail: `HTTP ${res.status}` };
  } catch (e) {
    return { ok: false, detail: e instanceof Error ? e.message : "요청 실패" };
  }
}

async function checkSecretKey(): Promise<Check> {
  try {
    const { error } = await createAdminClient().auth.admin.listUsers({
      page: 1,
      perPage: 1,
    });
    return error
      ? { ok: false, detail: error.message }
      : { ok: true, detail: "관리자 API 응답 정상" };
  } catch (e) {
    return { ok: false, detail: e instanceof Error ? e.message : "요청 실패" };
  }
}

export async function GET() {
  // 요청마다 새로 확인한다 (빌드 시점에 결과가 고정되지 않도록).
  await connection();
  const [publishable, secret] = await Promise.all([
    checkPublishableKey(),
    checkSecretKey(),
  ]);
  const ok = publishable.ok && secret.ok;
  return Response.json({ ok, publishable, secret }, { status: ok ? 200 : 503 });
}
