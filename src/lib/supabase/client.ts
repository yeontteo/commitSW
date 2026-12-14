// 브라우저(클라이언트 컴포넌트)용 Supabase 클라이언트. RLS가 적용되는 일반 사용자 권한으로만 동작한다.
import { createBrowserClient } from "@supabase/ssr";
import { assertSupabaseEnv, supabasePublishableKey, supabaseUrl } from "./env";

export function createClient() {
  assertSupabaseEnv();
  return createBrowserClient(supabaseUrl, supabasePublishableKey);
}
