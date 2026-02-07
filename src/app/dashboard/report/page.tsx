'use client';
import React, { useState, useEffect } from 'react';
import Header from '@/components/common/Header';
import { format } from 'date-fns';

// --- Imports ตามที่คุณแจ้ง ---
import SectionChoose from '@/components/sectionChoose';
import SectionChooseAll from '@/components/sectionChooseAll'; // สันนิษฐานว่าเป็น Component สำหรับเลือกแบบรวม

// PDF Generators
import Forms0 from '@/components/reportPdf/forms0'; // อาจจะเป็น Summary หรือฟอร์มพิเศษ
import Forms1 from '@/components/reportPdf/forms1'; // Received
import Forms2 from '@/components/reportPdf/forms2'; // Mixed
import Forms3 from '@/components/reportPdf/forms3'; // Summary?
import Forms4 from '@/components/reportPdf/forms4'; // Used

// CSV Generators (Folder: reprotCSV)
import Forms0csv from '@/components/reprotCSV/form0csv';
import Forms1csv from '@/components/reprotCSV/form1csv';
import Forms2csv from '@/components/reprotCSV/form2csv';
import Forms3csv from '@/components/reprotCSV/form3csv';
import Forms4csv from '@/components/reprotCSV/form4csv';

const ReportPage = () => {
  // Global State
  const [modalOpen, setModalOpen] = useState(false);
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  // Header State
  const [headerStart, setHeaderStart] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [headerEnd, setHeaderEnd] = useState(format(new Date(), 'yyyy-MM-dd'));

  // ==========================================
  // Alkaline States (NaOH)
  // ==========================================
  // 1. Received
  const [alkRecTank, setAlkRecTank] = useState("12");
  const [alkRecUnit, setAlkRecUnit] = useState("kg");
  const [alkRecAgg, setAlkRecAgg] = useState("perday");
  const [alkRecPeriod, setAlkRecPeriod] = useState("this7days");
  const [alkRecStart, setAlkRecStart] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [alkRecEnd, setAlkRecEnd] = useState(format(new Date(), 'yyyy-MM-dd'));

  // 2. Mixer
  const [alkMixUnit, setAlkMixUnit] = useState("kg");
  const [alkMixAgg, setAlkMixAgg] = useState("perday");
  const [alkMixPeriod, setAlkMixPeriod] = useState("this7days");
  const [alkMixStart, setAlkMixStart] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [alkMixEnd, setAlkMixEnd] = useState(format(new Date(), 'yyyy-MM-dd'));

  // 4. Used
  const [alkUsedUnit, setAlkUsedUnit] = useState("kg");
  const [alkUsedPlant, setAlkUsedPlant] = useState("PD1");
  const [alkUsedAgg, setAlkUsedAgg] = useState("perday");
  const [alkUsedPeriod, setAlkUsedPeriod] = useState("this7days");
  const [alkUsedStart, setAlkUsedStart] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [alkUsedEnd, setAlkUsedEnd] = useState(format(new Date(), 'yyyy-MM-dd'));

  // ==========================================
  // Acid States (HCI)
  // ==========================================
  // 1. Received
  const [acidRecTank, setAcidRecTank] = useState("12");
  const [acidRecUnit, setAcidRecUnit] = useState("kg");
  const [acidRecAgg, setAcidRecAgg] = useState("perday");
  const [acidRecPeriod, setAcidRecPeriod] = useState("this7days");
  const [acidRecStart, setAcidRecStart] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [acidRecEnd, setAcidRecEnd] = useState(format(new Date(), 'yyyy-MM-dd'));

  // 2. Mixer
  const [acidMixUnit, setAcidMixUnit] = useState("kg");
  const [acidMixAgg, setAcidMixAgg] = useState("perday");
  const [acidMixPeriod, setAcidMixPeriod] = useState("this7days");
  const [acidMixStart, setAcidMixStart] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [acidMixEnd, setAcidMixEnd] = useState(format(new Date(), 'yyyy-MM-dd'));

  // 4. Used
  const [acidUsedUnit, setAcidUsedUnit] = useState("kg");
  const [acidUsedPlant, setAcidUsedPlant] = useState("PD1");
  const [acidUsedAgg, setAcidUsedAgg] = useState("perday");
  const [acidUsedPeriod, setAcidUsedPeriod] = useState("this7days");
  const [acidUsedStart, setAcidUsedStart] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [acidUsedEnd, setAcidUsedEnd] = useState(format(new Date(), 'yyyy-MM-dd'));

  // Modal Handlers
  const openModal = (url: string) => {
    setPdfUrl(url);
    setModalOpen(true);
  };
  const closeModal = () => {
    setModalOpen(false);
    setPdfUrl(null);
  };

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
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                
                {/* === Alkaline Column === */}
                <div className="flex flex-col gap-4 h-[780px]">
                    {/* Form 1: Received */}
                    <SectionChoose 
                        plantName="Alkaline" sectionName="Received" title="NaOH Received"
                        tank={alkRecTank} unit={alkRecUnit} aggregation={alkRecAgg} period={alkRecPeriod} date_start={alkRecStart} date_end={alkRecEnd}
                        onChangeTank={setAlkRecTank} onChangeUnit={setAlkRecUnit} onChangeAggregation={setAlkRecAgg} onChangePeriod={setAlkRecPeriod} onChangeDate_start={setAlkRecStart} onChangeDate_end={setAlkRecEnd}
                        onClickPDF={() => Forms1(openModal, "Alkaline", alkRecTank, alkRecUnit, alkRecAgg, alkRecPeriod, alkRecStart, alkRecEnd)} 
                        onClickCSV={() => Forms1csv("Alkaline", alkRecTank, alkRecUnit, alkRecAgg, alkRecPeriod, alkRecStart, alkRecEnd)}
                    />
                    
                    {/* Form 2: Mixer */}
                    <SectionChoose 
                        plantName="Alkaline" sectionName="Mixer" title="NaOH Mixer"
                        unit={alkMixUnit} aggregation={alkMixAgg} period={alkMixPeriod} date_start={alkMixStart} date_end={alkMixEnd}
                        onChangeUnit={setAlkMixUnit} onChangeAggregation={setAlkMixAgg} onChangePeriod={setAlkMixPeriod} onChangeDate_start={setAlkMixStart} onChangeDate_end={setAlkMixEnd}
                        onClickPDF={() => Forms2(openModal, "Alkaline", "3", alkMixUnit, alkMixAgg, alkMixPeriod, alkMixStart, alkMixEnd)} 
                        onClickCSV={() => Forms2csv("Alkaline", "3", alkMixUnit, alkMixAgg, alkMixPeriod, alkMixStart, alkMixEnd)}
                    />

                    {/* Form 4: Used */}
                    <SectionChoose 
                        plantName="Alkaline" sectionName="Used" title="NaOH Used"
                        unit={alkUsedUnit} plantUse={alkUsedPlant} aggregation={alkUsedAgg} period={alkUsedPeriod} date_start={alkUsedStart} date_end={alkUsedEnd}
                        onChangeUnit={setAlkUsedUnit} onChangePlantUse={setAlkUsedPlant} onChangeAggregation={setAlkUsedAgg} onChangePeriod={setAlkUsedPeriod} onChangeDate_start={setAlkUsedStart} onChangeDate_end={setAlkUsedEnd}
                        onClickPDF={() => Forms4(openModal, "Alkaline", alkUsedPlant, alkUsedUnit, alkUsedAgg, alkUsedPeriod, alkUsedStart, alkUsedEnd)} 
                        onClickCSV={() => Forms4csv("Alkaline", alkUsedPlant, alkUsedUnit, alkUsedAgg, alkUsedPeriod, alkUsedStart, alkUsedEnd)}
                    />
                </div>

                {/* === Acid Column === */}
                <div className="flex flex-col gap-4">
                    {/* Form 1: Received */}
                    <SectionChoose 
                        plantName="Acid" sectionName="Received" title="HCl Received"
                        tank={acidRecTank} unit={acidRecUnit} aggregation={acidRecAgg} period={acidRecPeriod} date_start={acidRecStart} date_end={acidRecEnd}
                        onChangeTank={setAcidRecTank} onChangeUnit={setAcidRecUnit} onChangeAggregation={setAcidRecAgg} onChangePeriod={setAcidRecPeriod} onChangeDate_start={setAcidRecStart} onChangeDate_end={setAcidRecEnd}
                        onClickPDF={() => Forms1(openModal, "Acid", acidRecTank, acidRecUnit, acidRecAgg, acidRecPeriod, acidRecStart, acidRecEnd)} 
                        onClickCSV={() => Forms1csv("Acid", acidRecTank, acidRecUnit, acidRecAgg, acidRecPeriod, acidRecStart, acidRecEnd)}
                    />

                    {/* Form 2: Mixer */}
                    <SectionChoose 
                        plantName="Acid" sectionName="Mixer" title="HCl Mixer"
                        unit={acidMixUnit} aggregation={acidMixAgg} period={acidMixPeriod} date_start={acidMixStart} date_end={acidMixEnd}
                        onChangeUnit={setAcidMixUnit} onChangeAggregation={setAcidMixAgg} onChangePeriod={setAcidMixPeriod} onChangeDate_start={setAcidMixStart} onChangeDate_end={setAcidMixEnd}
                        onClickPDF={() => Forms2(openModal, "Acid", "3", acidMixUnit, acidMixAgg, acidMixPeriod, acidMixStart, acidMixEnd)} 
                        onClickCSV={() => Forms2csv("Acid", "3", acidMixUnit, acidMixAgg, acidMixPeriod, acidMixStart, acidMixEnd)}
                    />

                    {/* Form 4: Used */}
                    <SectionChoose 
                        plantName="Acid" sectionName="Used" title="HCl Used"
                        unit={acidUsedUnit} plantUse={acidUsedPlant} aggregation={acidUsedAgg} period={acidUsedPeriod} date_start={acidUsedStart} date_end={acidUsedEnd}
                        onChangeUnit={setAcidUsedUnit} onChangePlantUse={setAcidUsedPlant} onChangeAggregation={setAcidUsedAgg} onChangePeriod={setAcidUsedPeriod} onChangeDate_start={setAcidUsedStart} onChangeDate_end={setAcidUsedEnd}
                        onClickPDF={() => Forms4(openModal, "Acid", acidUsedPlant, acidUsedUnit, acidUsedAgg, acidUsedPeriod, acidUsedStart, acidUsedEnd)} 
                        onClickCSV={() => Forms4csv("Acid", acidUsedPlant, acidUsedUnit, acidUsedAgg, acidUsedPeriod, acidUsedStart, acidUsedEnd)}
                    />
                </div>

            </div>
        </div>
      </div>

      {/* PDF Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 p-4">
          <div className="bg-white rounded-lg w-full max-w-6xl h-[90vh] flex flex-col relative">
            <button onClick={closeModal} className="absolute top-2 right-4 text-3xl font-bold z-10 hover:text-red-500">&times;</button>
            <iframe src={pdfUrl || ''} className="w-full h-full rounded-lg" title="PDF Preview" />
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportPage;