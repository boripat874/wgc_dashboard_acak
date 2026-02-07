import { useState, useEffect } from 'react';

// Define the shape of the data returned by the hook
interface LiquidGaugeState {
  value: number;
}

export const useLiquidGauge = (): LiquidGaugeState => {
  const [value, setValue] = useState<number>(0);

  useEffect(() => {
    // This is where you would put your logic,
    // like fetching data from an API or setting up an interval.
    const interval = setInterval(() => {
      // Simulate a live update with a random value
      const newValue = Math.floor(Math.random() * 100);
      setValue(newValue);
    }, 3000); // Updates every 3 seconds

    // Cleanup function to clear the interval when the component unmounts
    return () => clearInterval(interval);
  }, []); // Empty dependency array means this effect runs only once on mount

  return { value };
};