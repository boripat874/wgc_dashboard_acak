import { Context } from 'hono';
import { getPool } from '@/lib/db';

import knexfile from '@/lib/configKnex.ts';
import { convertTotimestamp } from '@/controller/funtion.js';


// interface acidrecieved {
//     result: string;
//     id?: number;
//     // ... other properties
// }

import knex from 'knex';
// import knexfile from '../../knexfile';

const db = knex(knexfile.development);

const timeout = 5000; // กำหนดค่า timeout (หน่วยมิลลิวินาที)

// acid recieved
export const acidrecieved = async (c) => {

  const timeoutPromise = new Promise((_, reject) => {
    setTimeout(() => reject(new Error("Request timed out")), timeout);
  });

  const acidrecievedDataListLogic = new Promise(async (resolve, reject) => {
    try {
      // ใส่ logic การทำงานของคุณตรงนี้
      // เช่น การเรียกดูข้อมูลจากฐานข้อมูล
      const timestamp = await convertTotimestamp(c.req.query()); // แปลง timestamp
      // const period = await c.req.query();
      // console.log(timestamp);

      const result = await db('acidrecieved')
        .select('*')
        .where('created', '>=', timestamp.startTimestamp)
        .where('created', '<', timestamp.endTimestamp)
        .orderBy('created', 'asc');

      // console.log(result);

      resolve({ 
        total: result.length,
        result: result 
      });

    } catch (error) {
      reject(error);
    }
  });

  try {
    const result = await Promise.race([acidrecievedDataListLogic, timeoutPromise]);
    
    return c.json(result);

  } catch (error) {
    if (error instanceof Error && error.message === "Request timed out") {
      // ส่ง status 402 หรือตามที่ต้องการกลับไป
      return c.json({ message: "Request timed out" }, 402);
    } else {
      // จัดการกับ error อื่นๆ
      console.error("An unexpected error occurred:", error);
      return c.json({ message: "Internal Server Error" }, 500);
    }
  }
};

// acid Mixed
export const acidmixed = async (c) => {

  const timeoutPromise = new Promise((_, reject) => {
    setTimeout(() => reject(new Error("Request timed out")), timeout);
  });

  const acidmixedDataListLogic = new Promise(async (resolve, reject) => {
    try {
      // ใส่ logic การทำงานของคุณตรงนี้
      // เช่น การเรียกดูข้อมูลจากฐานข้อมูล
      const timestamp = await convertTotimestamp(c.req.query()); // แปลง timestamp
      // const period = await c.req.query();
      // console.log(timestamp);

      const result = await db('alkalimix')
        .select('*')
        .where('created', '>=', timestamp.startTimestamp)
        .where('created', '<', timestamp.endTimestamp)
        .orderBy('created', 'asc');

      // console.log(result);

      resolve({ 
        total: result.length,
        result: result 
      });

    } catch (error) {
      reject(error);
    }
  });

  try {
    const result = await Promise.race([acidmixedDataListLogic, timeoutPromise]);
    
    return c.json(result);

  } catch (error) {
    if (error instanceof Error && error.message === "Request timed out") {
      // ส่ง status 402 หรือตามที่ต้องการกลับไป
      return c.json({ message: "Request timed out" }, 402);
    } else {
      // จัดการกับ error อื่นๆ
      console.error("An unexpected error occurred:", error);
      return c.json({ message: "Internal Server Error" }, 500);
    }
  }
};

// acid Consumed
export const acidconsumed = async (c) => {
  const timeoutPromise = new Promise((_, reject) => {
    setTimeout(() => reject(new Error("Request timed out")), timeout);
  });

  const acidconsumedDataListLogic = new Promise(async (resolve, reject) => {
    try {
      // ใส่ logic การทำงานของคุณตรงนี้
      // เช่น การเรียกดูข้อมูลจากฐานข้อมูล
      const timestamp = await convertTotimestamp(c.req.query()); // แปลง timestamp
      // const plant = c.req.query('plant') || 'PD1';
      // const period = await c.req.query();
      // console.log(timestamp);

      const result = await db('acidconsumedtotal')
        .select('*')
        // .where(db.raw('CAST(plant AS NVARCHAR(MAX)) = ?', [plant]))
        .andWhere('created', '>=', timestamp.startTimestamp)
        .andWhere('created', '<', timestamp.endTimestamp)
        .orderBy('created', 'asc');

      // console.log(result);

      resolve({ 
        total: result.length,
        result: result 
      });

    } catch (error) {
      reject(error);
    }
  });

  try {
    const result = await Promise.race([acidconsumedDataListLogic, timeoutPromise]);
    
    return c.json(result);

  } catch (error) {
    if (error instanceof Error && error.message === "Request timed out") {
      // ส่ง status 402 หรือตามที่ต้องการกลับไป
      return c.json({ message: "Request timed out" }, 402);
    } else {
      // จัดการกับ error อื่นๆ
      console.error("An unexpected error occurred:", error);
      return c.json({ message: "Internal Server Error" }, 500);
    }
  }
};

// Report HCI Received
export const reporthcirecieved = async (c) => {

  const timeoutPromise = new Promise((_, reject) => {
    setTimeout(() => reject(new Error("Request timed out")), timeout);
  });

  const reportnaohrecievedDataListLogic = new Promise(async (resolve, reject) => {
    try {
      // ใส่ logic การทำงานของคุณตรงนี้
      // เช่น การเรียกดูข้อมูลจากฐานข้อมูล
      const timestamp = await convertTotimestamp(c.req.query()); // แปลง timestamp

      const tank = c.req.query('tank') || 'tank1+tank2';
      const unit = c.req.query('unit') || 'Liter';
      const aggregation = c.req.query('aggregation') || 'perday';

      // const period = await c.req.query();
      // console.log(timestamp);
      const dbTableRecieved = 'acidrecieved';

      var tableRecievedT1 = "volume_T1_Kg";
      var tableRecievedT2 = "volume_T2_Kg";

      // Liter
      if(unit == 'Liter'){

        tableRecievedT1 = "volume_T1_Kg";
        tableRecievedT2 = "volume_T2_Kg";

      }else if(unit == 'kg'){

        tableRecievedT1 = "volume_T1_Kg";
        tableRecievedT2 = "volume_T2_Kg";

      }else if(unit == 'm3'){

        tableRecievedT1 = "volume_T1_m3";
        tableRecievedT2 = "volume_T2_m3";
      }

      // console.log("tableRecievedT1 -->",tableRecievedT1);
      // console.log("tableRecievedT2 -->",tableRecievedT2);



      const sqlServerEpoch_recieved = "FORMAT(DATEADD(SECOND, [start_time], '1970-01-01'), 'yyyy-MM-dd')";

      var dbtata = [];

      if(aggregation == 'perday'){

        dbtata = await db(dbTableRecieved)
        .select(
            // 1. Extract the date for grouping and aliasing it as 'date'
            db.raw(`CAST(${sqlServerEpoch_recieved} AS DATE) as date_time`),
            // 2. Calculate the total volume for tank 1 for the day
            db.raw(`SUM(${tableRecievedT1}) as tank1`),
            // 3. Calculate the total volume for tank 2 for the day
            db.raw(`SUM(${tableRecievedT2}) as tank2`)
        )
        .where('start_time', '>=', timestamp.startTimestamp)
        .andWhere('start_time', '<', timestamp.endTimestamp)
        .groupBy(db.raw(`CAST(${sqlServerEpoch_recieved} AS DATE)`)) 
        .orderBy('date_time', 'asc');

      }else{

        dbtata = await db(dbTableRecieved)
        .select(
          // 1. Extract the date for grouping and aliasing it as 'date'
          db.raw(`CAST(${sqlServerEpoch_recieved} AS DATE) as date_time`),
          `start_time`,
          `end_time`,
          `${tableRecievedT1} as tank1`,
          `${tableRecievedT2} as tank2`,
      )
        .where('start_time', '>=', timestamp.startTimestamp)
        .andWhere('start_time', '<', timestamp.endTimestamp)
        .orderBy('date_time', 'asc');

      }
      // console.log(result);

      const result = dbtata.map((item) => {

        item.tank1 = Number(item.tank1).toFixed(2);
        item.tank2 = Number(item.tank2).toFixed(2);

        item.date_time = format(item.date_time, 'yyyy-MM-dd');

        if (aggregation == 'perday') {

          item.start_time = "00:00";
          item.end_time = "23:59";
        }else{
          item.start_time = format(item.start_time*1000, 'HH:mm');
          item.end_time = format(item.end_time*1000, 'HH:mm');
        }

        return {
          ...item
        }
      })

      // console.log(result);

      resolve({ 
        total: result.length,
        result: result 
        // message: 'Hello, Smart Automation Thailand!',
      });

    } catch (error) {
      reject(error);
    }
  });

  try {
    const result = await Promise.race([reportnaohrecievedDataListLogic, timeoutPromise]);
    
    return c.json(result);

  } catch (error) {
    if (error instanceof Error && error.message === "Request timed out") {
      // ส่ง status 402 หรือตามที่ต้องการกลับไป
      return c.json({ message: "Request timed out" }, 402);
    } else {
      // จัดการกับ error อื่นๆ
      console.error("An unexpected error occurred:", error);
      return c.json({ message: "Internal Server Error" }, 500);
    }
  }
}