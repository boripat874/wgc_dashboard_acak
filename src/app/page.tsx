
'use client';

import { useEffect, useState } from 'react';

type User = { id: number; name: string };

export default function Home() {

  const [users, setUsers] = useState<User[]>([]);
  const [hello, setHello] = useState<string>("");
  const [tank, setTank] = useState<number>(0);

  
  const fetchData = async () => {
    try {
      const [tankRes] = await Promise.all([
        // fetch('/api/users'),
        // fetch('/api/hello')
        fetch('/api/tank1')
      ]);

      if (!tankRes.ok) {
        console.error('Network response was not ok');
        return;
      }

      const tankData = await tankRes.json();
      // const usersData = await usersRes.json();

      // const helloData = await helloRes.json();

      setTank(tankData[0]?.LT_PV_m3_LT_101H || 0);
      // setHello(helloData.message);W
    } catch (error) {
      console.error("Failed to fetch data:", error);
    }
  };
  
  useEffect(() => {

    fetchData(); // Fetch immediately on mount
    // const intervalId = setInterval(fetchData, 3000); // Fetch every 3 seconds

    // return () => clearInterval(intervalId); // Cleanup on unmount
    
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <h1>{hello}</h1>
      <h1>Dashboard</h1>
      <section>
        <h2>{tank}</h2>
      </section>
    </div>
  );
}