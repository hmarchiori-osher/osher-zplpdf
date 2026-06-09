"use client";

import { useState } from "react";
import Image from "next/image";
import ZplInput from "@/components/ZplInput";
import LabelPreview from "@/components/LabelPreview";
import DownloadPanel from "@/components/DownloadPanel";

export default function Home() {
  const [zpl, setZpl] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleConvert = async () => {
    if (!zpl.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/convert", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ zpl }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Erro desconhecido");
      setImage(data.image);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Erro ao converter ZPL");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Print styles: only show the label, sized exactly 10x15cm, no margins */}
      <style>{`
        @media print {
          body > * { display: none !important; }
          #print-area {
            display: block !important;
            position: fixed;
            top: 0; left: 0;
            width: 10cm;
            height: 15cm;
            margin: 0;
            padding: 0;
            border: none !important;
            box-shadow: none !important;
          }
          #print-area img {
            width: 10cm;
            height: 15cm;
            object-fit: contain;
          }
          @page {
            size: 10cm 15cm;
            margin: 0;
          }
        }
      `}</style>

      <main className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 py-10 px-4">
        <div className="max-w-2xl mx-auto flex flex-col gap-8">
          {/* Header */}
          <div className="flex flex-col items-center gap-3">
            <Image
              src="/osher-logo.png"
              alt="Osher Technologies"
              width={180}
              height={60}
              priority
              className="object-contain"
            />
            <div className="text-center">
              <h1 className="text-3xl font-bold text-gray-900 tracking-tight">
                ZPL → PDF
              </h1>
              <p className="mt-1 text-gray-500 text-sm">
                Converta etiquetas ZPL para PDF, PNG ou impressão direta
              </p>
            </div>
          </div>

          {/* Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 flex flex-col gap-6">
            <ZplInput value={zpl} onChange={setZpl} />

            <button
              onClick={handleConvert}
              disabled={loading || !zpl.trim()}
              className="w-full py-3 bg-blue-600 text-white font-semibold rounded-xl hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? "Convertendo..." : "Visualizar"}
            </button>

            {error && (
              <div className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg p-3">
                {error}
              </div>
            )}

            <LabelPreview imageBase64={image} loading={loading} />

            <DownloadPanel imageBase64={image} />
          </div>

          <p className="text-center text-xs text-gray-400">
            Renderização via{" "}
            <a
              href="https://labelary.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-gray-600"
            >
              Labelary API
            </a>
          </p>
        </div>
      </main>
    </>
  );
}
