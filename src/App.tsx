import React, { useState } from "react";
import Header from "./components/Header";
import TopNav from "./components/TopNav";
import BottomNav from "./components/BottomNav";
import PagePlan from "./components/PagePlan";
import PageFlight from "./components/PageFlight";
import PageInsights from "./components/PageInsights";
import PageProfile from "./components/PageProfile";
import { Trip } from "./types";

export default function App() {
  const [activePage, setActivePage] = useState("flight");
  const [trip, setTrip] = useState<Trip | null>(null);

  // Profile settings
  const [useMela, setUseMela] = useState(true);
  const [bedTime, setBedTime] = useState("23:00");
  const [wakeTime, setWakeTime] = useState("07:00");

  return (
    <div className="pb-24">
      <Header setActivePage={setActivePage} />
      <TopNav activePage={activePage} setActivePage={setActivePage} />

      <main className="max-w-[440px] mx-auto px-3.5 py-4.5">
        {activePage === "plan" && (
          <PagePlan trip={trip} setActivePage={setActivePage} />
        )}
        {activePage === "flight" && (
          <PageFlight
            trip={trip}
            setTrip={setTrip}
            setActivePage={setActivePage}
            useMela={useMela}
            bedTime={bedTime}
            wakeTime={wakeTime}
          />
        )}
        {activePage === "insights" && <PageInsights trip={trip} />}
        {activePage === "settings" && (
          <PageProfile
            useMela={useMela}
            setUseMela={setUseMela}
            bedTime={bedTime}
            setBedTime={setBedTime}
            wakeTime={wakeTime}
            setWakeTime={setWakeTime}
          />
        )}
      </main>

      <BottomNav activePage={activePage} setActivePage={setActivePage} />
    </div>
  );
}
