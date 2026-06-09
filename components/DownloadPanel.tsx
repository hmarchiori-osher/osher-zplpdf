"use client";

import { jsPDF } from "jspdf";

interface Props {
  imageBase64: string | null;
}

export default function DownloadPanel({ imageBase64 }: Props) {
  if (!imageBase64) return null;

  const downloadPdf10x15 = () => {
    const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: [100, 150] });
    pdf.addImage(imageBase64, "PNG", 0, 0, 100, 150);
    pdf.save("etiqueta-10x15.pdf");
  };

  const downloadPdfA4 = () => {
    // A4: 210x297mm. Two 100x150mm labels side by side with small margins.
    const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
    pdf.addImage(imageBase64, "PNG", 5, 5, 100, 150);
    pdf.addImage(imageBase64, "PNG", 108, 5, 100, 150);
    pdf.save("etiquetas-a4.pdf");
  };

  const downloadPng = () => {
    const a = document.createElement("a");
    a.href = imageBase64;
    a.download = "etiqueta.png";
    a.click();
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-wrap gap-3 justify-center">
      <button
        onClick={downloadPdf10x15}
        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
      >
        <PdfIcon />
        PDF 10×15cm
      </button>
      <button
        onClick={downloadPdfA4}
        className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
      >
        <PdfIcon />
        PDF A4 (2 etiquetas)
      </button>
      <button
        onClick={downloadPng}
        className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white text-sm font-medium rounded-lg hover:bg-gray-700 transition-colors"
      >
        <ImgIcon />
        PNG
      </button>
      <button
        onClick={handlePrint}
        className="flex items-center gap-2 px-4 py-2 border border-gray-400 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-100 transition-colors"
      >
        <PrintIcon />
        Imprimir
      </button>
    </div>
  );
}

function PdfIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
    </svg>
  );
}

function ImgIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14M14 8h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
    </svg>
  );
}

function PrintIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
        d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
    </svg>
  );
}
