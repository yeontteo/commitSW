// 서버 컴포넌트·Route Handler·Server Action용 Supabase 클라이언트.
// 로그인 세션을 쿠키로 읽고 쓴다. 권한은 로그인한 사용자 기준(RLS 적용)이다.
import "server-only";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { assertSupabaseEnv, supabasePublishableKey, supabaseUrl } from "./env";

export async function createClient() {
  assertSupabaseEnv();
  const cookieStore = await cookies();

  return createServerClient(supabaseUrl, supabasePublishableKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options),
          );
        } catch {
          // 서버 컴포넌트에서는 쿠키를 쓸 수 없다. 세션 갱신은 Route Handler·Server Action에서 처리된다.
        }
      },
    },
  });
}
