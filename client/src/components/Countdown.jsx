import { useEffect, useState } from "react";
import "./Countdown.css";   // optional (agar separate CSS rakhna hai)

export default function Countdown() {
  const calculateTimeLeft = () => {
    const eventDate = new Date("March 23, 2026 09:00:00").getTime();
    const now = new Date().getTime();
    const difference = eventDate - now;

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="countdown-section">
      <div className="countdown-container">
        <div className="countdown-left">
          <h2>POWERING THE NEXT GENERATION OF INNOVATORS</h2>
          <p>Step into the world of technology and creativity</p>
        </div>

        <div className="countdown-right">
  <div className="time-group">
    <div className="number">{timeLeft.days}</div>
    <div className="label">DAYS</div>
  </div>

  <div className="separator">:</div>

  <div className="time-group">
    <div className="number">{timeLeft.hours}</div>
    <div className="label">HOURS</div>
  </div>

  <div className="separator">:</div>

  <div className="time-group">
    <div className="number">{timeLeft.minutes}</div>
    <div className="label">MINS</div>
  </div>

  <div className="separator">:</div>

  <div className="time-group">
    <div className="number">{timeLeft.seconds}</div>
    <div className="label">SECS</div>
  </div>
</div>
      </div>
    </section>
  );
}