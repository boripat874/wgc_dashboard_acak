import React from 'react'
// import { useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,LabelList, LineChart, Line, Cell } from 'recharts';
import axios from 'axios';
import Swal from 'sweetalert2';
import { format } from 'date-fns';
import html2canvas from 'html2canvas';
import Logo from 'public/report/Logo.png';
import { fetcher } from "@/utils/fetcher";

import jsPDF from 'jspdf';
import { applyPlugin } from 'jspdf-autotable';
import { rgba } from 'framer-motion';
import {CheckPeriod} from './funtionComponents';

// Call applyPlugin to extend the jsPDF object
applyPlugin(jsPDF);

// import CustomLegendProps from '@/components/reportPdf/legendcustent';

interface report{
  ordernumber: string;
  receiptnumber: string;
  paymentType : number;
  receiptcash: number;
  receiptchange: number;
  receiptdiscount: number;
  totalprice: number;
  create_at: string;
  orderid: string;
}

interface Data {
  number?: number;
  date_time: string;
  tank1: number;
  tank2: number;
  tank12: number;
  tank3: number;
  tank3_1: number;
  tank3_2: number;
  tank4: number;
  usepd1: number;
  usepd2: number;
  usepd3: number;
}

// Sample data for the chart
var data: Data[] = [
  { date_time: ' - ', tank1: 0 , tank2: 0 , tank12: 0 , tank3: 0 , tank3_1: 0 , tank3_2: 0 , tank4: 0 , usepd1: 0 , usepd2: 0 , usepd3: 0},
];


function convertToCSV(
    data: Data[], 
    plantName_: string, 
    reportName_: string,
    UnitName_: string,
    period_: string,
    date_start_: string,
    date_end_: string
): string {

    const HEADERS: { [key in keyof Data]: string } = {
        number: 'Number',
        date_time: 'Date',
        tank1: `Fill Tank 1 ${plantName_}`,
        tank2: `Fill Tank 2 ${plantName_}`,
        tank12: `Fill Tank 1-2 Summary`,
        tank3: 'Mixer TANK 3 Total',
        tank3_1: `Mixer TANK 3 ${plantName_}`,
        tank3_2: `${'Mixer TANK 3 RO'}`,
        tank4: `Store TANK 4`,
        usepd1: `Transfer USE PD1`,
        usepd2: 'Transfer USE PD2',
        usepd3: 'Transfer USE PD3',
    };

    if (data.length === 0) {
        return '';
    }

    // 1. สร้างแถวหัวตารางจากค่าใน HEADERS
    const headers = Object.keys(data[0]) as (keyof Data)[];
    const headerRow = headers.map(key => HEADERS[key]).join(',');

    // 2. สร้างแถวข้อมูลตามลำดับของ headers
    const dataRows = data.map(row => 
        headers.map(fieldName => {
            // ดึงค่าตามชื่อคีย์เดิม
            const value = row[fieldName];
            return String(value);
        }).join(',')
    );

    // 3. รวมหัวตารางและข้อมูลเข้าด้วยกัน
    return [`${reportName_},Unit : ${UnitName_},Period : ${period_},Time Start : ${date_start_},Time End : ${date_end_}`,headerRow, ...dataRows].join('\n');
}

const convertedData = (originalData: Data[]) => {
    let i = 0;

    // Use map and return the NEW array it creates
    return originalData.map(item => { 

        i++;

        const originalDate = item.date_time; // เช่น: '2025-01-20'
        
        // 1. แทนที่ตัวคั่น '-' ด้วยขีดกลาง '/'
        const newDate = originalDate.replace(/-/g, '/'); 
        
        // คืนค่าอ็อบเจกต์ใหม่ (พร้อมดึง properties อื่นๆ ถ้ามี)
        // NOTE: If you need to keep other properties, you must spread them: {...item, number: i, date_time: newDate}
        return { number: i, ...item,  date_time: newDate };
    });
};

export default async function Forms3csv(
    plantName: string,
    plantUse: string = "PD1",
    unit: string = "Liter",
    tank: string = "4",
    aggregation: string = "perday",
    period: string = "1day",
    date_start: string = format(new Date(), 'yyyy-MM-dd'),
    date_end: string = format(new Date(), 'yyyy-MM-dd')
)
{

    await fetcher(`/api/reportall?plant=${plantName}&unit=${unit}&period=${period}&date_start=${date_start}&date_end=${date_end}`)
    .then((datareponse) => {
        data = datareponse.result;
        console.log(data);
        return;
    })
    .catch((error) => {
        console.error("Failed to fetch data:", error);
        // return;
    });
    try{

        const datatable = convertedData(data);

        const period_value = await CheckPeriod(period);

        var plantName_ = "";
        // var bgcolor_ = "#6FD195";

        if(plantName === "Alkaline"){
            plantName_ = "NaOH";
            // bgcolor_ = "#6FD195";
        }else if(plantName === "Acid"){
            plantName_ = "HCl";
            // bgcolor_ = "#537FF1"; // Set a different background color for Acid
        }

        const today = format(new Date(), 'yyyy-MM-dd');

        const filename: string = `Report ${plantName_} ${today} .csv`;

        const csvString = convertToCSV(
            datatable, 
            plantName_,
            "Report "+plantName_,
            unit,
            period_value,
            date_start,
            date_end
        );
    
        // Create a Blob from the CSV string
        const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
        
        // Create a temporary link element
        const link = document.createElement('a');
        if (link.download !== undefined) { // Feature detection for the download attribute
            // Create a URL for the blob and set the download link
            const url = URL.createObjectURL(blob);
            link.setAttribute('href', url);
            link.setAttribute('download', filename);
            
            // Append to the document body, click it, and then remove it
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            // Clean up the URL object
            URL.revokeObjectURL(url);
        }

        return "New CSV Generated";
      
      // setIsLoading(false);
    } catch (error) {

      console.error("Error loading or adding font to jsPDF:", error);
      // Swal.fire('ข้อผิดพลาด', `${error instanceof Error ? error.message : String(error)}`, 'error');

    }

  
}
