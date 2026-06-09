"use client";

import { useRef } from "react";

interface Props {
  value: string;
  onChange: (val: string) => void;
}

export default function ZplInput({ value, onChange }: Props) {
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onChange(reader.result as string);
    reader.readAsText(file);
  };

  return (
    <div className="flex flex-col gap-3">
      <label className="text-sm font-medium text-gray-700">Código ZPL</label>
      <textarea
        className="w-full h-48 p-3 text-sm font-mono border border-gray-300 rounded-lg resize-y focus:outline-none focus:ring-2 focus:ring-blue-500 bg-gray-50"
        placeholder="Cole o código ZPL aqui..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-500">ou</span>
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          className="text-sm text-blue-600 underline hover:text-blue-800"
        >
          Carregar arquivo .zpl
        </button>
        <input
          ref={fileRef}
          type="file"
          accept=".zpl,.txt"
          className="hidden"
          onChange={handleFile}
        />
      </div>
    </div>
  );
}
