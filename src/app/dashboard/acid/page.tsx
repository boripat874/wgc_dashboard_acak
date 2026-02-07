'use client';
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,LabelList, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import Header from '@/components/common/Header';
import {  TankCardSummary,TankCard,MotorCard} from '@/components/card';
import { useEffect, useState, use } from 'react';
import {checkMode,checkStatusMotor} from '@/app/ModuleFuntion';
import useSWR from 'swr'
import { fetcher } from "@/utils/fetcher";
import { format } from 'date-fns';

import {
  ChartRecieve,
  ChartMix,
  ChartPieUsed,
  ChartlineUsed

} from "@/components/chart"

// Types
interface MetricCardData {
  title: string;
  value: string;
  bgColor: string;
  textColor: string;
}

interface ModeCardData {
  title: string;
  value: string;
  bgColor: string;
  textColor: string;
}

interface ChartDataPoint {
  name: string;
  value?: number;
  acid?: number;
  alkali?: number;
  ro?: number;
}

interface PieDataPoint {
  name: string;
  value: number;
  color: string;
}

interface Wgcacak {
    LT_PV_Kg_LT_101N: number;
    LT_PV_Kg_LT_102H: number;
    LT_PV_Kg_LT_102N: number;
    LT_PV_Kg_LT_301H: number;
    LT_PV_Kg_LT_301N: number;
    LT_PV_Kg_LT_401H: number;
    LT_PV_Kg_LT_401N: number;
    LT_PV_m3_LT_101H: number;
    LT_PV_m3_LT_101N: number;
    LT_PV_Kg_LT_101H: number;
    LT_PV_m3_LT_102N: number;
    LT_PV_m3_LT_102H: number;
    LT_PV_m3_LT_301H: number;
    LT_PV_m3_LT_301N: number;
    LT_PV_m3_LT_401H: number;
    LT_PV_m3_LT_401N: number;
    AAA_LT_101H_Output: number;
    AAA_LT_101N_Output: number;
    AAA_LT_102H_Output: number;
    AAA_LT_102N_Output: number;
    AAA_LT_301H_Output: number;
    AAA_LT_301N_Output: number;
    AAA_LT_401H_Output: number;
    AAA_LT_401N_Output: number;
    Auto_Mode_H: number;
    Auto_Mode_N: number;
    PB_Start_Auto_H: number;
    PB_Start_Auto_N: number;
    PB_Stop_Auto_H: number;
    PB_Stop_Auto_N: number;
    AAA_PU_401N_Run: number;
    AAA_PU_401H_Run: number;
    AAA_PU_402N_Run: number;
    AAA_PU_402H_Run: number;
    AAA_PU_403N_Run: number;
    AAA_PU_403H_Run: number;
    DI_AKA_PD01: number;
    DI_AKA_PD02: number;
    DI_AKA_PD03: number;
    DI_ACID_PD01: number;
    DI_ACID_PD02: number;
    DI_ACID_PD03: number;
    Tranfer_SP_Total_PD1_H: number;
    Tranfer_SP_Total_PD1_N: number;
    Tranfer_SP_Total_PD2_H: number;
    Tranfer_SP_Total_PD2_N: number;
    Tranfer_SP_Total_PD3_H: number;
    Tranfer_SP_Total_PD3_N: number;
    AAA_FT_401H_Total: number;
    AAA_FT_401N_Total: number;
    AAA_FT_402H_Total: number;
    AAA_FT_402N_Total: number;
    AAA_FT_403H_Total: number;
    AAA_FT_403N_Total: number;
    ACID_Timer_PD01_PV: number;
    ACID_Timer_PD01_SP: number;
    ACID_Timer_PD02_PV: number;
    ACID_Timer_PD02_SP: number;
    ACID_Timer_PD03_PV: number;
    ACID_Timer_PD03_SP: number;
    AKA_Timer_PD01_PV: number;
    AKA_Timer_PD01_SP: number;
    AKA_Timer_PD02_PV: number;
    AKA_Timer_PD02_SP: number;
    AKA_Timer_PD03_PV: number;
    AKA_Timer_PD03_SP: number;
    Rcipe_H_1: number;
    Rcipe_N_1: number;
}

const DashboardPage: React.FC = () => {

  const [wgcacak, setWgcacak] = useState<Wgcacak | null>(null);
  const [period, setPeriod] = useState<string>("today");
  const [date_start, setDate_start] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [date_end, setDate_end] = useState(format(new Date(), 'yyyy-MM-dd'));

  //   const [tank1, setTank1] = useState<number>(0)
  // const bgColorHeader = "bg-[#ED9832]";

  const bgColorHeader = "bg-[#B9792B]";
  const bgColorCard1 = "bg-[#FFFFFF]";
  const bgColorCard2 = "bg-[#FFFFFF]";
  const bgColorCard3 = "bg-[#FFFFFF]";
  const bgColorCard4 = "bg-[#FFFFFF]";
  const bgColorCard5 = "bg-[#FFFFFF]";
  const bgColorCard6 = "bg-[#FFFFFF]";
  const bgColorCard7 = "bg-[#FFFFFF]";
  const bgColorCard8 = "bg-[#FFFFFF]";
  const bgColorChartContainer = "bg-[#FFFFFF]";
  const bgColorChart = "#FFFFFF";

  const ColorHeader = "text-global-3";
  const ColorCard1 = "text-[#000000]";
  const ColorCard2 = "text-[#000000]";
  const ColorCard3 = "text-[#000000]";
  const ColorCard4 = "text-[#000000]";
  const ColorCard5 = "text-[#000000]";
  const ColorCard6 = "text-[#000000]";
  const ColorCard7 = "text-[#000000]";
  const ColorCard8 = "text-[#000000]";
  const ColorHeaderChart = "text-[#000000]";
  const ColorChart = "#000000";


  const chartColor1 = "#B9792B";
  const chartColor2 = "#0077c8";

  const chartColor3 = "#239BA7";
  const chartColor4 = "#60B813";
  const chartColor5 = "#E1AA36";

  const {data} = useSWR(`/api/wgcacak`, fetcher)

  const {data:Acidrecieved} = useSWR(`/api/acidrecieved?period=${period}&date_start=${date_start}&date_end=${date_end}`, fetcher)
  const {data:Acidmixed} = useSWR(`/api/acidmixed?period=${period}&date_start=${date_start}&date_end=${date_end}`, fetcher)

  useEffect(() => {
    if (data) {
      setWgcacak(data);
    }
  }, [data])

  // const fetchData = async () => {
  //   try {
  //     const [wgcRes] = await Promise.all([
  //       // fetch('/api/users'),
  //       // fetch('/api/hello')
  //       fetch('/api/wgcacak')
  //     ]);

  //     if (!wgcRes.ok) {
  //       console.error('Network response was not ok');
  //       return;
  //     }

  //     const wgcData = await wgcRes.json();
  //     // const usersData = await usersRes.json();

  //     // const helloData = await helloRes.json();

  //   //   setTank1(tankData?.LT_PV_m3_LT_101H || 0);
  //     // setHello(helloData.message);
  //     console.log(wgcData);
  //     setWgcacak(wgcData || null);
  //   } catch (error) {
  //     console.error("Failed to fetch data:", error);
  //   }
  // };
  
  // useEffect(() => {

  //   fetchData(); // Fetch immediately on mount
  //   const intervalId = setInterval(fetchData, 1000); // Fetch every 1 second

  //   return () => clearInterval(intervalId); // Cleanup on unmount
    
  // }, []);

  // Receive
  const [ReceiveData, setReceiveData] = useState<ChartDataPoint[]>([]);
  const [ReceiveTank1, setReceiveTank1] = useState<ChartDataPoint[]>([]);
  const [ReceiveTank2, setReceiveTank2] = useState<ChartDataPoint[]>([]);


  useEffect(() => {

    if (Acidrecieved) {

      setReceiveData(Acidrecieved.result.map((item: any) => ({
        name: format(Number(item.created) * 1000, 'yyyy-MM-dd HH:mm'),
        value: item.volume_T1_Kg + item.volume_T2_Kg,
      })));

      setReceiveTank1(Acidrecieved.result.map((item: any) => ({
        name: format(Number(item.created) * 1000, 'yyyy-MM-dd HH:mm'),
        value: item.volume_T1_Kg,
      })));

      setReceiveTank2(Acidrecieved.result.map((item: any) => ({
        name: format(Number(item.created) * 1000, 'yyyy-MM-dd HH:mm'),
        value: item.volume_T2_Kg,
      })));
    }

  }, [Acidrecieved]);

  // Mixed 
  const [acidRoMixData, setAcidRoMixData] = useState<ChartDataPoint[]>([]);

  useEffect(() => {

    if (Acidmixed) {
      setAcidRoMixData(Acidmixed.result.map((item: any) => ({
        name: format(Number(item.created) * 1000, 'yyyy-MM-dd HH:mm'),
        main_volume: item.main_volume,
        ro_volume: item.ro_volume,
      })));
    }

  }, [Acidmixed]);

  // Consumed
  const [acidPieData, setAcidPieData] = useState<PieDataPoint[]>([]);

  const {data:Acidconsumed} = useSWR(`/api/acidconsumed?plant=PD1&period=${period}&date_start=${date_start}&date_end=${date_end}`, fetcher);

  const [pd1AcidLineConsumedData, setPd1AcidLineConsumedData] = useState<ChartDataPoint[]>([]);
  const [pd2AcidLineConsumedData, setPd2AcidLineConsumedData] = useState<ChartDataPoint[]>([]);
  const [pd3AcidLineConsumedData, setPd3AcidLineConsumedData] = useState<ChartDataPoint[]>([]);

  

    useEffect(() => {
          // 1. เช็คก่อนเลยว่าข้อมูล Valid หรือไม่
          // ถ้าไม่มีข้อมูล หรือ result ว่างเปล่า ให้เคลียร์กราฟทันที
          if (!Acidconsumed || !Acidconsumed.result || Acidconsumed.result.length === 0) {
              setAcidPieData([]);
              setPd1AcidLineConsumedData([]);
              setPd2AcidLineConsumedData([]);
              setPd3AcidLineConsumedData([]);
              return; // จบการทำงานในรอบนี้
          }
    
          // --- ส่วนคำนวณ Pie Chart ---
          const lastResult = Acidconsumed.result[Acidconsumed.result.length - 1];
          
          // แปลงเป็น Number และกันไว้ว่าเป็น 0 ถ้าไม่มีค่า
          const pd1Volume = Number(lastResult.volumepd1_total) || 0;
          const pd2Volume = Number(lastResult.volumepd2_total) || 0;
          const pd3Volume = Number(lastResult.volumepd3_total) || 0;
    
          const sumVolume = pd1Volume + pd2Volume + pd3Volume;
    
          if (sumVolume > 0) {
              setAcidPieData([
                  { name: 'PD1', value: (100 * pd1Volume / sumVolume), color: `${chartColor3}` },
                  { name: 'PD2', value: (100 * pd2Volume / sumVolume), color: `${chartColor4}` },
                  { name: 'PD3', value: (100 * pd3Volume / sumVolume), color: `${chartColor5}` }
              ]);
          } else {
              // กรณีผลรวมเป็น 0 (หารด้วย 0 จะได้ NaN) ให้เคลียร์กราฟ
              setAcidPieData([]);
          }
    
          // --- ส่วนคำนวณ Line Chart (รวม Logic ได้เลย) ---
          // ใช้ map ครั้งเดียว หรือแยกตามเดิมก็ได้ แต่แบบนี้ clean กว่า
          const mapToChartData = (key: string) => Acidconsumed.result.map((item: any) => ({
              name: format(Number(item.created) * 1000, 'yyyy-MM-dd HH:mm'),
              value: item[key],
          }));
    
          setPd1AcidLineConsumedData(mapToChartData('volumepd1_total'));
          setPd2AcidLineConsumedData(mapToChartData('volumepd2_total'));
          setPd3AcidLineConsumedData(mapToChartData('volumepd3_total'));
    
      }, [Acidconsumed]); // dependency array


  const ModeCard: React.FC<{ mode: ModeCardData }> = ({ mode }) => (
    <div className={`${mode.bgColor} card_realtime_mode`}>

      <div className={`${mode.bgColor} ${mode.textColor} text-base lg:text-2xl`}>
          <p>Acid Mixer</p>
      </div>

      <div className='card_realtime_text_value_Headerlayer'>
        <h3 className={`card_realtime_text_title_HeaderMode ${mode.textColor}`}>
          {mode.title} :
        </h3>
        <p className={`card_realtime_text_value_HeaderMode ${mode.value === 'Auto Start' ? 'text-green-500' : 'text-red-500'}`}>
            {mode.value}
          </p>

      </div>

    </div>
      );

  const ChartContainer: React.FC<{ title: string; children: React.ReactNode; className?: string, chartClassName?: string }> = ({ 
      title, 
      children, 
      className = '' ,
      chartClassName = '' 
    }) => (
      <div className={`${bgColorChartContainer} rounded-[5px] flex flex-col gap-2 sm:gap-3 lg:gap-4 justify-start items-start w-full ${className}`}>
        <div className="flex justify-start items-center w-full p-2 sm:p-3 lg:p-4">
          <h3 className={`text-base sm:text-lg lg:text-lg font-inter font-normal leading-5 sm:leading-6 text-left ${ColorHeaderChart} ml-2 sm:ml-3`}>
            {title}
          </h3>
        </div>
        <div className={`${chartClassName != ''? chartClassName : 'w-full h-[200px] sm:h-[250px] lg:h-[300px] p-2 sm:p-4'}`} >
          {children}
        </div>
      </div>
    );

  return (
    <div className="bg-[#FFF3E4] min-h-screen flex flex-col  sm:gap-5 lg:gap-x-4 lg:gap-y-2 justify-start items-center">

      <Header 
        date_start={date_start}
        date_end={date_end}
        onChangePeriod={setPeriod}
        onChangeDate_start={setDate_start}
        onChangeDate_end={setDate_end}
      
      />

      <div className="flex flex-col gap-2 justify-start items-center w-full px-2 sm:px-4 lg:px-8">

        {/* Cards */}
        <div className='flex flex-col w-full'>

          <ModeCard mode={{ 
            title: 'LINE A Mode', 
            value: checkMode(wgcacak?.Auto_Mode_H || 0, wgcacak?.PB_Start_Auto_H || 0), 
            bgColor: `${bgColorHeader}`, 
            textColor: `${ColorHeader}`
          }} />

          <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-3 xl:grid-cols-5 gap-2 sm:gap-2 mt-2 w-full">

              <TankCard tank={{ 
                  title: 'HCI Received TANK 1 (101H)', 
                  subtitle:'TANK 1 (101H)', 
                  value_kg: wgcacak?.LT_PV_Kg_LT_101H?.toFixed(2) || '0.00', 
                  value_m3: wgcacak?.LT_PV_m3_LT_101H?.toFixed(2) || '0.00', 
                  value_mm: wgcacak?.AAA_LT_101H_Output?.toFixed(2) || '0.00', 
                  bgColor: `${bgColorCard1}`, 
                  textColor: `${ColorCard1}` 
                  }} 
              />

              <TankCard tank={{ 
                  title: 'HCI Received TANK 2 (102H)', 
                  subtitle:'TANK 2 (102H)', 
                  value_kg: wgcacak?.LT_PV_Kg_LT_102H?.toFixed(2) || '0.00', 
                  value_m3: wgcacak?.LT_PV_m3_LT_102H?.toFixed(2) || '0.00', 
                  value_mm: wgcacak?.AAA_LT_102H_Output?.toFixed(2) || '0.00', 
                  bgColor: `${bgColorCard2}`, 
                  textColor: `${ColorCard2}`  
                  }} 
              />

              <TankCardSummary tank={{ 
                  title: 'HCI Received TANK 1 + TANK 2', 
                  subtitle:'TANK 1 + TANK 2', 
                  func: 'Summary',
                  value_kg: ((wgcacak?.LT_PV_Kg_LT_101H || 0) + (wgcacak?.LT_PV_Kg_LT_102H || 0)).toFixed(2) || '0.00', 
                  value_m3: ((wgcacak?.LT_PV_m3_LT_101H || 0) + (wgcacak?.LT_PV_m3_LT_102H || 0)).toFixed(2) || '0.00', 
                  // value_mm: ((wgcacak?.AAA_LT_101N_Output || 0) + (wgcacak?.AAA_LT_102N_Output || 0)).toFixed(2) || '0.00', 
                  bgColor: `${bgColorCard3}`, 
                  textColor: `${ColorCard3}` 
                  }} 
              />

              {/* <MetricCard metric={{ 
                  title: 'Acid Received ', 
                  value: '52.25',
                  bgColor: 'bg-global-2', 
                  textColor: 'text-global-3' 
                  }} 
                /> */}

              <TankCard tank={{ 
                  title: 'HCI Mixed TANK 3 (301H)', 
                  subtitle:'TANK 3 (301H)', 
                  value_kg: wgcacak?.LT_PV_Kg_LT_301H?.toFixed(2) || '0.00', 
                  value_m3: wgcacak?.LT_PV_m3_LT_301H?.toFixed(2) || '0.00', 
                  value_mm: wgcacak?.AAA_LT_301H_Output?.toFixed(2) || '0.00', 
                  bgColor: `${bgColorCard4}`, 
                  textColor: `${ColorCard4}` 
                  }} 
              />

              <TankCard tank={{ 
                  title: 'HCI Store TANK 4 (401H)', 
                  subtitle:'TANK 4 (401H)', 
                  value_kg: wgcacak?.LT_PV_Kg_LT_401H?.toFixed(2) || '0.00', 
                  value_m3: wgcacak?.LT_PV_m3_LT_401H?.toFixed(2) || '0.00', 
                  value_mm: wgcacak?.AAA_LT_401H_Output?.toFixed(2) || '0.00', 
                  bgColor: `${bgColorCard5}`, 
                  textColor: `${ColorCard5}` 
                  
                  }} 
              />

            {/* {AcidMetrics.map((metric, index) => (
              <MetricCard key={`Acid-${index}`} metric={metric} />
            ))} */}

            {/* Motor pump */}
            {/* <MotorCard motor={{ 
              title: 'PD1 Motor Pump',
              subtitle: 'PU401H', 
              value: checkStatusMotor(wgcacak?.Tranfer_SP_Total_PD1_H || 0,wgcacak?.Rcipe_H_1 || 0,wgcacak?.AAA_PU_401H_Run|| 0), 
              request: wgcacak?.DI_ACID_PD01 || 0 ? 'request' : 'not_request',
              bgColor: `${bgColorCard6}`, 
              textColor: `${ColorCard6}` ,
              pv_L: ((wgcacak?.LT_PV_m3_LT_401H || 0)*1000)?.toFixed(2).toString() || '0.00',
              SP_total: wgcacak?.Tranfer_SP_Total_PD1_H?.toFixed(2).toString() || '0.00',
              PV_total: wgcacak?.AAA_FT_403H_Total?.toFixed(2).toString() || '0.00',
              Timer_SP: wgcacak?.ACID_Timer_PD01_SP?.toString() || '0',
              Timer_PV: wgcacak?.ACID_Timer_PD01_PV?.toString() || '0',
              }} 
              />

            <MotorCard motor={{ 
              title: 'PD2 Motor Pump',
              subtitle: 'PU402H',
              value: checkStatusMotor(wgcacak?.Tranfer_SP_Total_PD2_H || 0,wgcacak?.Rcipe_H_1 || 0,wgcacak?.AAA_PU_402H_Run|| 0),
              request: wgcacak?.DI_ACID_PD02 || 0 ? 'request' : 'not_request', 
              bgColor: `${bgColorCard7}`, 
              textColor: `${ColorCard7}` ,
              pv_L: ((wgcacak?.LT_PV_m3_LT_401H || 0)*1000)?.toFixed(2).toString() || '0.00',
              SP_total: wgcacak?.Tranfer_SP_Total_PD2_H?.toFixed(2).toString() || '0.00',
              PV_total: wgcacak?.AAA_FT_403H_Total?.toFixed(2).toString() || '0.00',
              Timer_SP: wgcacak?.ACID_Timer_PD02_SP?.toString() || '0',
              Timer_PV: wgcacak?.ACID_Timer_PD02_PV?.toString() || '0',

            }} 
              />

            <MotorCard motor={{ 
              title: 'PD3 Motor Pump',
              subtitle: 'PU403H',
              value: checkStatusMotor(wgcacak?.Tranfer_SP_Total_PD3_H || 0,wgcacak?.Rcipe_H_1 || 0,wgcacak?.AAA_PU_403H_Run|| 0),
              request: wgcacak?.DI_ACID_PD03 || 0 ? 'request' : 'not_request',
              bgColor: `${bgColorCard8}`, 
              textColor: `${ColorCard8}` ,
              pv_L: ((wgcacak?.LT_PV_m3_LT_401H || 0)*1000)?.toFixed(2).toString() || '0.00',
              SP_total: wgcacak?.Tranfer_SP_Total_PD3_H?.toFixed(2).toString() || '0.00',
              PV_total: wgcacak?.AAA_FT_403H_Total?.toFixed(2).toString() || '0.00',
              Timer_SP: wgcacak?.ACID_Timer_PD03_SP?.toString() || '0',
              Timer_PV: wgcacak?.ACID_Timer_PD03_PV?.toString() || '0',

            }} 
              /> */}

          </div>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-1 lg:grid-cols-3 gap-2 lg:gap-2 w-full">

          {/* Recieve */}
          <ChartRecieve

            tank = {{
              Iitlename: "HCI Recieve (kg) SUM TANK 1 + TANK 2",
              key_value:"HCI",
              Data: ReceiveData,
              ColorChart: ColorChart,
              bgColorChartContainer: bgColorChartContainer,
              ColorHeaderChart: ColorHeaderChart,
              chartColor: chartColor1
            }}
          />

          <ChartRecieve

            tank = {{
              Iitlename: "HCI Recieve (kg) TANK 1",
              key_value:"HCI",
              Data: ReceiveTank1,
              ColorChart: ColorChart,
              bgColorChartContainer: bgColorChartContainer,
              ColorHeaderChart: ColorHeaderChart,
              chartColor: chartColor1
            }}
          />

          <ChartRecieve

            tank = {{
              Iitlename: "HCI Recieve (kg) TANK 2",
              key_value:"HCI",
              Data: ReceiveTank2,
              ColorChart: ColorChart,
              bgColorChartContainer: bgColorChartContainer,
              ColorHeaderChart: ColorHeaderChart,
              chartColor: chartColor1
            }}
          />

          <div className='h-[420px]'>
            {/* Mix */}
            <ChartMix
              tank = {{
                Iitlename: "HCI & RO Used in Mix (Liter) TANK 3",
                key_value:"HCI",
                Data: acidRoMixData,
                ColorChart: ColorChart,
                bgColorChartContainer: bgColorChartContainer,
                ColorHeaderChart: ColorHeaderChart,
                chartColor1: chartColor1,
                chartColor2: chartColor2,
              }}
            />

          </div>

          {/* Used */}
          <div className='h-[420px]'>
            {/* Acid Used */}
            <ChartPieUsed
              tank = {{
                Iitlename: "PD1 PD2 PD3 Used HCI (Liter)",
                key_value:"HCI",
                Data: acidPieData,
                ColorChart: ColorChart,
                bgColorChartContainer: bgColorChartContainer,
                ColorHeaderChart: ColorHeaderChart,
                chartColor: chartColor1,
              }}
            />

          </div>

          <div className='grid grid-cols-1 gap-2 max-h-[409px] overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-gray-500'>
          
            <ChartlineUsed
              tank = {{
                Iitlename: "PD1 Used HCI (Liter)",
                key_value:"HCI",
                Data: pd1AcidLineConsumedData,
                ColorChart: ColorChart,
                bgColorChartContainer: bgColorChartContainer,
                ColorHeaderChart: ColorHeaderChart,
                chartColor: chartColor3,
              }}
            />


            <ChartlineUsed
              tank = {{
                Iitlename: "PD2 Used HCI (Liter)",
                key_value:"HCI",
                Data: pd2AcidLineConsumedData,
                ColorChart: ColorChart,
                bgColorChartContainer: bgColorChartContainer,
                ColorHeaderChart: ColorHeaderChart,
                chartColor: chartColor4,
              }}
            />

            <ChartlineUsed
              tank = {{
                Iitlename: "PD3 Used HCI (Liter)",
                key_value:"HCI",
                Data: pd3AcidLineConsumedData,
                ColorChart: ColorChart,
                bgColorChartContainer: bgColorChartContainer,
                ColorHeaderChart: ColorHeaderChart,
                chartColor: chartColor5,
              }}
            />

          </div>




        </div>
        

      </div>

    </div>
  );
};
export default DashboardPage;