import { Context } from 'hono';
import { getPool } from '@/lib/db';

import knexfile from '@/lib/configKnex.ts';
import { convertTotimestamp } from '@/controller/funtion.js';

// interface alkalirecieved {
//     result: string;
//     id?: number;
//     // ... other properties
// }

import knex from 'knex';
import { map } from 'mssql';
import { it } from 'node:test';
import { format } from 'date-fns';
// import knexfile from '../../knexfile';

const db = knex(knexfile.development);

const timeout = 5000; // กำหนดค่า timeout (หน่วยมิลลิวินาที)

function mergeAndPivotDataByDateTime(recieved, mixer, store, consumed) {
    // 1. Create Maps for efficient O(1) lookup

    // Create a standardized function to ensure consistent key format
    const standardizeDateKey = (dateValue) => {
        // If the date is a JS Date object, convert it to an ISO string and slice it.
        // If it's already a string, trim any potential time components.
        if (dateValue instanceof Date) {
            // Converts to 'YYYY-MM-DD'
            return dateValue.toISOString().slice(0, 10); 
        }
        // Assumes it's a string, takes the first 10 characters ('YYYY-MM-DD')
        return String(dateValue).slice(0, 10); 
    };

    const recievedMap = new Map();

    for (const item of recieved) {
      recievedMap.set(standardizeDateKey(item.date_time), item);
    }
    
    // Map for mixer data (tank3_1, tank3_2)
    const mixerMap = new Map();

    for (const item of mixer) {
      mixerMap.set(standardizeDateKey(item.date_time), item);
    }

    // Map for store data (tan4) - Renamed in the final object to avoid conflict
    const storeMap = new Map();

    for (const item of store) {
      // Store the item directly or a relevant subset
      storeMap.set(standardizeDateKey(item.date_time), item);
    }

    // Map for consumed data, transformed/pivoted
    const consumedPivotedMap = new Map();

    for (const item of consumed) {

      const dateTime = standardizeDateKey(item.date_time);
      // Create the new column name: tank4_PLANT_NAME

        var plantname = "";

        if (item.plant == "PD1") {

          plantname = "usepd1";

        } else if (item.plant == "PD2") {

          plantname = "usepd2";

        } else if (item.plant == "PD3") {

          plantname = "usepd3";

        }

        const plantKey = plantname;
        const plantValue = item.tank4;

        // console.log(dateTime, ">>",plantKey, ">>",plantValue);

        if (!consumedPivotedMap.has(dateTime)) {
          consumedPivotedMap.set(dateTime, {});
        }
        
        // Add the pivoted data to the map for the specific date
        // Use consumedPivotedMap.get(dateTime) to get the object for this date
        if(plantKey){
          consumedPivotedMap.get(dateTime)[plantKey] = plantValue;
        }
    }

    // สร้าง Master List (Unique Date Set) จากทุกแหล่งข้อมูล

    const allUniqueDateKeys = new Set();
    
    // รวมวันที่จาก recieved
    recieved.forEach(item => allUniqueDateKeys.add(standardizeDateKey(item.date_time)));
    
    // รวมวันที่จาก mixer (ถ้าซ้ำจะถูกตัดออกโดย Set)
    mixer.forEach(item => allUniqueDateKeys.add(standardizeDateKey(item.date_time)));
    
    // รวมวันที่จาก store
    store.forEach(item => allUniqueDateKeys.add(standardizeDateKey(item.date_time)));
    
    // รวมวันที่จาก consumed
    consumed.forEach(item => allUniqueDateKeys.add(standardizeDateKey(item.date_time)));
    
    // แปลง Set เป็น Array และจัดเรียงวันที่ (Ascending)
    const sortedMasterDateList = Array.from(allUniqueDateKeys).sort();


    // 2. Iterate through 'recieved' (the master date list) and merge all data
    const finalReportData = sortedMasterDateList.map(dateTimeKey  => {
        
        // Lookup corresponding data
        const recievedItem = recievedMap.get(dateTimeKey);
        const mixerItem = mixerMap.get(dateTimeKey);
        const storeItem = storeMap.get(dateTimeKey);
        const consumedData = consumedPivotedMap.get(dateTimeKey);

        // console.log("recievedItem >>",dateTimeKey);
        // console.log("mixerItem >>",mixerMap.get(dateTimeKey));
        // console.log("storeItem >>",storeMap.get(dateTimeKey));
        // console.log("consumedData >>",consumedPivotedMap.get(dateTimeKey));
        
        // 3. Combine all the data into the final object
        const mergedItem = {

            date_time: dateTimeKey,
            
            // recieved data (tank1, tank2)
            tank1: recievedItem ? recievedItem.tank1 : 0,
            tank2: recievedItem ? recievedItem.tank2 : 0,
            tank12: recievedItem ? (Number(recievedItem.tank1) + Number(recievedItem.tank2)).toFixed(2) : 0,
            
            // mixer data (tank3_1, tank3_2) - default to 0 if missing
            tank3: mixerItem ? (Number(mixerItem.tank3_1) + Number(mixerItem.tank3_2)).toFixed(2) : 0,
            tank3_1: mixerItem ? mixerItem.tank3_1 : 0,
            tank3_2: mixerItem ? mixerItem.tank3_2 : 0,
            
            // store data (tan4) - Renamed to tan4_store for clarity
            tank4: storeItem ? storeItem.tank4 : 0,

            // consumed data: Spread the pivoted columns (e.g., tank4_PD1, tank4_PD2, etc.)
            usepd1: consumedData ? consumedData.usepd1 : 0,
            usepd2: consumedData ? consumedData.usepd2 : 0,
            usepd3: consumedData ? consumedData.usepd3 : 0,
        };

        return mergedItem;
    });

    return finalReportData;
}

// Dashboard Alkali recieved
export const alkalirecieved = async (c) => {

  const timeoutPromise = new Promise((_, reject) => {
    setTimeout(() => reject(new Error("Request timed out")), timeout);
  });

  const alkalirecievedDataListLogic = new Promise(async (resolve, reject) => {
    try {
      // ใส่ logic การทำงานของคุณตรงนี้
      // เช่น การเรียกดูข้อมูลจากฐานข้อมูล
      const timestamp = await convertTotimestamp(c.req.query()); // แปลง timestamp
      // const period = await c.req.query();
      // console.log(timestamp);

      const result = await db('alkalirecieved')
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
    const result = await Promise.race([alkalirecievedDataListLogic, timeoutPromise]);
    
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

// Dashboard Alkali Mixed
export const alkalimixed = async (c) => {

  const timeoutPromise = new Promise((_, reject) => {
    setTimeout(() => reject(new Error("Request timed out")), timeout);
  });

  const alkalimixedDataListLogic = new Promise(async (resolve, reject) => {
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
    const result = await Promise.race([alkalimixedDataListLogic, timeoutPromise]);
    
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

// Dashboard Alkali Consumed
export const alkaliconsumed = async (c) => {

  const timeoutPromise = new Promise((_, reject) => {
    setTimeout(() => reject(new Error("Request timed out")), timeout);
  });

  const alkaliconsumedDataListLogic = new Promise(async (resolve, reject) => {
    try {
      // ใส่ logic การทำงานของคุณตรงนี้
      // เช่น การเรียกดูข้อมูลจากฐานข้อมูล
      const timestamp = await convertTotimestamp(c.req.query()); // แปลง timestamp
      // const plant = c.req.query('plant') || 'PD1';
      // const period = await c.req.query();
      // console.log(timestamp);

      const result = await db('alkaliconsumedtotal')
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
    const result = await Promise.race([alkaliconsumedDataListLogic, timeoutPromise]);
    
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

// Reprot NaOH or HCI
export const reportall = async (c) => {

  const timeoutPromise = new Promise((_, reject) => {
    setTimeout(() => reject(new Error("Request timed out")), timeout);
  });

  const reportallDataListLogic = new Promise(async (resolve, reject) => {

    try {
      // ใส่ logic การทำงานของคุณตรงนี้
      // เช่น การเรียกดูข้อมูลจากฐานข้อมูล
      
      const plant = c.req.query('plant') || 'Alkaline';
      const unit = c.req.query('unit') || 'Liter';
      
      const timestamp = await convertTotimestamp(c.req.query()); // แปลง timestamp

      // console.log("Date Start", c.req.query("date_start"));
      // console.log("Date End", c.req.query("date_end"));

      // console.log("query", c.req.query());


      // console.log(timestamp);


      // const period = await c.req.query();
      // console.log(timestamp);
      var dbTablerecievedSD = '';
      var dbTableRecieved = '';
      var dbTableMixer = '';
      var dbTableStore = '';
      var dbTableConsumed = '';

      var dbTablePlant = '';

      if(plant == 'Alkaline'){

        dbTablePlant = 'alkali';

      }else{

        dbTablePlant = 'acid';
      }

      var tableRecievedT1 = "volume_T1_Kg";
      var tableRecievedT2 = "volume_T2_Kg";
      var tableMixerRO = "RO_total";
      var tableMixer = dbTablePlant+"_Total";
      var tableStore = "volume_Kg";
      var tableConsumed = "volume_total";

      // Liter
      if(unit == 'Liter'){

        dbTableRecieved = dbTablePlant+'recieved';
        // dbTableMixer = dbTablePlant+'mixtotal';
        // dbTableStore = dbTablePlant+'store';
        // dbTableConsumed = dbTablePlant+'consumedtotal';

        tableRecievedT1 = "volume_T1_Kg";
        tableRecievedT2 = "volume_T1_Kg";
        tableMixerRO = "RO_total";
        tableMixer = dbTablePlant+"_Total";
        tableStore = "volume_Kg";
        tableConsumed = "volume_total";

      }else if(unit == 'kg'){

        dbTableRecieved = dbTablePlant+'recieved';
        dbTableMixer = dbTablePlant+'mixtotal';
        dbTableStore = dbTablePlant+'store';
        dbTableConsumed = dbTablePlant+'consumedtotal';

        tableRecievedT1 = "volume_T1_Kg";
        tableRecievedT2 = "volume_T1_Kg";
        tableMixerRO = "RO_total";
        tableMixer = dbTablePlant+"_Total";
        tableStore = "volume_Kg";
        tableConsumed = "volume_total";

      }else if(unit == 'm3'){

        dbTableRecieved = dbTablePlant+'recieved';
        dbTableMixer = dbTablePlant+'mixtotal';
        dbTableStore = dbTablePlant+'store';
        dbTableConsumed = dbTablePlant+'consumedtotal';

        tableRecievedT1 = "volume_T1_m3";
        tableRecievedT2 = "volume_T1_m3";
        tableMixerRO = "RO_total";
        tableMixer = dbTablePlant+"_Total";
        tableStore = "volume_m3";
        tableConsumed = "volume_total";
      }

      // console.log("timestamp -->",timestamp);

      const sqlServerEpoch_recieved = "FORMAT(DATEADD(SECOND, [start_time], '1970-01-01'), 'yyyy-MM-dd')";

      // ทุกหน่วยใช้ตัวนี้หมด
      const recieved = await db(dbTableRecieved)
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

      const resultRecieved = recieved.map((item) => {

        item.tank1 = Number(item.tank1).toFixed(2);
        item.tank2 = Number(item.tank2).toFixed(2);

        return {
          ...item
        }
      })
      // console.log("resultRecieved -->",resultRecieved);

      // const  mixer = [];
      // const  consumed = [];

      const sqlServerEpoch_mixer = "FORMAT(DATEADD(SECOND, [date_time], '1970-01-01'), 'yyyy-MM-dd')";

     const mixer = await db(dbTableMixer)
        .select(
          // 1. Extract the date for grouping and aliasing it as 'date'
          db.raw(`CAST(${sqlServerEpoch_mixer} AS DATE) as date_time`),
          // 2. Calculate the total volume for tank 1 for the day
          db.raw(`SUM(${tableMixerRO}) as tank3_1`),
          // 3. Calculate the total volume for tank 2 for the day
          db.raw(`SUM(${tableMixer}) as tank3_2`)
        )
        .where('date_time', '>=', timestamp.startTimestamp)
        .andWhere('date_time', '<', timestamp.endTimestamp)
        .groupBy(db.raw(`CAST(${sqlServerEpoch_mixer} AS DATE)`)) 
        .orderBy('date_time', 'asc');

      // console.log("mixer -->",mixer);
      
      const resultMixer = mixer.map((item) => {

        if(unit == 'm3'){
          item.tank3_1 = item.tank3_1*0.001;
          item.tank3_2 = item.tank3_2*0.001;
        }

          item.tank3_1 = Number(item.tank3_1).toFixed(2);
          item.tank3_2 = Number(item.tank3_2).toFixed(2);

        return {
          ...item
        }
      })

      // console.log("resultMixer -->",resultMixer);
 
      // console.log("mixer -->",mixer);

      const sqlServerEpoch_store = "FORMAT(DATEADD(SECOND, [start_time], '1970-01-01'), 'yyyy-MM-dd')";

      const store = await db(dbTableStore)

        .select(
            // 1. Extract the date for grouping and aliasing it as 'date'
            db.raw(`CAST(${sqlServerEpoch_store} AS DATE) as date_time`),
            // 2. Calculate the total volume for tank 4 for the day
            db.raw(`SUM(${tableStore}) as tank4`),
        )
        .where('start_time', '>=', timestamp.startTimestamp)
        .andWhere('start_time', '<', timestamp.endTimestamp)
        .groupBy(db.raw(`CAST(${sqlServerEpoch_store} AS DATE)`)) 
        .orderBy('date_time', 'asc');


      const resultStore = store.map((item) => {

        item.tank4 = Number(item.tank4).toFixed(2);

        return {
          ...item
        }
      })

      // console.log("store -->",store);
      
      
      const sqlServerEpoch_consumed = "FORMAT(DATEADD(SECOND, [date_time], '1970-01-01'), 'yyyy-MM-dd')";

      const consumed = await db(dbTableConsumed)
       .select(
        // ... other selects
        db.raw(`CAST(${sqlServerEpoch_consumed} AS DATE) as date_time`),
        db.raw('CAST(plant AS NVARCHAR(100)) AS plant'),
        db.raw(`SUM(${tableConsumed}) as tank4`)
       )
       .where('date_time', '>=', timestamp.startTimestamp)
       .andWhere('date_time', '<', timestamp.endTimestamp)
       .groupBy(
        db.raw(`CAST(${sqlServerEpoch_consumed} AS DATE) , CAST(plant AS NVARCHAR(100))`),
        // db.raw('plant')
       ) 
       .orderBy('date_time', 'asc');

       const resultConsumed = consumed.map((item) => {

         if(unit == 'm3'){
          item.tank4 = item.tank4*0.001;
         }
          
          item.tank4 = Number(item.tank4).toFixed(2);
        return {
          ...item
        }
      })
      

      // console.log("consumed -->",consumed);


      const finalReport = mergeAndPivotDataByDateTime(resultRecieved, resultMixer, resultStore, resultConsumed);

      // console.log("Final Report Data -->", finalReport);

      // const resultData = async() =>{

        
      // };

      resolve({ 
        total: finalReport.length,
        result: finalReport 
        // message: 'Hello, Smart Automation Thailand!',
      });

    } catch (error) {
      reject(error);
    }

  });

  try {
    const result = await Promise.race([reportallDataListLogic, timeoutPromise]);
    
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

// Report NaOH Received
export const reportnaohrecieved = async (c) => {

  const timeoutPromise = new Promise((_, reject) => {
    setTimeout(() => reject(new Error("Request timed out")), timeout);
  });

  const reportnaohrecievedDataListLogic = new Promise(async (resolve, reject) => {
    try {
      // ใส่ logic การทำงานของคุณตรงนี้
      // เช่น การเรียกดูข้อมูลจากฐานข้อมูล
      const timestamp = await convertTotimestamp(c.req.query()); // แปลง timestamp

      const tank = c.req.query('tank') || '12';
      const unit = c.req.query('unit') || 'Liter';
      const aggregation = c.req.query('aggregation') || 'perday';

      // const period = await c.req.query();
      // console.log(timestamp);
      const dbTableRecieved = 'alkalirecieved';
      const dbTablerecievedSD = 'alkalirecievedSD';

      var tableRecievedT1 = "volume_T1_Kg";
      var tableRecievedT2 = "volume_T2_Kg";

      var before_tableRecievedT1 = "before_volume_T1_Kg";
      var before_tableRecievedT2 = "before_volume_T2_Kg";

      // Liter
      if(unit == 'Liter'){

        tableRecievedT1 = "volume_T1_Kg";
        tableRecievedT2 = "volume_T2_Kg";

        before_tableRecievedT1 = "before_volume_T1_Kg";
        before_tableRecievedT2 = "before_volume_T2_Kg";

      }else if(unit == 'kg'){

        tableRecievedT1 = "volume_T1_Kg";
        tableRecievedT2 = "volume_T2_Kg";

        before_tableRecievedT1 = "before_volume_T1_Kg";
        before_tableRecievedT2 = "before_volume_T2_Kg";

      }else if(unit == 'm3'){

        tableRecievedT1 = "volume_T1_m3";
        tableRecievedT2 = "volume_T2_m3";

        before_tableRecievedT1 = "before_volume_T1_m3";
        before_tableRecievedT2 = "before_volume_T2_m3";
      }

      // console.log("tableRecievedT1 -->",tableRecievedT1);
      // console.log("tableRecievedT2 -->",tableRecievedT2);



      const sqlServerEpoch_recieved = "FORMAT(DATEADD(SECOND, [start_time], '1970-01-01'), 'yyyy-MM-dd')";

      var dbdata = [];

      if(aggregation == 'perday'){

        dbdata = await db(dbTableRecieved)
        .select(
            // 1. Extract the date for grouping and aliasing it as 'date'
            db.raw(`CAST(${sqlServerEpoch_recieved} AS DATE) as date_time`),
            // 2. Calculate the total volume for tank 1 for the day
            db.raw(`SUM(${tableRecievedT1}) as tank1`),
            db.raw(`SUM(${before_tableRecievedT1}) as before_tank1`),
            // 3. Calculate the total volume for tank 2 for the day
            db.raw(`SUM(${tableRecievedT2}) as tank2`),
            db.raw(`SUM(${before_tableRecievedT2}) as before_tank2`)

        )
        .where('start_time', '>=', timestamp.startTimestamp)
        .andWhere('start_time', '<', timestamp.endTimestamp)
        .groupBy(db.raw(`CAST(${sqlServerEpoch_recieved} AS DATE)`)) 
        .orderBy('date_time', 'asc');

      }else{

        dbdata = await db(dbTableRecieved)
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

      const result = dbdata.map(async (item) => {

      const sqlServerEpoch_recievedSD = "FORMAT(DATEADD(SECOND, [created], '1970-01-01'), 'yyyy-MM-dd')";

        
        // {
        //     "start_timeDisplay": "2026-01-26",
        //     "end_timeDisplay": "2026-02-01",
        //     "total": 1,
        //     "result": [
        //         {
        //             "date_time": "2026-01-27",
        //             "start_time": "21:51",
        //             "end_time": "22:32",
        //             "tank1": 7234.848,
        //             "tank2": 7236.428,
        //             "before_volume_T1": 9607.459,
        //             "before_volume_T2": 9530.912,
        //             "Before_Fill": 9606.659000000001,
        //             "After_Fill": 16840.707000000002,
        //             "Error_Fill": 0,
        //             "result_Before_Fill": 9607.459,
        //             "result_After_Fill": 16842.307,
        //             "result_Error_Fill": 0,
        //             "System_Data_Fill": 0,
        //             "System_Data_Density": 1
        //         }
        //     ]
        // }

        
        
        let System_Data_Fill = 0;
        let System_Data_Density = 1;

        await db(dbTablerecievedSD)
          .select("*", db.raw(`CAST(${sqlServerEpoch_recievedSD} AS DATE) as created_date`))
          .where('created_date', '=', item.date_time)
          .then((rows) => {

            if(rows.length > 0){
              System_Data_Fill = rows[0].System_Data_Fill || 0;
              System_Data_Density = rows[0].System_Data_Density || 1;
            }

          })
          
          const before_tank1 = Number(item.before_tank1) || 0;
          const before_tank2 = Number(item.before_tank2) || 0;

          const tank1 = Number(item.tank1) || 0;
          const tank2 = Number(item.tank2) || 0;

          if(unit == 'kg'){
            

            if (tank == "12") {

              item.Before_Fill = (before_tank1 + before_tank2);
              item.After_Fill = ((before_tank1 + tank1) + (before_tank2 + tank2));

              item.Error_Fill = System_Data_Fill - (tank1 + tank2);

              item.result_Before_Fill = ((before_tank1*System_Data_Density) + (before_tank2*System_Data_Density));
              item.result_After_Fill = (((before_tank1*System_Data_Density) + (tank1*System_Data_Density)) + (before_tank2*System_Data_Density + (tank2*System_Data_Density)));

              item.result_Error_Fill = System_Data_Fill - ((tank1*System_Data_Density) + (tank2*System_Data_Density));

            }else if (tank == "1"){

              item.Before_Fill = ((before_tank1));
              item.After_Fill = ((before_tank1 + (tank1)));

              item.Error_Fill = 0;

              item.result_Before_Fill = ((before_tank1*System_Data_Density));
              item.result_After_Fill = (before_tank1*System_Data_Density + (tank1*System_Data_Density));

              item.result_Error_Fill = 0;

            }else if (tank == "2"){

              item.Before_Fill = ((before_tank2));
              item.After_Fill = ((before_tank2) + (tank2));

              item.Error_Fill = 0;

              item.result_Before_Fill = ((before_tank2*System_Data_Density));
              item.result_After_Fill = (before_tank2*System_Data_Density + (tank2*System_Data_Density));

              item.result_Error_Fill = 0;

            }

          }else if(unit == 'Liter'){


            if (tank == "12") {

              item.Before_Fill = ((before_tank1+0.8) + (before_tank2+0.8));
              item.After_Fill = (((before_tank1+0.8) + (tank1+0.8)) + ((before_tank2+0.8) + (tank2+0.8)));

              item.Error_Fill = System_Data_Fill - ((tank1+0.8) + (tank2+0.8));

              item.result_Before_Fill = ((before_tank1+0.8) + (before_tank2+0.8));
              item.result_After_Fill = (((before_tank1+0.8) + (tank1+0.8)) + ((before_tank2+0.8) + (tank2+0.8)));

              item.result_Error_Fill = System_Data_Fill - ((tank1+0.8) + (tank2+0.8));
              
            }else if (tank == "1"){

              item.Before_Fill = ((before_tank1+0.8));
              item.After_Fill = (((before_tank1+0.8) + (tank1+0.8)));

              item.Error_Fill = 0;

              item.result_Before_Fill = ((before_tank1+0.8));
              item.result_After_Fill = (((before_tank1+0.8) + (tank1+0.8)));

              item.result_Error_Fill = 0;
              
            }else if (tank == "2"){

              item.Before_Fill = ((before_tank2+0.8));
              item.After_Fill = ((before_tank2+0.8) + (tank2+0.8));

              item.Error_Fill = 0;

              item.result_Before_Fill = ((before_tank2+0.8));
              item.result_After_Fill = ((before_tank2+0.8) + (tank2+0.8));

              item.result_Error_Fill = 0;
              
            }


          }else if (unit == 'm3'){

            if (tank == "12") {

              item.Before_Fill = ((before_tank1) + (before_tank2));
              item.After_Fill = (((before_tank1) + (tank1)) + ((before_tank2) + (tank2)));

              item.Error_Fill = System_Data_Fill - ((tank1) + (tank2));

              item.result_Before_Fill = ((before_tank1) + (before_tank2));
              item.result_After_Fill = (((before_tank1) + (tank1)) + ((before_tank2) + (tank2)));

              item.result_Error_Fill = System_Data_Fill - ((tank1) + (tank2));
              
            }else if (tank == "1"){

              item.Before_Fill = ((before_tank1));
              item.After_Fill = (((before_tank1) + (tank1)));

              item.Error_Fill = 0;

              item.result_Before_Fill = ((before_tank1));
              item.result_After_Fill = (((before_tank1) + (tank1)));

              item.result_Error_Fill = 0;
              
            }else if (tank == "2"){

              item.Before_Fill = ((before_tank2));
              item.After_Fill = ((before_tank2) + (tank2));

              item.Error_Fill = 0;

              item.result_Before_Fill = ((before_tank2));
              item.result_After_Fill = ((before_tank2) + (tank2));

              item.result_Error_Fill = 0;
              
            }

          }
          

        item.date_time = format(item.date_time, 'yyyy-MM-dd');

        if (aggregation == 'perday') {

          item.start_time = "--:--";
          item.end_time = "--:--";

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