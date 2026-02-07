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
  // { date_time: '-/-', tank1: 0 , tank2: 0 , tank12: 0 , tank3: 0 , tank3_1: 0 , tank3_2: 0 , tank4: 0 , usepd1: 0 , usepd2: 0 , usepd3: 0},
];

export default async function Forms0(
  setPdfPreviewUrl: (pdfDataUri: string) => void, 
  plantName: string,
  unit: string = "Liter",
  period: string = "1day",
  date_start: string = format(new Date(), 'yyyy-MM-dd'),
  date_end: string = format(new Date(), 'yyyy-MM-dd')
) {
    // console.log("plantName", plantName);
    // console.log("unit", unit);
    // console.log("period", period);
    // console.log("date_start", date_start);
    // console.log("date_end", date_end);

    // const [receiptOrder, setReceipt] = useState<report>();
    // useEffect(() => {
    
        //     const Forms0pdf =  Forms0(
        //         setPdfPreviewUrl, 
        //         "Alkaline", 
        //         "Liter",
        //         "bydate", 
        //         "2025/20/01", 
        //         "2025/24/01");
    
        //    console.log(Forms0pdf);
    
    await fetcher(`/api/reportall?plant=${plantName}&unit=${unit}&period=${period}&date_start=${date_start}&date_end=${date_end}`
    )
    .then((datareponse) => {
      data = datareponse.result;
      // console.log(data);
      return;
    })
    .catch((error) => {
      console.error("Failed to fetch data:", error);
      // return;
    });
    
    // }, []);

    try {

      
      var datachart = data; 
      var datatable = data;

      // 1. Corrected function for datachart conversion (synchronous)
      const convertedDatachart = (originalData: Data[]) => {
        // Use map and return the NEW array it creates
        return originalData.map(item => {

          const originalDate = item.date_time; // เช่น: '2025/01/20'
          
          // 1. ตัดสตริงจากตำแหน่งที่ 5 (index 5 คือตำแหน่งของเดือน) -> ผลลัพธ์: '01/20'
          const monthAndDay = originalDate.slice(5); 
          
          // 2. แทนที่ตัวคั่น '/' ด้วยขีดกลาง '-' -> ผลลัพธ์: '01-20'
          const newDate = monthAndDay.replace('-', '/'); 
          
          // คืนค่าอ็อบเจกต์ใหม่ (พร้อมดึง properties อื่นๆ ถ้ามี)
          // NOTE: If you need to keep other properties, you must spread them: {...item, date_time: newDate}
          return { ...item, date_time: newDate }; 
        });
      };

      // 2. Assign the result back to datachart (this completes the operation)
      datachart = convertedDatachart(datachart);

      // --- การประมวลผลสำหรับ datachart เสร็จสมบูรณ์แล้ว ---
      // The program will wait here because convertedDatachart is synchronous.

      // 3. Corrected function for datatable conversion (synchronous)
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
          return { ...item, number: i, date_time: newDate };
        });
      };

      // 4. Assign the result back to datatable
      datatable = convertedData(datatable);

      // // ฟังก์ชันสำหรับแปลงฟอร์แมต
      // const convertedDatachart 

      

      // await convertedDatachart(datachart);
      
      // await convertedData(datatable);

      const aggregation = "Per Day";

      type RGB = [number, number, number];
      type HSL = [number, number, number];

      // Helper: HSL to RGB conversion
      function hslToRgb(h: number, s: number, l: number): RGB {
        let r, g, b;
        if (s === 0) {
          r = g = b = l;
        } else {
          const hue2rgb = (p: number, q: number, t: number) => {
            if (t < 0) t += 1;
            if (t > 1) t -= 1;
            if (t < 1 / 6) return p + (q - p) * 6 * t;
            if (t < 1 / 2) return q;
            if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
            return p;
          };
          const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
          const p = 2 * l - q;
          r = hue2rgb(p, q, h + 1 / 3);
          g = hue2rgb(p, q, h);
          b = hue2rgb(p, q, h - 1 / 3);
        }
        return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
      }

      // Helper: RGB to Hexadecimal conversion
      function rgbToHex(r: number, g: number, b: number): string {
        const toHex = (c: number): string => {
          const hex = Math.round(c).toString(16);
          return hex.length === 1 ? "0" + hex : hex;
        };
        return "#" + toHex(r) + toHex(g) + toHex(b);
      }

      /**
       * สร้างสีใหม่โดยไม่มีแม่สี แต่ใช้ index ในการคำนวณโทนสี (Hue)
       * @param index ตัวเลขลำดับของสี (e.g., 0, 1, 2, ...)
       * @returns ค่าสี Hex ของสีใหม่ (e.g., "#FF0000")
       */
      function generateColorByIndex(index: number): string {
        // คำนวณค่า Hue (โทนสี) จาก index
        // ใช้ค่าคงที่ 137.508 เพื่อให้สีที่ได้มีความแตกต่างกันอย่างสม่ำเสมอ
        const goldenRatioConjugate = 0.61803398875;
        const hue = (index * 360 * goldenRatioConjugate) % 360;

        // กำหนดค่าความอิ่มตัว (Saturation) และความสว่าง (Lightness)
        // ให้คงที่เพื่อให้สีดูสดใสและชัดเจน
        const saturation = 0.5; // 50%
        const lightness = 0.75;  // 75%

        // แปลงค่า HSL ที่คำนวณได้เป็น RGB
        const newRGB = hslToRgb(hue / 360, saturation, lightness);

        // แปลง RGB เป็น Hex และส่งกลับ
        return rgbToHex(newRGB[0], newRGB[1], newRGB[2]);
      }

      // --- ตัวอย่างการใช้งาน ---

      // console.log("สร้างสีใหม่ 10 สี จาก index 0-9:");
      // for (let i = 0; i < 10; i++) {
      //   const newColor = generateColorByIndex(i);
      //   console.log(`สีลำดับที่ ${i}: ${newColor}`);
      // }

      var plantName_ = "";
      var bgcolor_ = "#6FD195";

      if(plantName === "Alkaline"){
        plantName_ = "NaOH";
        bgcolor_ = "#6FD195";
      }else if(plantName === "Acid"){
        plantName_ = "HCl";
        bgcolor_ = "#537FF1"; // Set a different background color for Acid
      }
      
      const period_value = await CheckPeriod(period);

      // console.log("period_value", period_value);

      // <option value="1day">1 Day</option>
      // <option value="7day">7 Day</option>
      // <option value="1months">1 Month</option>
      // <option value="3months">3 Months</option>
      // <option value="6months">6 Months</option>
      // <option value="1year">1 Year</option>
      // <option value="bydate">By Date</option>

      // setIsLoading(true);
     const chartContainer = document.createElement('div');
      chartContainer.style.position = 'absolute';
      chartContainer.style.left = '-9999px';
      chartContainer.style.width = '1000px'; // Set width for the chart
      chartContainer.style.height = '450px'; // Set height for the chart
      chartContainer.style.border = '1px solid #000';
      chartContainer.style.padding = '10px';

      document.body.appendChild(chartContainer);

      const root = ReactDOM.createRoot(chartContainer);

    const CheckLegend = (label: string) => {
      // const NameLegend = "-"
      if(label === "tank1"){
        return `TANK 1`
      
      }else if(label === "tank2"){
        return `TANK 2`
      
      }else if(label === "tank3"){
        return `TANK 3`
      
      }else if(label === "tank4"){
        return `TANK 4`
      
      }else if(label === "usepd1"){
        return `USE PD1`
      }else if(label === "usepd2"){
        return `USE PD2`
      }else if(label === "usepd3"){
        return `USE PD3`
      }
    }

      const CustomLegend = (props: { payload: any[] } ) => {
          const { payload } = props;
          return (
              <ul style={{
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  padding: 0,
                  margin: '0 0 10px 0' // เพิ่ม margin ด้านล่างเพื่อเว้นช่องว่าง
              }}>
                  {payload.map((entry, index) => (
                      <li
                          key={`item-${index}`}
                          style={{ display: 'flex', alignItems: 'center', marginRight: '20px' }}
                      >
                          {/* ไอคอนที่กำหนดเอง */}
                          <svg width="16" height="16" viewBox="0 0 32 32" style={{ marginRight: '5px' }}>
                              <rect x="0" y="0" width="32" height="100" fill={entry.color} />
                          </svg>
                          {/* ข้อความที่กำหนดเอง */}
                          {/* <span className='pb-3'>{`${CheckLegend(entry.value)} (${unit})`}</span> */}
                          <span className='pb-3'>{`${CheckLegend(entry.value)}`}</span>

                      </li>
                  ))}
              </ul>
          );
      };

       // Define the React component to be rendered
      const ChartToRender = () => {

        // Custom Label component to display the value on top of the bars
        const CustomBarLabel = (props: any) => {

          const { x, y, width, height, value } = props;

          return (
              <text x={x + width / 2} y={y} dy={-6} fill="rgba(0, 0, 0, 0.8)" textAnchor="middle" fontSize={14}>
                  {/* {value} */}
              </text>
          );
          
        };

        return (
          <ResponsiveContainer width="100%" height="100%">
              <BarChart data={datachart}>
                  <CartesianGrid strokeDasharray="1 1" stroke="#D9D9D9" />
                  <XAxis dataKey="date_time" stroke="#000" fontSize={16} />
                  <YAxis stroke="#000" fontSize={16} />
                  <Bar dataKey="tank1" fill={`${generateColorByIndex(1)}`} label={<CustomBarLabel />}>
                      {/* The LabelList component is removed */}
                  </Bar>
                  <Bar dataKey="tank2" fill={`${generateColorByIndex(2)}`} label={<CustomBarLabel />}>
                      {/* The LabelList component is removed */}
                  </Bar>
                  <Bar dataKey="tank3" fill={`${generateColorByIndex(3)}`} label={<CustomBarLabel />}>
                      {/* The LabelList component is removed */}
                  </Bar>
                  <Bar dataKey="tank4" fill={`${generateColorByIndex(4)}`} label={<CustomBarLabel />}>
                      {/* The LabelList component is removed */}
                  </Bar>
                  <Bar dataKey="usepd1" fill={`${generateColorByIndex(5)}`} label={<CustomBarLabel />}>
                      {/* The LabelList component is removed */}
                  </Bar>
                  <Bar dataKey="usepd2" fill={`${generateColorByIndex(6)}`} label={<CustomBarLabel />}>
                      {/* The LabelList component is removed */}
                  </Bar>
                  <Bar dataKey="usepd3" fill={`${generateColorByIndex(7)}`} label={<CustomBarLabel />}>
                      {/* The LabelList component is removed */}
                  </Bar>
                  <Legend
                    verticalAlign="top"
                    align="center"
                    content={<CustomLegend payload={[{ color: `${bgcolor_}`}]} />}
                    iconSize={16}
                    // formatter={() => (
                    //     <span style={{ color: '#000', fontSize: 16, paddingBottom: '10px' }}>{`NaOH (m³)`}</span>
                    // )}
                  />
              </BarChart>
          </ResponsiveContainer>
        );
      };

      // Render the component into the container
      root.render(<ChartToRender />);

      // Wait for a short moment to ensure the chart is rendered
      await new Promise(resolve => setTimeout(resolve, 2000)); 

      // Use html2canvas to convert the div to a canvas image
      const canvas = await html2canvas(chartContainer, { 
        logging: true,
        scale: 0.8, // Adjust the scale as needed
        useCORS: true,
      });
      const chartImage = canvas.toDataURL('image/png');

      // Clean up the temporary div
      root.unmount(); // Unmount the component first
      document.body.removeChild(chartContainer);

      const imgLogo = new Image();
      imgLogo.src = Logo.src;


      const headers = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      };

      // --- Load receiptOrder data from the API ---

      // await axios.post(`/backoffice/receiptorder`, {

      //   ordernumber: ordernumber_,

      // },{

      //   headers,

      // }).then(async(res) => {
        // setReceipt(res.data);
        // const receiptOrder = res.data;

        // คำนวณความสูงอัตโนมัติ
        const baseHeight = 90; // ความสูงพื้นฐาน (header, footer ฯลฯ)
        const lineHeight = 5;  // ความสูงแต่ละบรรทัด
        // const productLines = receiptOrder?.products?.length || 0;
        const productLines = 0;
        const extraHeight = productLines * lineHeight;
        const totalHeight = baseHeight + extraHeight;

        const doc = new jsPDF({
          // unit: "mm",
          // format: [80, totalHeight], // 80mm กว้าง, 297mm สูง (หรือปรับความสูงตามต้องการ)
          format: "a4",
        });

        doc.setProperties({
          title: `Report ${plantName_} ${format(new Date(), 'yyyy-MM-dd')}`,
          subject: 'WGC Dashboard PDF',
          // author: 'Your Name',
          // keywords: 'jsPDF, example, tutorial',
          creator: 'WGC Dashboard system',
        });

        let fontLoaded = false;

        // --- Alternative: Load font file at runtime and convert to Base64 ---
        const fontUrl = '/fonts/thsarabunitalic.ttf'; // Path relative to the public folder
        // const boldFontUrl = '/fonts/THSarabunNew-Bold.ttf'; // Example for bold
  
        const response = await fetch(fontUrl);

        if (!response.ok) {
          throw new Error(`ไม่สามารถโหลดไฟล์ฟอนต์ได้: ${response.statusText}`);
        }

        const fontBlob = await response.blob();
  
        // Convert Blob to Base64
        const base64Font = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onloadend = () => {
            if (typeof reader.result === 'string') {
              resolve(reader.result.split(',')[1]); // Get only the Base64 part
            } else {
              reject(new Error("ไม่สามารถอ่านไฟล์ฟอนต์เป็น Base64 ได้"));
            }
          };
          reader.onerror = reject;
          reader.readAsDataURL(fontBlob);
        });
  
        if (!base64Font) {
          throw new Error("การแปลงฟอนต์เป็น Base64 ล้มเหลว");
        }
  
        // doc.addFileToVFS("/fonts/thsarabunitalic.ttf", base64Font);
        doc.addFont("/fonts/thsarabun.ttf", "Sarabun", "normal");
        doc.addFont("/fonts/thsarabunitalic.ttf", "Sarabun", "italic");
        doc.addFont("/fonts/thsarabunbold.ttf", "Sarabun", "bold");
        doc.addFont("/fonts/thsarabunbolditalic.ttf", "Sarabun", "bolditalic");
  
        doc.setFont("Sarabun", "normal");
        fontLoaded = true;
        
        // --- Content ---
        const pageWidth = doc.internal.pageSize.getWidth();
        const margin = 5;
        let yPosition = 20;

        
        doc.setFontSize(18);
        // doc.setFontStyle('bold');

        if (fontLoaded) {
          doc.setFont("Sarabun", "bold"); // Use Sarabun for header if loaded
        } else {
          doc.setFont("helvetica", "bold"); // Fallback
        }

        doc.rect(5, yPosition-12, (pageWidth - 2 * margin), 20);


        const imgWidth = imgLogo.width;
        const imgHeight = imgLogo.height;

        // Add the image to the PDF
        doc.addImage(imgLogo, 'PNG', 10, 13, 35, 10); // Adjust position and dimensions

        doc.text(`Report ${plantName_}`, pageWidth / 2, yPosition, { align: 'center'});
        yPosition += lineHeight + 12;
  
        doc.setFontSize(16);

        if (fontLoaded) {
          doc.setFont("Sarabun", "normal"); // Use Sarabun for body text
        } else {
          doc.setFont("helvetica", "normal"); // Fallback
        }

        // if (receiptOrder) {
    
          // Date and Time
          // const orderDate = new Date(receiptOrder.create_at*1000);
          const orderDate = new Date();

          const formattedOrderDate = `${orderDate.getDate()}/${orderDate.getMonth() + 1}/${orderDate.getFullYear()}`;
          const formattedOrderTime = `${orderDate.getHours()}:${orderDate.getMinutes()}`;

          const rows2 = margin+60;
          const rows3 = margin+120;

          
          doc.text(`Unit : ${unit}`, margin, yPosition);
          
          yPosition += lineHeight+5;
          
          doc.text(`Period : ${period_value}`, margin, yPosition);
          doc.text(`Time Start : ${date_start}`, rows2, yPosition);
          doc.text(`Time End : ${date_end}`, rows3, yPosition);

          yPosition += lineHeight;

          // Add the chart image to the PDF
          const chartWidth = 200; // mm
          const chartHeight = (canvas.height / canvas.width) * chartWidth;
          const chartX = (doc.internal.pageSize.getWidth() - chartWidth) / 2;
          
          // yPosition += 10;
          doc.addImage(chartImage, 'PNG', chartX, yPosition, chartWidth, chartHeight);

          //===============================================================================
          yPosition += 8;

          // const datatable = [
          //   { number:1 , date: '2025/01/20', tank1: 14850 , tank2: 15897 ,tank12: 30702 , tank3: 13897 , tank3_1: 3000 , tank3_2: 10897 , tank4: 20657 , usepdf1: 8567 , usepdf2: 9587 , usepdf3: 9055},
          //   { number:2 , date: '2025/01/21', tank1: 14258 , tank2: 15687 ,tank12: 29945, tank3: 13597 , tank3_1: 3300 , tank3_2: 10297 , tank4: 19657 , usepdf1: 7956 , usepdf2: 8554 , usepdf3: 8754},
          //   { number:3 , date: '2025/01/22', tank1: 14369 , tank2: 15234 ,tank12: 29603, tank3: 13259 , tank3_1: 3200 , tank3_2: 10059 , tank4: 20321 , usepdf1: 9565 , usepdf2: 10658 , usepdf3: 1165},
          //   { number:4 , date: '2025/01/23', tank1: 14589 , tank2: 15789 ,tank12: 30378 , tank3: 13264 , tank3_1: 3260 , tank3_2: 10004 , tank4: 20358 , usepdf1: 10657 , usepdf2: 10268 , usepdf3: 10324},
          //   { number:5 , date: '2025/01/24', tank1: 14268 , tank2: 15324 ,tank12: 29592 , tank3: 13254 , tank3_1: 3250 , tank3_2: 10004 , tank4: 19354 , usepdf1: 12555 , usepdf2: 12567 , usepdf3: 9587},
          // ];

          // Define columns and rows for the table
          const tableColumn = ["Number", "Date",`Fill\nTANK 1\n${plantName_}` , `Fill\nTANK 2\n${plantName_}` , `Fill\nTANK 1,2\nSummary` ,`Mixer\nTANK 3\nTotal`,`Mixer\nTANK 3\n${plantName_}`,`${'Mixer\nTANK 3\nRO'}`, `Store\nTANK 4`, `Transfer\n${'USE PD1'}`, `Transfer\n${'USE PD2'}`, `Transfer\n${'USE PD3'}`];
          const tableRows = datatable.map((item) => [item.number, item.date_time, item.tank1, item.tank2, item.tank12, item.tank3, item.tank3_1, item.tank3_2, item.tank4, item.usepd1, item.usepd2, item.usepd3]);

          // Add the table to the document
          (doc as any).autoTable({
            head: [tableColumn],
            body: tableRows,
            theme: 'grid',
            // showFooter: 'everyPage',
            startY: yPosition+chartHeight,
             // กำหนดความกว้างรวมของตาราง
            tableWidth: 'auto', // 'wrap' (พอดีเนื้อหา), 'auto' (เต็มหน้ากระดาษ), หรือกำหนดเป็นตัวเลข
            // กำหนดความกว้างของแต่ละคอลัมน์
            margin: { top: 20, left: 5, right: 5 },
            headStyles: {
              fontSize: 8,
              valign: 'middle',
              halign: 'center', // This aligns the text in the header cells to the center
              fillColor: [240, 240, 240], // Light gray background for the header
              textColor: [0, 0, 0] // Black text for the header
            },
            bodyStyles: {
              halign: 'center' // This aligns the text in the body cells to the center
            },
            styles: {
              fontSize: 8,
              cellPadding: 2,
              lineColor: [200, 200, 200], // Light gray borders for all cells
              lineWidth: 0.1 // Thin lines
            },
          });

          //===============================================================================

          yPosition += lineHeight+chartHeight;

          // Get the total number of pages after all content has been added
          const totalPages = doc.internal.getNumberOfPages();

          // Get the current date in a desired format
          const today = new Date();
          const date = today.getDate() + '/' + (today.getMonth() + 1) + '/' + today.getFullYear();

          // Loop through each page and add the footer
          for (let i = 1; i <= totalPages; i++) {
            doc.setPage(i);
            doc.setFontSize(12); // Set font size for the footer

            // Add the page number on the right
            doc.text(`Page ${i} of ${totalPages}`, doc.internal.pageSize.getWidth()-7, doc.internal.pageSize.getHeight() - 6, { align: 'right' });

            // Add the date on the left
            // doc.text(`Date: ${date}`, 10, doc.internal.pageSize.getHeight() - 10);
          }
          // doc.save(`my_document${format(new Date(), 'yyyy-MM-dd')}.pdf`);
          // --- Save the PDF ---
          // doc.save(`receipt_${receiptOrder.receiptnumber}.pdf`);
          // doc.output('dataurlnewwindow', { filename: `receipt_${receiptOrder.receiptnumber}.pdf` }); // Use output for preview
          // const pdfDataUri = doc.output('datauristring');
          // doc.save(`Report ${plantName_} ${format(new Date(), 'yyyy-MM-dd')}.pdf`);
          const pdfDataUri = await doc.output('datauristring');
          // window.open(pdfDataUri);
          
          setPdfPreviewUrl(pdfDataUri)
    
          // setIsLoading(false);
    
          // setIsPdfModalOpen(true);
        // }
      // });
        return "New PDF Generated";
      
      // setIsLoading(false);
    } catch (error) {

      console.error("Error loading or adding font to jsPDF:", error);
      // Swal.fire('ข้อผิดพลาด', `${error instanceof Error ? error.message : String(error)}`, 'error');

    }

  
}
