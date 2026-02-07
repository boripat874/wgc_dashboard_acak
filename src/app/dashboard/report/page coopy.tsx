'use client';
import React, { useState, useEffect } from 'react';
import Header from '@/components/common/Header';
import SectionChoose from '@/components/sectionChoose';
import { format } from 'date-fns';
import { Forms1, Forms2, Forms4 } from '@/components/report/forms'; // ใช้ Forms รวมที่เคยให้ไป
import { Forms1csv, Forms2csv, Forms4csv } from '@/components/report/formsCsv';

const ReportPage = () => {
  // Global State
  const [modalOpen, setModalOpen] = useState(false);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  // Header State
  const [headerStart, setHeaderStart] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [headerEnd, setHeaderEnd] = useState(format(new Date(), 'yyyy-MM-dd'));

  // --- Alkaline States ---
  // Received
  const [alkRecTank, setAlkRecTank] = useState("12");
  const [alkRecUnit, setAlkRecUnit] = useState("kg");
  const [alkRecAgg, setAlkRecAgg] = useState("perday");
  const [alkRecPeriod, setAlkRecPeriod] = useState("this7days");
  const [alkRecStart, setAlkRecStart] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [alkRecEnd, setAlkRecEnd] = useState(format(new Date(), 'yyyy-MM-dd'));

  // Mixed
  const [alkMixUnit, setAlkMixUnit] = useState("kg");
  const [alkMixAgg, setAlkMixAgg] = useState("perday");
  const [alkMixPeriod, setAlkMixPeriod] = useState("this7days");
  const [alkMixStart, setAlkMixStart] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [alkMixEnd, setAlkMixEnd] = useState(format(new Date(), 'yyyy-MM-dd'));

  // Used
  const [alkUsedUnit, setAlkUsedUnit] = useState("kg");
  const [alkUsedPlant, setAlkUsedPlant] = useState("PD1");
  const [alkUsedAgg, setAlkUsedAgg] = useState("perday");
  const [alkUsedPeriod, setAlkUsedPeriod] = useState("this7days");
  const [alkUsedStart, setAlkUsedStart] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [alkUsedEnd, setAlkUsedEnd] = useState(format(new Date(), 'yyyy-MM-dd'));

  // --- Acid States ---
  // Received
  const [acidRecTank, setAcidRecTank] = useState("12");
  const [acidRecUnit, setAcidRecUnit] = useState("kg");
  const [acidRecAgg, setAcidRecAgg] = useState("perday");
  const [acidRecPeriod, setAcidRecPeriod] = useState("this7days");
  const [acidRecStart, setAcidRecStart] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [acidRecEnd, setAcidRecEnd] = useState(format(new Date(), 'yyyy-MM-dd'));

  // Mixed
  const [acidMixUnit, setAcidMixUnit] = useState("kg");
  const [acidMixAgg, setAcidMixAgg] = useState("perday");
  const [acidMixPeriod, setAcidMixPeriod] = useState("this7days");
  const [acidMixStart, setAcidMixStart] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [acidMixEnd, setAcidMixEnd] = useState(format(new Date(), 'yyyy-MM-dd'));

  // Used
  const [acidUsedUnit, setAcidUsedUnit] = useState("kg");
  const [acidUsedPlant, setAcidUsedPlant] = useState("PD1");
  const [acidUsedAgg, setAcidUsedAgg] = useState("perday");
  const [acidUsedPeriod, setAcidUsedPeriod] = useState("this7days");
  const [acidUsedStart, setAcidUsedStart] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [acidUsedEnd, setAcidUsedEnd] = useState(format(new Date(), 'yyyy-MM-dd'));


  // Handlers
  const openModal = (url: string) => {
    setPdfUrl(url);
    setModalOpen(true);
  };
  const closeModal = () => {
    setModalOpen(false);
    setPdfUrl(null);
  };

  // Alkaline Handlers
  const handleAlkRecPDF = () => Forms1(openModal, "Alkaline", alkRecTank, alkRecUnit, alkRecAgg, alkRecPeriod, alkRecStart, alkRecEnd);
  const handleAlkRecCSV = () => Forms1csv("Alkaline", alkRecTank, alkRecUnit, alkRecAgg, alkRecPeriod, alkRecStart, alkRecEnd);
  
  const handleAlkMixPDF = () => Forms2(openModal, "Alkaline", "3", alkMixUnit, alkMixAgg, alkMixPeriod, alkMixStart, alkMixEnd);
  const handleAlkMixCSV = () => Forms2csv("Alkaline", "3", alkMixUnit, alkMixAgg, alkMixPeriod, alkMixStart, alkMixEnd);

  const handleAlkUsedPDF = () => Forms4(openModal, "Alkaline", alkUsedPlant, alkUsedUnit, alkUsedAgg, alkUsedPeriod, alkUsedStart, alkUsedEnd);
  const handleAlkUsedCSV = () => Forms4csv("Alkaline", alkUsedPlant, alkUsedUnit, alkUsedAgg, alkUsedPeriod, alkUsedStart, alkUsedEnd);

  // Acid Handlers
  const handleAcidRecPDF = () => Forms1(openModal, "Acid", acidRecTank, acidRecUnit, acidRecAgg, acidRecPeriod, acidRecStart, acidRecEnd);
  const handleAcidRecCSV = () => Forms1csv("Acid", acidRecTank, acidRecUnit, acidRecAgg, acidRecPeriod, acidRecStart, acidRecEnd);

  const handleAcidMixPDF = () => Forms2(openModal, "Acid", "3", acidMixUnit, acidMixAgg, acidMixPeriod, acidMixStart, acidMixEnd);
  const handleAcidMixCSV = () => Forms2csv("Acid", "3", acidMixUnit, acidMixAgg, acidMixPeriod, acidMixStart, acidMixEnd);

  const handleAcidUsedPDF = () => Forms4(openModal, "Acid", acidUsedPlant, acidUsedUnit, acidUsedAgg, acidUsedPeriod, acidUsedStart, acidUsedEnd);
  const handleAcidUsedCSV = () => Forms4csv("Acid", acidUsedPlant, acidUsedUnit, acidUsedAgg, acidUsedPeriod, acidUsedStart, acidUsedEnd);


  return (
    <div className="bg-[#EDE0EC] min-h-screen flex flex-col gap-2 justify-start items-center text-gray-800">
      <Header 
        date_start={headerStart} 
        date_end={headerEnd} 
        onChangePeriod={() => {}} 
        onChangeDate_start={setHeaderStart} 
        onChangeDate_end={setHeaderEnd} 
        pagereport={true}
      />

      <div className="w-full p-4">
        <div className="flex flex-col gap-4 w-full h-auto bg-[#5E5E5E] rounded-[10px] p-4">
            
            {/* Grid Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                
                {/* Column 1: Alkaline */}
                <div className="flex flex-col gap-4">
                    <SectionChoose 
                        plantName="Alkaline" sectionName="Received" title="NaOH Received"
                        tank={alkRecTank} unit={alkRecUnit} aggregation={alkRecAgg} period={alkRecPeriod} date_start={alkRecStart} date_end={alkRecEnd}
                        onChangeTank={setAlkRecTank} onChangeUnit={setAlkRecUnit} onChangeAggregation={setAlkRecAgg} onChangePeriod={setAlkRecPeriod} onChangeDate_start={setAlkRecStart} onChangeDate_end={setAlkRecEnd}
                        onClickPDF={handleAlkRecPDF} onClickCSV={handleAlkRecCSV}
                    />
                    <SectionChoose 
                        plantName="Alkaline" sectionName="Mixer" title="NaOH Mixer"
                        unit={alkMixUnit} aggregation={alkMixAgg} period={alkMixPeriod} date_start={alkMixStart} date_end={alkMixEnd}
                        onChangeUnit={setAlkMixUnit} onChangeAggregation={setAlkMixAgg} onChangePeriod={setAlkMixPeriod} onChangeDate_start={setAlkMixStart} onChangeDate_end={setAlkMixEnd}
                        onClickPDF={handleAlkMixPDF} onClickCSV={handleAlkMixCSV}
                    />
                     <SectionChoose 
                        plantName="Alkaline" sectionName="Used" title="NaOH Used"
                        unit={alkUsedUnit} plantUse={alkUsedPlant} aggregation={alkUsedAgg} period={alkUsedPeriod} date_start={alkUsedStart} date_end={alkUsedEnd}
                        onChangeUnit={setAlkUsedUnit} onChangePlantUse={setAlkUsedPlant} onChangeAggregation={setAlkUsedAgg} onChangePeriod={setAlkUsedPeriod} onChangeDate_start={setAlkUsedStart} onChangeDate_end={setAlkUsedEnd}
                        onClickPDF={handleAlkUsedPDF} onClickCSV={handleAlkUsedCSV}
                    />
                </div>

                {/* Column 2: Acid */}
                <div className="flex flex-col gap-4">
                    <SectionChoose 
                        plantName="Acid" sectionName="Received" title="HCl Received"
                        tank={acidRecTank} unit={acidRecUnit} aggregation={acidRecAgg} period={acidRecPeriod} date_start={acidRecStart} date_end={acidRecEnd}
                        onChangeTank={setAcidRecTank} onChangeUnit={setAcidRecUnit} onChangeAggregation={setAcidRecAgg} onChangePeriod={setAcidRecPeriod} onChangeDate_start={setAcidRecStart} onChangeDate_end={setAcidRecEnd}
                        onClickPDF={handleAcidRecPDF} onClickCSV={handleAcidRecCSV}
                    />
                     <SectionChoose 
                        plantName="Acid" sectionName="Mixer" title="HCl Mixer"
                        unit={acidMixUnit} aggregation={acidMixAgg} period={acidMixPeriod} date_start={acidMixStart} date_end={acidMixEnd}
                        onChangeUnit={setAcidMixUnit} onChangeAggregation={setAcidMixAgg} onChangePeriod={setAcidMixPeriod} onChangeDate_start={setAcidMixStart} onChangeDate_end={setAcidMixEnd}
                        onClickPDF={handleAcidMixPDF} onClickCSV={handleAcidMixCSV}
                    />
                    <SectionChoose 
                        plantName="Acid" sectionName="Used" title="HCl Used"
                        unit={acidUsedUnit} plantUse={acidUsedPlant} aggregation={acidUsedAgg} period={acidUsedPeriod} date_start={acidUsedStart} date_end={acidUsedEnd}
                        onChangeUnit={setAcidUsedUnit} onChangePlantUse={setAcidUsedPlant} onChangeAggregation={setAcidUsedAgg} onChangePeriod={setAcidUsedPeriod} onChangeDate_start={setAcidUsedStart} onChangeDate_end={setAcidUsedEnd}
                        onClickPDF={handleAcidUsedPDF} onClickCSV={handleAcidUsedCSV}
                    />
                </div>

            </div>
        </div>
      </div>

      {/* PDF Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-4 rounded-lg w-[90%] h-[90%] relative flex flex-col">
            <button onClick={closeModal} className="absolute top-2 right-4 text-2xl font-bold z-10">✕</button>
            <iframe src={pdfUrl || ''} className="w-full h-full rounded" title="PDF Preview" />
          </div>
        </div>
      )}

    </div>
  );
};

export default ReportPage;