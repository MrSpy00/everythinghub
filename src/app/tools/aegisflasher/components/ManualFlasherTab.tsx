"use client";

import React, { useRef, useState, useEffect } from "react";
import {
  Upload,
  Plus,
  Trash2,
  FileCode,
  Zap,
  AlertTriangle,
  Layers,
  ChevronDown,
  Sliders,
} from "lucide-react";
import { ConnectionStatus, FlashPartitionFile } from "@/lib/flasher/types";
import { Language, useTranslation } from "@/lib/flasher/i18n";
import { FlasherSelect, FlasherSelectOption } from "./FlasherSelect";

export interface AdvancedFlashOptions {
  flashMode: "keep" | "dio" | "qio" | "dout" | "qout";
  flashFreq: "keep" | "80m" | "40m" | "26m" | "20m";
  flashSize: "keep" | "detect" | "512KB" | "1MB" | "2MB" | "4MB" | "8MB" | "16MB" | "32MB";
}

interface ManualFlasherTabProps {
  status: ConnectionStatus;
  files: FlashPartitionFile[];
  onAddFile: (file: File, offsetHex?: string) => void;
  onRemoveFile: (id: string) => void;
  onUpdateOffset: (id: string, offsetHex: string) => void;
  onApplyPreset: (presetId: string) => void;
  eraseAll: boolean;
  onToggleEraseAll: (val: boolean) => void;
  onStartFlashing: (options?: AdvancedFlashOptions) => void;
  progressPercent: number;
  currentStatusText: string;
  lang?: Language;
}

export const ManualFlasherTab: React.FC<ManualFlasherTabProps> = ({
  status,
  files,
  onAddFile,
  onRemoveFile,
  onUpdateOffset,
  onApplyPreset,
  eraseAll,
  onToggleEraseAll,
  onStartFlashing,
  progressPercent,
  currentStatusText,
  lang = "tr",
}) => {
  const t = useTranslation(lang);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const startTimeRef = useRef<number | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);

  // Advanced flashing options
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [flashMode, setFlashMode] = useState<"keep" | "dio" | "qio" | "dout" | "qout">("keep");
  const [flashFreq, setFlashFreq] = useState<"keep" | "80m" | "40m" | "26m" | "20m">("keep");
  const [flashSize, setFlashSize] = useState<"keep" | "detect" | "512KB" | "1MB" | "2MB" | "4MB" | "8MB" | "16MB" | "32MB">("keep");

  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | null = null;
    if (status === "flashing" || status === "erasing" || status === "reading") {
      if (startTimeRef.current === null) startTimeRef.current = Date.now();
      timer = setInterval(() => {
        setElapsedSeconds(
          Math.floor((Date.now() - (startTimeRef.current ?? Date.now())) / 1000)
        );
      }, 1000);
    } else {
      startTimeRef.current = null;
      setElapsedSeconds(0);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [status]);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      Array.from(e.dataTransfer.files).forEach((file) => onAddFile(file));
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const totalBytes = files.reduce((acc, f) => acc + f.sizeBytes, 0);

  // Speed estimation
  const bytesWritten = Math.round((totalBytes * progressPercent) / 100);
  const speedKbps =
    elapsedSeconds > 0 ? (bytesWritten / 1024 / elapsedSeconds).toFixed(1) : "0.0";
  const remainingSeconds =
    progressPercent > 0 && progressPercent < 100 && elapsedSeconds > 0
      ? Math.max(0, Math.round(((100 - progressPercent) / progressPercent) * elapsedSeconds))
      : 0;

  const handleTriggerFlash = () => {
    onStartFlashing({
      flashMode,
      flashFreq,
      flashSize,
    });
  };

  const flashModeOptions: FlasherSelectOption[] = [
    { value: "keep", label: lang === "tr" ? "keep (İmaj Başlığını Koru)" : "keep (From Image Header)", subtitle: lang === "tr" ? "Varsayılan ve en güvenli seçenek" : "Default and safest choice" },
    { value: "dio", label: "dio (Dual I/O)", subtitle: lang === "tr" ? "Tüm ESP32 modülleriyle %100 uyumlu" : "100% compatible with all ESP32/ESP8266", badge: "Tavsiye" },
    { value: "qio", label: "qio (Quad I/O)", subtitle: lang === "tr" ? "Yüksek performanslı 4-hatlı SPI" : "High speed 4-wire SPI" },
    { value: "dout", label: "dout (Dual Output)", subtitle: lang === "tr" ? "Eski ESP8266/ESP-01 kartları" : "Legacy ESP8266/ESP-01" },
    { value: "qout", label: "qout (Quad Output)", subtitle: lang === "tr" ? "4-hatlı çıkış modu" : "4-wire output mode" },
  ];

  const flashFreqOptions: FlasherSelectOption[] = [
    { value: "keep", label: lang === "tr" ? "keep (İmaj Ayarını Koru)" : "keep (From Image)", subtitle: lang === "tr" ? "Firmware başlığındaki hız" : "Speed defined in binary" },
    { value: "80m", label: "80 MHz", subtitle: lang === "tr" ? "Yüksek hızlı çalışma" : "High performance clock", badge: "Fast" },
    { value: "40m", label: "40 MHz", subtitle: lang === "tr" ? "Standart kararlı frekans" : "Standard compatibility clock" },
    { value: "26m", label: "26 MHz", subtitle: lang === "tr" ? "26MHz kristal kullanan kartlar" : "26MHz crystal boards" },
    { value: "20m", label: "20 MHz", subtitle: lang === "tr" ? "Düşük gürültülü yavaş mod" : "Low noise mode" },
  ];

  const flashSizeOptions: FlasherSelectOption[] = [
    { value: "keep", label: lang === "tr" ? "keep (İmaj Boyutunu Koru)" : "keep (From Image)" },
    { value: "detect", label: lang === "tr" ? "detect (Donanımdan Otomatik)" : "detect (Hardware Auto)", badge: "Auto" },
    { value: "4MB", label: "4 MB (32 Mbit)", subtitle: lang === "tr" ? "Standart ESP32-WROOM / NodeMCU" : "Standard ESP32-WROOM" },
    { value: "8MB", label: "8 MB (64 Mbit)", subtitle: lang === "tr" ? "ESP32-S3 / Genişletilmiş Flash" : "ESP32-S3 / Extended" },
    { value: "16MB", label: "16 MB (128 Mbit)", subtitle: lang === "tr" ? "ESP32-S3 / ESP32-WROVER Octal" : "ESP32-S3 Octal / WROVER" },
    { value: "2MB", label: "2 MB (16 Mbit)", subtitle: lang === "tr" ? "Kompakt modüller" : "Compact modules" },
    { value: "1MB", label: "1 MB (8 Mbit)", subtitle: lang === "tr" ? "ESP-01 / ESP8266 1MB" : "ESP-01 / ESP8266" },
  ];

  return (
    <div className="flex flex-col gap-6 w-full">
      {/* Presets Bar */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 p-4 rounded-3xl bg-zinc-950/70 border border-white/10 backdrop-blur-3xl shadow-xl">
        <span className="text-xs font-semibold text-zinc-300 flex items-center gap-1.5">
          <Layers className="w-4 h-4 text-violet-400" />
          {t("quick_presets")}
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onApplyPreset("esp32_4mb")}
            className="px-3.5 py-1.5 rounded-2xl text-xs font-semibold bg-white/[0.04] text-zinc-300 border border-white/10 hover:bg-white/[0.08] hover:text-white backdrop-blur-xl transition-all"
          >
            ESP32 Standart 4MB
          </button>
          <button
            type="button"
            onClick={() => onApplyPreset("esp32_s3")}
            className="px-3.5 py-1.5 rounded-2xl text-xs font-semibold bg-white/[0.04] text-zinc-300 border border-white/10 hover:bg-white/[0.08] hover:text-white backdrop-blur-xl transition-all"
          >
            ESP32-S3 (8MB/16MB)
          </button>
          <button
            type="button"
            onClick={() => onApplyPreset("m5sticks3_8mb")}
            className="px-3.5 py-1.5 rounded-2xl text-xs font-semibold bg-violet-500/15 text-violet-200 border border-violet-500/30 hover:bg-violet-500/25 hover:text-white backdrop-blur-xl transition-all"
          >
            M5StickS3 / BruceEvolution (0x0)
          </button>
          <button
            type="button"
            onClick={() => onApplyPreset("esp8266")}
            className="px-3.5 py-1.5 rounded-2xl text-xs font-semibold bg-white/[0.04] text-zinc-300 border border-white/10 hover:bg-white/[0.08] hover:text-white backdrop-blur-xl transition-all"
          >
            ESP8266 (0x0 Tek İmaj)
          </button>
          <button
            type="button"
            onClick={() => onApplyPreset("arduino_hex")}
            className="px-3.5 py-1.5 rounded-2xl text-xs font-semibold bg-white/[0.04] text-zinc-300 border border-white/10 hover:bg-white/[0.08] hover:text-white backdrop-blur-xl transition-all"
          >
            Arduino Intel HEX (.hex)
          </button>
          <button
            type="button"
            onClick={() => onApplyPreset("rp2040_uf2")}
            className="px-3.5 py-1.5 rounded-2xl text-xs font-semibold bg-white/[0.04] text-zinc-300 border border-white/10 hover:bg-white/[0.08] hover:text-white backdrop-blur-xl transition-all"
          >
            RP2040 Pico (.uf2)
          </button>
        </div>
      </div>

      {/* Drag & Drop File Zone */}
      <div
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onClick={() => fileInputRef.current?.click()}
        className="relative group cursor-pointer flex flex-col items-center justify-center p-8 rounded-3xl border-2 border-dashed border-white/15 hover:border-violet-500/50 bg-zinc-950/60 hover:bg-zinc-900/60 backdrop-blur-3xl transition-all duration-300 text-center shadow-2xl"
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept=".bin,.hex,.uf2"
          onChange={(e) => {
            if (e.target.files) {
              Array.from(e.target.files).forEach((file) => onAddFile(file));
            }
          }}
          className="hidden"
        />
        <div className="p-4 rounded-3xl bg-violet-500/10 border border-violet-500/20 text-violet-400 group-hover:scale-110 transition-transform mb-3">
          <Upload className="w-6 h-6" />
        </div>
        <h4 className="text-sm font-bold text-zinc-100">
          {t("dropzone_title")}
        </h4>
        <p className="text-xs text-zinc-400 max-w-md mt-1">
          {t("dropzone_desc")}
        </p>
      </div>

      {/* Partition Files List */}
      {files.length > 0 && (
        <div className="flex flex-col gap-3 p-6 rounded-3xl bg-zinc-950/70 border border-white/10 backdrop-blur-3xl shadow-2xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-zinc-300 uppercase tracking-wider">
              {t("partitions_to_write")} ({files.length} {t("files_count")} • {(totalBytes / 1024).toFixed(1)} KB)
            </span>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-1 text-xs font-semibold text-violet-300 hover:text-violet-200 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              {t("add_file")}
            </button>
          </div>

          <div className="flex flex-col gap-2">
            {files.map((file) => (
              <div
                key={file.id}
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-3.5 rounded-2xl bg-zinc-900/80 border border-white/5 hover:border-violet-500/30 transition-all"
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  <div className="p-2 rounded-xl bg-zinc-800 text-violet-400 shrink-0">
                    <FileCode className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs font-bold text-zinc-100 truncate" title={file.name}>
                      {file.name}
                    </span>
                    <span className="text-[10px] font-mono text-zinc-400">
                      {file.sizeBytes > 0
                        ? `${(file.sizeBytes / 1024).toFixed(1)} KB (${file.sizeBytes.toLocaleString()} ${t("bytes_unit")})`
                        : t("waiting_for_file")}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-auto shrink-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs text-zinc-400 font-mono">{t("offset_label")}</span>
                    <input
                      type="text"
                      value={file.offsetHex}
                      onChange={(e) => onUpdateOffset(file.id, e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                        }
                      }}
                      className="w-24 bg-zinc-950 border border-white/10 rounded-xl px-2 py-1 text-xs text-center font-mono text-violet-300 focus:outline-none focus:border-violet-500"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => onRemoveFile(file.id)}
                    className="p-1.5 rounded-lg text-zinc-500 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                    title={t("remove_file")}
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Advanced Flashing Settings Collapsible Panel */}
      <div className="flex flex-col rounded-3xl bg-zinc-950/70 border border-white/10 backdrop-blur-3xl shadow-xl overflow-hidden">
        <button
          type="button"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="flex items-center justify-between p-4 px-6 text-xs font-bold text-zinc-200 hover:bg-white/[0.04] transition-colors"
        >
          <span className="flex items-center gap-2">
            <Sliders className="w-4 h-4 text-violet-400" />
            {lang === "tr" ? "Gelişmiş Flaşlama Parametreleri (Flash Mode, Frequency, Size)" : "Advanced Flashing Parameters (Flash Mode, Frequency, Size)"}
          </span>
          <ChevronDown
            className={`w-4 h-4 text-zinc-400 transition-transform duration-200 ${
              showAdvanced ? "rotate-180" : ""
            }`}
          />
        </button>

        {showAdvanced && (
          <div className="p-6 pt-2 border-t border-white/5 grid grid-cols-1 md:grid-cols-3 gap-4 relative z-30 focus-within:z-50">
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-medium text-zinc-400">
                {lang === "tr" ? "Flaş Modu (SPI Flash Mode)" : "SPI Flash Mode"}
              </label>
              <FlasherSelect
                options={flashModeOptions}
                value={flashMode}
                onChange={(v) => setFlashMode(v as any)}
                size="sm"
                placement="auto"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-medium text-zinc-400">
                {lang === "tr" ? "Flaş Frekansı (SPI Speed)" : "SPI Flash Frequency"}
              </label>
              <FlasherSelect
                options={flashFreqOptions}
                value={flashFreq}
                onChange={(v) => setFlashFreq(v as any)}
                size="sm"
                placement="auto"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-medium text-zinc-400">
                {lang === "tr" ? "Flaş Boyutu (Flash Size Override)" : "Flash Size Override"}
              </label>
              <FlasherSelect
                options={flashSizeOptions}
                value={flashSize}
                onChange={(v) => setFlashSize(v as any)}
                size="sm"
                placement="auto"
              />
            </div>
          </div>
        )}
      </div>

      {/* Progress & Live Telemetry Panel (When Flashing) */}
      {(status === "flashing" || status === "erasing" || status === "reading") && (
        <div className="flex flex-col gap-3 p-6 rounded-3xl bg-zinc-950/80 border border-violet-500/40 backdrop-blur-3xl shadow-2xl animate-in fade-in">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-violet-300 flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-violet-400 animate-ping" />
              {currentStatusText || t("flash_writing_in_progress")}
            </span>
            <span className="font-mono text-sm font-bold text-violet-400">{progressPercent}%</span>
          </div>

          {/* Progress bar */}
          <div className="w-full h-3 rounded-full bg-zinc-900 border border-white/10 overflow-hidden relative">
            <div
              className="h-full rounded-full bg-violet-500 transition-all duration-300 shadow-[0_0_12px_#8b5cf6]"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Live Telemetry Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-[11px] font-mono text-zinc-400">
            <div className="flex flex-col">
              <span>{t("written_bytes")}</span>
              <span className="text-zinc-200 font-bold">
                {(bytesWritten / 1024).toFixed(1)} / {(totalBytes / 1024).toFixed(1)} KB
              </span>
            </div>
            <div className="flex flex-col">
              <span>{t("transfer_speed")}</span>
              <span className="text-emerald-400 font-bold">{speedKbps} KB/s</span>
            </div>
            <div className="flex flex-col">
              <span>{t("elapsed_time")}</span>
              <span className="text-zinc-200 font-bold">{elapsedSeconds}s</span>
            </div>
            <div className="flex flex-col">
              <span>{t("estimated_eta")}</span>
              <span className="text-indigo-300 font-bold">
                {remainingSeconds > 0 ? `~${remainingSeconds}s` : t("completing")}
              </span>
            </div>
          </div>
        </div>
      )}

      {(status === "flashing" || status === "erasing") && (
        <div className="flex items-center gap-2.5 p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-200">
          <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
          <span className="font-semibold">
            {lang === "tr"
              ? "Bağlantıyı KESMEYIN — yazım sürüyor. Bozuk firmware cihazı çökertebilir."
              : "Do NOT disconnect — write in progress. Interrupting may brick the device."}
          </span>
        </div>
      )}

      {/* Flashing Action Box */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-5 rounded-3xl bg-zinc-950/70 border border-white/10 backdrop-blur-3xl shadow-xl">
        <label className="flex items-center gap-2.5 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={eraseAll}
            onChange={(e) => onToggleEraseAll(e.target.checked)}
            className="w-4 h-4 rounded border-white/20 bg-zinc-900 text-violet-600 focus:ring-0 focus:ring-offset-0"
          />
          <div className="flex flex-col">
            <span className="text-xs font-semibold text-zinc-200">
              {t("erase_before_flash")}
            </span>
            <span className="text-[10px] text-zinc-500">
              {t("erase_before_flash_hint")}
            </span>
          </div>
        </label>

        <button
          type="button"
          onClick={handleTriggerFlash}
          disabled={
            files.length === 0 ||
            status === "flashing" ||
            status === "erasing" ||
            status === "reading"
          }
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl text-xs md:text-sm font-bold text-white bg-violet-600/25 hover:bg-violet-600/40 border border-violet-500/40 hover:border-violet-400 backdrop-blur-2xl shadow-xl shadow-violet-500/10 transition-all active:scale-95 disabled:opacity-40"
        >
          <Zap className="w-4 h-4 text-violet-300" />
          {t("start_flashing_btn")}
        </button>
      </div>
    </div>
  );
};
