// Supabase 접속 정보. NEXT_PUBLIC_ 값은 빌드 시 브라우저 코드에 들어가므로 공개돼도 되는 값만 둔다.
export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const supabasePublishableKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";

export function assertSupabaseEnv() {
  if (!supabaseUrl || !supabasePublishableKey) {
    throw new Error(
      "NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY가 비어 있습니다. .env.local을 확인하세요.",
    );
  }
}
