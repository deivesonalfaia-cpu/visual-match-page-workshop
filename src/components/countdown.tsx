import { useEffect, useState } from "react";
import { dailyOfferDeadline } from "@/config";

function remaining() {
  return Math.max(0, dailyOfferDeadline().getTime() - Date.now());
}
export function Countdown() {
  const [ms, setMs] = useState(remaining);
  useEffect(() => {
    const timer = window.setInterval(() => setMs(remaining()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  const total = Math.floor(ms / 1000);
  const hours = String(Math.floor(total / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((total % 3600) / 60)).padStart(2, "0");
  const seconds = String(total % 60).padStart(2, "0");
  return <div className="countdown" aria-live="off"><span>A oferta de hoje termina em</span><strong>{hours}:{minutes}:{seconds}</strong></div>;
}