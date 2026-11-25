import React, { useState } from "react";
import { Check, Crosshair, MapPin, Navigation, X } from "lucide-react";

type MapPoint = {
  x: number;
  y: number;
  label: string;
};

export function LocationMapPicker({
  onClose,
  onConfirm,
}: {
  onClose: () => void;
  onConfirm: (location: string) => void;
}) {
  const [point, setPoint] = useState<MapPoint>({ x: 54, y: 45, label: "Ponto selecionado no mapa" });
  const [locating, setLocating] = useState(false);

  const selectPoint = (event: React.MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = Math.max(6, Math.min(94, ((event.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(8, Math.min(90, ((event.clientY - rect.top) / rect.height) * 100));
    setPoint({ x, y, label: "Local marcado manualmente" });
  };

  const useCurrentLocation = () => {
    setLocating(true);
    if (!navigator.geolocation) {
      setPoint({ x: 54, y: 45, label: "Localização atual selecionada" });
      setLocating(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      position => {
        setPoint({
          x: 54,
          y: 45,
          label: `Localização atual · ${position.coords.latitude.toFixed(5)}, ${position.coords.longitude.toFixed(5)}`,
        });
        setLocating(false);
      },
      () => {
        setPoint({ x: 54, y: 45, label: "Localização aproximada selecionada" });
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 6000 },
    );
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center bg-[#071426]/65 backdrop-blur-[2px]">
      <div className="flex max-h-[92vh] w-full max-w-[390px] flex-col overflow-hidden rounded-t-[28px] bg-[#F6F8FB] shadow-[0_-18px_50px_rgba(0,0,0,0.25)]">
        <div className="flex items-center justify-between border-b border-[#E1E8F0] bg-white px-4 py-3.5">
          <div>
            <h2 className="text-[15px] font-extrabold text-[#26354A]">Adicionar localização</h2>
            <p className="mt-0.5 text-[10px] text-[#7B8BA1]">Toque no mapa para posicionar o marcador</p>
          </div>
          <button onClick={onClose} aria-label="Fechar mapa" className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F1F4F8] text-[#536174] active:scale-90">
            <X className="h-4 w-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={selectPoint}
          aria-label="Mapa para seleção de localização"
          className="relative h-[390px] w-full overflow-hidden bg-[#E9EEF2] text-left"
        >
          <div className="absolute inset-0 opacity-90" style={{ backgroundImage: "linear-gradient(28deg, transparent 45%, #FFFFFF 46%, #FFFFFF 50%, transparent 51%), linear-gradient(92deg, transparent 47%, #D0D9E1 48%, #D0D9E1 51%, transparent 52%), linear-gradient(2deg, transparent 63%, #FFFFFF 64%, #FFFFFF 69%, transparent 70%)", backgroundSize: "118px 92px, 145px 130px, 180px 125px" }} />
          <div className="absolute left-[7%] top-[10%] h-24 w-28 rounded-[40%] bg-[#CDE8D4]" />
          <div className="absolute bottom-[12%] right-[-5%] h-28 w-36 rounded-[45%] bg-[#CDE8D4]" />
          <div className="absolute left-[5%] top-[58%] h-3 w-[92%] -rotate-[18deg] rounded-full bg-[#B9DAF2]" />
          <div className="absolute left-5 top-5 rounded-lg border border-white/70 bg-white/90 px-2.5 py-1.5 text-[9px] font-bold text-[#617084] shadow-sm">Palmas, TO</div>

          <div
            className="absolute -translate-x-1/2 -translate-y-full transition-all duration-200"
            style={{ left: `${point.x}%`, top: `${point.y}%` }}
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-[#0066CC] text-white shadow-[0_8px_20px_rgba(0,62,125,0.35)]">
              <MapPin className="h-6 w-6" fill="currentColor" />
            </div>
            <div className="mx-auto h-3 w-3 -translate-y-2 rotate-45 bg-[#0066CC]" />
          </div>
        </button>

        <div className="space-y-3 bg-white p-4">
          <button onClick={useCurrentLocation} className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#C9D7E6] bg-[#F8FAFC] text-[11px] font-extrabold text-[#0066CC] active:scale-[0.98]">
            {locating ? <Navigation className="h-4 w-4 animate-pulse" /> : <Crosshair className="h-4 w-4" />}
            {locating ? "Buscando localização..." : "Usar minha localização atual"}
          </button>

          <div className="flex items-center gap-3 rounded-xl bg-[#EEF5FC] p-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-[#0066CC]"><MapPin className="h-4 w-4" /></div>
            <div className="min-w-0">
              <p className="text-[9px] font-bold uppercase tracking-wide text-[#7B8BA1]">Local marcado</p>
              <p className="mt-0.5 truncate text-[11px] font-extrabold text-[#304054]">{point.label}</p>
            </div>
          </div>

          <button onClick={() => onConfirm(point.label)} className="flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-[#0066CC] text-[13px] font-extrabold text-white shadow-[0_7px_18px_rgba(0,102,204,0.24)] active:scale-[0.98]">
            <Check className="h-4 w-4" />
            Confirmar localização
          </button>
        </div>
      </div>
    </div>
  );
}
