"use client";
import { useEffect, useState } from "react";

export default function StatCounter({ endValue, duration = 1500, increment = 1, suffix = "" }: any) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const steps = endValue / increment;
    const stepTime = Math.max(Math.floor(duration / steps), 10);

    const timer = setInterval(() => {
      start += increment;
      if (start >= endValue) {
        start = endValue;
        clearInterval(timer);
      }
      setCount(parseFloat(start.toFixed(1))); // handles decimals like 99.9
    }, stepTime);

    return () => clearInterval(timer);
  }, [endValue, duration, increment]);

  return (
    <span>
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}
