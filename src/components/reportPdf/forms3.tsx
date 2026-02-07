import React from 'react'
import { useState } from 'react';
import ReactDOM from 'react-dom/client';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,LabelList, LineChart, Line, Cell } from 'recharts';
import axios from 'axios';
import Swal from 'sweetalert2';
import { format } from 'date-fns';
import html2canvas from 'html2canvas';
import Logo from 'public/report/Logo.png';

import jsPDF from 'jspdf';
import { applyPlugin } from 'jspdf-autotable';
import { rgba } from 'framer-motion';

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

// Sample data for the chart
const data = [
  { date: '08/08', value: 4000 },
  { date: '08/09', value: 3000 },
  { date: '08/10', value: 5000 },
  { date: '08/11', value: 2780 },
  { date: '08/12', value: 1890 },
];

export default async function Forms3(
  setPdfPreviewUrl: (pdfDataUri: string) => void, 
  plantName: string,
  tank: string = "4",
  unit: string = "Liter",
  aggregation: string = "perday",
  period: string = "1day",
  date_start: string = format(new Date(), 'yyyy-MM-dd'),
  date_end: string = format(new Date(), 'yyyy-MM-dd')
) {

  // const [receiptOrder, setReceipt] = useState<report>();

    try {

      var plantName_ = "";
      var bgcolor_ = "#6FD195";

      if(plantName === "Alkaline"){
        plantName_ = "NaOH";
        bgcolor_ = "#6FD195";
      }else if(plantName === "Acid"){
        plantName_ = "HCl";
        bgcolor_ = "#537FF1"; // Set a different background color for Acid
      }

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
                          <span className='pb-3'>{`${plantName_} (${unit})`}</span>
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
              <BarChart data={data}>
                  <CartesianGrid strokeDasharray="1 1" stroke="#D9D9D9" />
                  <XAxis dataKey="date" stroke="#000" fontSize={16} />
                  <YAxis stroke="#000" fontSize={16} />
                  <Bar dataKey="value" fill={`${bgcolor_}`} label={<CustomBarLabel />}>
                      {/* The LabelList component is removed */}
                  </Bar>
                  <Legend
                    verticalAlign="top"
                    align="center"
                    content={<CustomLegend payload={[{ color: `${bgcolor_}` }]} />}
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
      await new Promise(resolve => setTimeout(resolve, 1000)); 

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
          unit: "mm",
          // format: [80, totalHeight], // 80mm กว้าง, 297mm สูง (หรือปรับความสูงตามต้องการ)
          format: "a4",
        });

        doc.setProperties({
          title: `Use Mixed ${plantName_} ${format(new Date(), 'yyyy-MM-dd')}`,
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

        doc.text(`Store ${plantName_}`, pageWidth / 2, yPosition, { align: 'center'});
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

          doc.text(`Tank : ${tank}`, margin, yPosition);
          
          yPosition += lineHeight+5;
          
          doc.text(`Unit : ${unit}`, margin, yPosition);
          doc.text(`Data aggregation : ${aggregation}`, rows2, yPosition);
          // doc.text(`Period : ${period}`, rows3, yPosition);
          doc.text(`Period : 1 Day`, rows3, yPosition);

          yPosition += lineHeight+5;

          // doc.text(`Time Start : ${date_start}`, margin, yPosition);
          // doc.text(`Time End : ${date_end}`, rows2, yPosition);
          doc.text(`Time Start : 2025-08-08`, margin, yPosition);
          doc.text(`Time End : 2025-08-12`, rows2, yPosition);

          yPosition += lineHeight;

          // Add the chart image to the PDF
          const chartWidth = 200; // mm
          const chartHeight = (canvas.height / canvas.width) * chartWidth;
          const chartX = (doc.internal.pageSize.getWidth() - chartWidth) / 2;
          
          // yPosition += 10;
          doc.addImage(chartImage, 'PNG', chartX, yPosition, chartWidth, chartHeight);

          //===============================================================================
          yPosition += 8;

          const datatable = [
            { id: 1, date: "2025/08/08", timeStart: "00:00", timeStop: "23:59", value: 4000 },
            { id: 2, date: "2025/08/09", timeStart: "00:00", timeStop: "23:59", value: 3000 },
            { id: 3, date: "2025/08/10", timeStart: "00:00", timeStop: "23:59", value: 5000 },
            { id: 4, date: "2025/08/11", timeStart: "00:00", timeStop: "23:59", value: 2780 },
            { id: 5, date: "2025/08/12", timeStart: "00:00", timeStop: "23:59", value: 1890 },
          ];

          // Define columns and rows for the table
          const tableColumn = ["Number", "Date", "Time start","Time stop",`${plantName_} (${unit})`];
          const tableRows = datatable.map((item) => [item.id, item.date, item.timeStart, item.timeStop, item.value]);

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
              halign: 'center', // This aligns the text in the header cells to the center
              fillColor: [240, 240, 240], // Light gray background for the header
              textColor: [0, 0, 0] // Black text for the header
            },
            bodyStyles: {
              halign: 'center' // This aligns the text in the body cells to the center
            },
            styles: {
              fontSize: 10,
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
          doc.save(`Use Mixed ${plantName_} ${format(new Date(), 'yyyy-MM-dd')}.pdf`);
          const pdfDataUri = doc.output('datauristring');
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
