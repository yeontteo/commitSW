import DemoCalendar from "@/components/DemoCalendarLoader";
import HealthStatus from "@/components/HealthStatus";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-6 p-4 sm:p-8">
      <header>
        <h1 className="text-2xl font-bold">commitSW</h1>
        <p className="text-sm text-zinc-500">
          혼자 들어도, 결석해도 공지는 놓치지 않는 소프트웨어학부 전용 공유 캘린더
        </p>
      </header>
      <HealthStatus />
      <DemoCalendar />
    </main>
  );
}
