import React from 'react'

import { format,subDays, subMonths, startOfMonth, startOfYear } from 'date-fns';
import {parseDate} from "@internationalized/date";
import { useEffect, useState, use } from 'react';
import {DateRangePicker} from "@heroui/date-picker";
import { defaultOverrides } from 'next/dist/server/require-hook';

interface SectionChooseProps {
    plantName?: string;
    title: string;
    tank?: string;
    unit?: string;
    aggregation?: string;
    period?: string;
    date_start?: string;
    date_end?: string;
    onClickPDF?: () => void;
    onClickCSV?: () => void;
    onOpenModal: () => void;
    onChangePlantName: (plantUse: string) => void;
    onChangeUnit: (unit: string) => void;
    onChangePeriod: (period: string) => void;
    onChangeDate_start: (date_start: string) => void;
    onChangeDate_end: (date_end: string) => void;
}

export default function SectionChooseAll({
    plantName = 'Alkaline',
    title, 
    unit = 'Liter', 
    period = 'today', 
    date_start = format(new Date(), 'yyyy-MM-dd'), 
    date_end = format(new Date(), 'yyyy-MM-dd'),
    onClickPDF, 
    onClickCSV,
    onOpenModal,
    onChangePlantName,
    onChangeUnit,
    onChangePeriod,
    onChangeDate_start,
    onChangeDate_end,
}: SectionChooseProps) {

    // const today = new Date();
    // const nextMonth = new Date(today);

    // const initialStartDate = parseDate(today.toISOString().split('T')[0]);
    // const initialEndDate = parseDate(nextMonth.toISOString().split('T')[0]);

    // const [dateRange, setDateRange] = useState({
    // start: initialStartDate,
    // end: initialEndDate,
    // });

  return (
    <div className={`report-section`}>

        <div className={`report-title text-global-1 bg-global-10 `}>
        {/* <div className={`report-title text-global- bg-[#D9D9FF]`}> */}
            <p>{title}</p>
        </div>

        <div className={`report-choose `}>
                
            <div className='report-choose-on1'>

                <label className='report-choose-label' htmlFor="">Plant</label>
                <select className='report-choose-select' name="" id="" onChange={(e) =>  onChangePlantName(e.target.value)} value={plantName}>
                    <option value="Alkaline">NaOH</option>
                    <option value="Acid">HCl</option>
                </select>

            </div>


            <div className='report-choose-on2'>
                
                <label className='report-choose-label' htmlFor="">Unit</label>
                <select className='report-choose-select' name="" id="" onChange={(e) => onChangeUnit(e.target.value)} value={unit}>
                    <option value="Liter">Total (Liter)</option>
                    <option value="kg">kg</option>
                    <option value="m3">m³</option>
                    {/* <option value="mm">mm</option> */}
                </select>

            </div>

            <div className='report-choose-on4'>

                <label className='report-choose-label' htmlFor="">Period</label>
                <select className='report-choose-select' name="" id="" onChange={(e) => {

                    onChangePeriod(e.target.value);

                    const today = new Date();
                    const formattedToday = format(today, 'yyyy-MM-dd');


                    if (e.target.value === "1day") {
                        // date is today
                        onChangeDate_start(formattedToday);
                        onChangeDate_end(formattedToday);

                        
                    } else if (e.target.value === "this7days") {
                        // End date is today
                        onChangeDate_end(formattedToday);
                        
                        // Start date is 7 days ago
                        const sevenDaysAgo = subDays(today, 7);
                        onChangeDate_start(format(sevenDaysAgo, 'yyyy-MM-dd'));
                        
                    } else if (e.target.value === "thismonth") {
                        // End date is today (e.g., 2025-09-30)
                        onChangeDate_end(formattedToday);
                        
                        // Start date is the 1st day of the current month (e.g., 2025-09-01)
                        const startOfCurrentMonth = startOfMonth(today);
                        onChangeDate_start(format(startOfCurrentMonth, 'yyyy-MM-dd'));
                        
                    } else if (e.target.value === "3months") {
                        // End date is today (e.g., 2025-09-30)
                        onChangeDate_end(formattedToday);
                        
                        // Start date is the 1st day of 3 months ago (e.g., 2025-07-01)
                        // 1. Go back 3 months
                        const threeMonthsAgo = subMonths(today, 2); 
                        // 2. Find the 1st day of that month
                        const startOfThreeMonthsAgo = startOfMonth(threeMonthsAgo);
                        onChangeDate_start(format(startOfThreeMonthsAgo, 'yyyy-MM-dd'));
                        
                    } else if (e.target.value === "6months") {
                        // End date is today
                        onChangeDate_end(formattedToday);
                        
                        // Start date is the 1st day of 6 months ago (e.g., 2025-04-01)
                        // 1. Go back 6 months
                        const sixMonthsAgo = subMonths(today, 5);
                        // 2. Find the 1st day of that month
                        const startOfSixMonthsAgo = startOfMonth(sixMonthsAgo);
                        onChangeDate_start(format(startOfSixMonthsAgo, 'yyyy-MM-dd'));
                        
                    } else if (e.target.value === "thisyear") {
                        // End date is today
                        onChangeDate_end(formattedToday);
                        
                        // Start date is the 1st day of the current year (e.g., 2025-01-01)
                        const startOfCurrentYear = startOfYear(today);
                        onChangeDate_start(format(startOfCurrentYear, 'yyyy-MM-dd'));
                    }

                }}  value={period}>
                    <option value="1day">1 Day</option>
                    <option value="this7days">7 Day</option>
                    <option value="thismonth">1 Months</option>
                    <option value="3months">3 Months</option>
                    <option value="6months">6 Months</option>
                    <option value="thisyear">1 Year</option>
                    <option value="bydate">By Date</option>
                </select>

            </div>

            <div className='report-choose-on5 col-span-3 '>
                {period === "bydate" && (
                    

                    <>
                    <label className='report-choose-label pl-[7%]' htmlFor="">Duration</label>
                        <DateRangePicker
                        
                        // onOpenChange={() => {
                        //     setActiveTimePeriod("bydate")
                        //     onChangePeriod('bydate');
                        // }}
                        // onFocusChange={() => {
                        //     setActiveTimePeriod("bydate")
                        //     onChangePeriod('bydate');
                        // }}
                        disableAnimation

                        onChange={(item) => {
                        // Update the state with the new date range
                            // setDateRange({ start: item?.start || initialStartDate, end: item?.end || initialEndDate  });

                            onChangeDate_start(item?.start.toString() || "");
                            onChangeDate_end(item?.end.toString() || "");
                        }}
                        classNames={{
                            // input: `h-[40px]`,
                            inputWrapper: `bg-white w-[300px] h-[40px] text-base  
                             font-[Inter]  rounded-[5px] border border-global-3 text-global-text3`,
                            //     selectorIcon: `${activeTimePeriod === 'bydate' ? "text-global-1" : "text-global-3"}`,
                            // inputWrapper: `${activeTimePeriod === 'bydate' ? "text-global-1" : "text-global-3"} bg-transparent hover:bg-transparent focus:hover:bg-transparent`, 

                        }}
                        defaultValue={{
                            start: parseDate(date_start),
                            end: parseDate(date_end),
                        }}
                        // label="Stay duration"
                        />
                    </>
                    
                )}
            </div>

             {/* <div className='report-choose-on5'>

            </div> */}

            <div className='report-button'>
                <div className='report-button-pdf'
                    onClick={onClickPDF} >PDF</div>
                <div className='report-button-csv' onClick={onClickCSV}>CSV</div>
            </div>

        </div>
    </div>
  )
}
