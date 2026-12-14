"use client";

// 캘린더는 '오늘' 날짜에 의존하므로 서버에서 미리 그리지 않고 브라우저에서만 렌더링한다.
import dynamic from "next/dynamic";

const DemoCalendar = dynamic(() => import("./DemoCalendar"), {
  ssr: false,
  loading: () => <p className="text-sm text-zinc-500">캘린더 불러오는 중…</p>,
});

export default DemoCalendar;
