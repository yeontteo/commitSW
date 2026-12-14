"use client";

// 1단계 설치 확인용 캘린더. 6단계(메인 캘린더)에서 실제 일정 데이터로 교체한다.
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/react/daygrid";
import timeGridPlugin from "@fullcalendar/react/timegrid";
import classicThemePlugin from "@fullcalendar/react/themes/classic";
import koLocale from "@fullcalendar/react/locales/ko";

import "@fullcalendar/react/skeleton.css";
import "@fullcalendar/react/themes/classic/theme.css";
import "@fullcalendar/react/themes/classic/palette.css";

export default function DemoCalendar() {
  return (
    <FullCalendar
      plugins={[dayGridPlugin, timeGridPlugin, classicThemePlugin]}
      locale={koLocale}
      initialView="dayGridMonth"
      headerToolbar={{
        start: "prev,next today",
        center: "title",
        end: "dayGridMonth,timeGridWeek",
      }}
      height="auto"
      events={[
        { title: "샘플 종일 일정", start: new Date(), allDay: true },
      ]}
    />
  );
}
