"use client";

interface Props {
  imageBase64: string | null;
  loading: boolean;
}

export default function LabelPreview({ imageBase64, loading }: Props) {
  if (loading) {
    return (
      <div className="flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg bg-gray-50 h-64">
        <div className="flex flex-col items-center gap-2 text-gray-400">
          <svg className="animate-spin h-8 w-8" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
          </svg>
          <span className="text-sm">Gerando preview...</span>
        </div>
      </div>
    );
  }

  if (!imageBase64) {
    return (
      <div className="flex items-center justify-center border-2 border-dashed border-gray-200 rounded-lg bg-gray-50 h-64">
        <p className="text-sm text-gray-400">O preview aparecerá aqui</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">
        Preview &mdash; 10 &times; 15 cm (4&quot; &times; 6&quot;)
      </p>
      {/*
        Labelary returns 4x6 inch at 8dpmm = ~906x1134px.
        We display it contained in a fixed-height box to simulate real size.
      */}
      <div
        id="print-area"
        className="border border-gray-300 shadow-sm rounded"
        style={{ width: 284, height: 426 }} /* ~10x15 cm at 96dpi */
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageBase64}
          alt="Label preview"
          className="w-full h-full object-contain"
        />
      </div>
    </div>
  );
}
