// 관리자(service role) 권한 Supabase 클라이언트. RLS를 무시하므로 서버에서만 사용한다.
// 학번 명단 대조, 가입 처리, 학번 → 이메일 조회에만 쓴다.
// "server-only" 때문에 클라이언트 컴포넌트에서 import하면 빌드가 실패한다.
import "server-only";
import { createClient } from "@supabase/supabase-js";
import { supabaseUrl } from "./env";

export function createAdminClient() {
  const secretKey = process.env.SUPABASE_SECRET_KEY;
  if (!supabaseUrl || !secretKey) {
    throw new Error(
      "NEXT_PUBLIC_SUPABASE_URL / SUPABASE_SECRET_KEY가 비어 있습니다. .env.local을 확인하세요.",
    );
  }
  return createClient(supabaseUrl, secretKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
