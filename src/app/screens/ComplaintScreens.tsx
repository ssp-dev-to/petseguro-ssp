import React, { useState } from "react";
import {
  AlertTriangle, PawPrint, Activity, Pill, ShoppingBag, Siren, Droplets, Info,
  MapPin, Camera, Image, Navigation, Check, X, Shield, CheckCircle, Clock, Eye,
  Share2, MessageSquare, Plus, ArrowLeft, ChevronRight, Phone, Calendar, Users,
  BadgeCheck, Megaphone, WifiOff, Video, Lightbulb, ClipboardList, CheckCircle2,
  Mail, User, Home, Send, Gavel, Pencil, RotateCcw, AlertCircle, Search, Bell, Lock,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Badge } from "../components/ui/badge";
import { Switch } from "../components/ui/switch";
import { LoadingSpinner } from "../components/ui/loading-spinner";
import { Screen, NavProps, PS } from "../shared";

// ─── COMPLAINT MODULE ────────────────────────────────────────────────────────

export const COMPLAINT_TYPES = [
  { id: "abuse",   label: "Maus-tratos",       desc: "Violência física ou psicológica",    icon: <AlertTriangle className="h-6 w-6" />, color: "#DC2626", bg: "#FEF2F2" },
  { id: "abandon", label: "Abandono",           desc: "Animal largado sem cuidados",        icon: <PawPrint className="h-6 w-6" />,      color: "#F97316", bg: "#FFF7ED" },
  { id: "injured", label: "Animal ferido",      desc: "Necessita socorro imediato",         icon: <Activity className="h-6 w-6" />,      color: "#DC2626", bg: "#FFF0F0" },
  { id: "poison",  label: "Envenenamento",      desc: "Intoxicação suspeita",               icon: <Pill className="h-6 w-6" />,          color: "#7C3AED", bg: "#F5F3FF" },
  { id: "illegal", label: "Comércio Ilegal",    desc: "Venda ilegal de animais",            icon: <ShoppingBag className="h-6 w-6" />,   color: "#0066CC", bg: "#EFF6FF" },
  { id: "fights",  label: "Rinhas",             desc: "Brigas promovidas",                  icon: <Siren className="h-6 w-6" />,         color: "#991B1B", bg: "#FFF0F0" },
  { id: "neglect", label: "Sem água/alimento",  desc: "Privação de necessidades básicas",   icon: <Droplets className="h-6 w-6" />,      color: "#0891B2", bg: "#F0FDFF" },
  { id: "other",   label: "Outro",              desc: "Situação não listada acima",         icon: <Info className="h-6 w-6" />,          color: "#6B7280", bg: "#F9FAFB" },
];

export const SPECIES_OPTIONS = ["Cão", "Gato", "Ave", "Bovino", "Equino", "Silvestre", "Réptil", "Outro"];

export const URGENCY_OPTIONS = [
  { id: "low",    label: "Baixa",  desc: "Sem risco imediato",     color: "#059669", bg: "#D1FAE5" },
  { id: "medium", label: "Média",  desc: "Situação preocupante",   color: "#D97706", bg: "#FEF3C7" },
  { id: "high",   label: "Alta",   desc: "Animal em perigo",       color: "#DC2626", bg: "#FEF2F2" },
];

export const FULL_TIMELINE = [
  { step: 1, label: "Recebida",        desc: "Protocolo gerado e registrado no sistema",       color: "#00A651", icon: <CheckCircle className="h-4 w-4" /> },
  { step: 2, label: "Em análise",      desc: "Equipe verificando informações e localização",   color: "#0066CC", icon: <Search className="h-4 w-4" /> },
  { step: 3, label: "Em atendimento",  desc: "Agente de proteção animal designado",            color: "#F97316", icon: <Users className="h-4 w-4" /> },
  { step: 4, label: "Em fiscalização", desc: "Visita ao local da ocorrência realizada",        color: "#7C3AED", icon: <Eye className="h-4 w-4" /> },
  { step: 5, label: "Finalizada",      desc: "Providências adotadas e caso encerrado",         color: "#059669", icon: <BadgeCheck className="h-4 w-4" /> },
];

// Initial form state
const initialForm = {
  typeId: "", typeName: "", typeColor: "",
  address: "", lat: "-10.1840", lng: "-48.3336",
  photoCount: 0,
  description: "", animalCount: "1", species: [] as string[],
  urgency: "medium", date: "", time: "",
  isAnonymous: false, reporterName: "", reporterPhone: "", reporterEmail: "",
};

export function ComplaintHeader({ step, total, onBack }: { step: number; total: number; onBack: () => void }) {
  const labels = ["Tipo", "Local", "Fotos", "Info", "Dados", "Revisão"];
  return (
    <div
      className="px-5 pt-12 pb-5"
      style={{ background: "linear-gradient(150deg, #991B1B 0%, #DC2626 100%)" }}
    >
      <div className="flex items-center gap-3 mb-5">
        <button
          onClick={onBack}
          className="w-9 h-9 rounded-full flex items-center justify-center transition-all active:scale-90"
          style={{ background: "rgba(255,255,255,0.15)" }}
        >
          <ArrowLeft className="h-5 w-5 text-white" />
        </button>
        <div className="flex-1">
          <p className="text-white/60 text-xs font-medium">Nova Denúncia</p>
          <p className="text-white font-bold">Etapa {step} de {total} — {labels[step - 1]}</p>
        </div>
        <div
          className="w-9 h-9 rounded-full flex items-center justify-center"
          style={{ background: "rgba(255,255,255,0.12)" }}
        >
          <AlertTriangle className="h-5 w-5 text-white/70" />
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 rounded-full mb-3" style={{ background: "rgba(255,255,255,0.2)" }}>
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${(step / total) * 100}%`, background: "white" }}
        />
      </div>

      {/* Step dots */}
      <div className="flex items-center justify-between">
        {labels.map((label, i) => {
          const s = i + 1;
          const done = s < step;
          const active = s === step;
          return (
            <div key={label} className="flex flex-col items-center gap-1">
              <div
                className="w-5 h-5 rounded-full flex items-center justify-center transition-all"
                style={{
                  background: done ? "white" : active ? "white" : "rgba(255,255,255,0.2)",
                  boxShadow: active ? "0 0 0 3px rgba(255,255,255,0.3)" : "none",
                }}
              >
                {done
                  ? <Check className="h-3 w-3" style={{ color: "#DC2626" }} />
                  : <span className="text-[9px] font-bold" style={{ color: active ? "#DC2626" : "rgba(255,255,255,0.5)" }}>{s}</span>
                }
              </div>
              <span className="text-[9px] font-medium" style={{ color: s <= step ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.35)" }}>
                {label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function NewComplaintScreen({ navigate, goBack, params }: NavProps) {
  const TOTAL = 6;
  const anonymousOnly = params?.guest === true;
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(() => ({ ...initialForm, isAnonymous: anonymousOnly }));
  const [gpsState, setGpsState] = useState<"idle" | "loading" | "found" | "error">("idle");
  const [photos, setPhotos] = useState<number[]>([]);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [isOffline] = useState(false);

  const update = (key: keyof typeof initialForm, value: string | boolean | string[] | number) =>
    setForm(f => ({ ...f, [key]: value }));

  const next = () => setStep(s => Math.min(s + 1, TOTAL));
  const back = () => (step === 1 ? goBack() : setStep(s => s - 1));

  const handleTypeSelect = (typeId: string, typeName: string, typeColor: string) => {
    setForm(f => ({ ...f, typeId, typeName, typeColor }));
    setTimeout(next, 350);
  };

  const handleGPS = () => {
    setGpsState("loading");
    setTimeout(() => {
      setGpsState("found");
      update("address", "Av. Teotônio Segurado, 1000 — Palmas Sul, TO");
    }, 2200);
  };

  const handleAddPhoto = () => {
    if (photos.length >= 5 || uploading) return;
    setUploading(true);
    setUploadProgress(0);
    const timer = setInterval(() => {
      setUploadProgress(p => {
        if (p >= 100) {
          clearInterval(timer);
          setPhotos(ps => [...ps, Date.now()]);
          setUploading(false);
          return 0;
        }
        return p + 25;
      });
    }, 250);
  };

  const handleRemovePhoto = (i: number) => setPhotos(ps => ps.filter((_, idx) => idx !== i));

  const toggleSpecies = (s: string) => {
    setForm(f => ({
      ...f,
      species: f.species.includes(s) ? f.species.filter(x => x !== s) : [...f.species, s],
    }));
  };

  const handleSubmit = () => {
    setSubmitting(true);
    setSubmitError(false);
    setTimeout(() => {
      setSubmitting(false);
      const protocol = `#${String(Math.floor(Math.random() * 9000 + 1000))}`;
      navigate("complaint-success", { protocol, type: form.typeName, anonymous: anonymousOnly });
    }, 2500);
  };

  const canProceed = () => {
    if (step === 2) return form.address.length > 5;
    if (step === 4) return form.description.length >= 20;
    return true;
  };

  const stepTitles = ["", "Localização", "Evidências", "Informações", "Seus dados", "Revisão"];
  const stepSubs = ["", "Onde ocorreu?", "Fotos e vídeos", "Detalhes da ocorrência", "Identificação", "Confirme os dados"];

  return (
    <div className="flex flex-col h-screen overflow-hidden" style={{ background: "#F8FAFC" }}>
      {/* Red header stepper */}
      <ComplaintHeader step={step} total={TOTAL} onBack={back} />

      {/* Offline banner */}
      {isOffline && (
        <div className="flex items-center gap-2 px-4 py-2 bg-gray-900">
          <WifiOff className="h-4 w-4 text-white shrink-0" />
          <p className="text-xs text-white">Sem conexão — verifique sua internet.</p>
        </div>
      )}

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "none" }}>
        <div className="px-4 py-5 pb-6">

          {/* ── STEP 1: TYPE ──────────────────────────── */}
          {step === 1 && (
            <div className="space-y-4">
              <div
                className="flex items-start gap-3 p-4 rounded-xl"
                style={{ background: "#FEF2F2", border: "1px solid #FECACA" }}
              >
                <Shield className="h-5 w-5 mt-0.5 shrink-0" style={{ color: "#DC2626" }} />
                <div>
                  <p className="text-sm font-semibold" style={{ color: "#DC2626" }}>Em caso de emergência</p>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Se o animal estiver em risco imediato, ligue <span className="font-bold">190</span> (PM).
                  </p>
                </div>
              </div>

              <div>
                <h2 className="text-lg font-bold text-gray-900">Tipo de Ocorrência</h2>
                <p className="text-sm text-gray-500 mt-0.5">Selecione o que está acontecendo</p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {COMPLAINT_TYPES.map(t => (
                  <button
                    key={t.id}
                    onClick={() => handleTypeSelect(t.id, t.label, t.color)}
                    className="flex flex-col items-start p-4 rounded-xl border-2 text-left transition-all active:scale-95"
                    style={{
                      borderColor: form.typeId === t.id ? t.color : "#E5E7EB",
                      background: form.typeId === t.id ? t.bg : "white",
                    }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                      style={{ background: form.typeId === t.id ? t.color : t.bg, color: t.color }}
                    >
                      <span style={{ color: form.typeId === t.id ? "white" : t.color }}>{t.icon}</span>
                    </div>
                    <p className="font-semibold text-sm text-gray-900 leading-tight">{t.label}</p>
                    <p className="text-[11px] text-gray-400 mt-0.5 leading-tight">{t.desc}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ── STEP 2: LOCATION ──────────────────────── */}
          {step === 2 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-bold text-gray-900">{stepTitles[step]}</h2>
                <p className="text-sm text-gray-500">{stepSubs[step]}</p>
              </div>

              {/* Map placeholder */}
              <div
                className="rounded-xl overflow-hidden relative"
                style={{
                  height: 180,
                  background: "#D4E8F0",
                  backgroundImage: "repeating-linear-gradient(0deg,#BDDCE8 0,#BDDCE8 1px,transparent 1px,transparent 36px),repeating-linear-gradient(90deg,#BDDCE8 0,#BDDCE8 1px,transparent 1px,transparent 36px)",
                }}
              >
                {/* Simulated roads */}
                <div className="absolute inset-0">
                  <div className="absolute top-1/3 left-0 right-0 h-1 bg-white/80" />
                  <div className="absolute top-2/3 left-0 right-0 h-0.5 bg-white/60" />
                  <div className="absolute top-0 bottom-0 left-1/3 w-1 bg-white/80" />
                  <div className="absolute top-0 bottom-0 right-1/3 w-0.5 bg-white/60" />
                </div>

                {/* Pin */}
                {gpsState === "found" && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex flex-col items-center">
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center shadow-lg border-4 border-white"
                        style={{ background: "#DC2626" }}
                      >
                        <MapPin className="h-5 w-5 text-white" />
                      </div>
                      <div className="w-2 h-2 rounded-full mt-0.5" style={{ background: "#DC2626" }} />
                    </div>
                  </div>
                )}

                {gpsState !== "found" && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div
                      className="px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2"
                      style={{ background: "rgba(255,255,255,0.9)", color: "#374151" }}
                    >
                      <MapPin className="h-4 w-4" style={{ color: "#DC2626" }} />
                      Toque para marcar o local
                    </div>
                  </div>
                )}

                {/* Zoom controls */}
                <div className="absolute right-3 top-3 flex flex-col gap-1">
                  <div className="w-8 h-8 bg-white rounded-lg shadow flex items-center justify-center text-gray-600 font-bold text-sm">+</div>
                  <div className="w-8 h-8 bg-white rounded-lg shadow flex items-center justify-center text-gray-600 font-bold text-sm">−</div>
                </div>

                {/* GPS state badge */}
                {gpsState === "loading" && (
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white shadow">
                    <LoadingSpinner className="w-3 h-3 text-primary" />
                    <span className="text-xs text-gray-600 font-medium">Obtendo localização…</span>
                  </div>
                )}
                {gpsState === "found" && (
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white shadow">
                    <CheckCircle className="h-3 w-3 text-green-500" />
                    <span className="text-xs text-green-700 font-medium">Localização obtida</span>
                  </div>
                )}
              </div>

              {/* GPS button */}
              <button
                onClick={handleGPS}
                disabled={gpsState === "loading"}
                className="w-full flex items-center justify-center gap-2 h-11 rounded-xl border-2 font-semibold text-sm transition-all active:scale-98"
                style={{ borderColor: gpsState === "found" ? "#00A651" : "#0066CC", color: gpsState === "found" ? "#00A651" : "#0066CC", background: gpsState === "found" ? "#F0FDF4" : "#EFF6FF" }}
              >
                {gpsState === "loading"
                  ? <><LoadingSpinner className="w-4 h-4" />Obtendo localização…</>
                  : gpsState === "found"
                  ? <><CheckCircle className="h-4 w-4" />Localização confirmada</>
                  : <><Navigation className="h-4 w-4" />Usar minha localização</>
                }
              </button>

              {/* Address input */}
              <Input
                label="Ou informe o endereço"
                placeholder="Ex: Av. Teotônio Segurado, 1000 — Palmas/TO"
                value={form.address}
                onChange={e => update("address", e.target.value)}
                leftIcon={<MapPin className="h-4 w-4" />}
              />

              {/* Coordinates display */}
              {gpsState === "found" && (
                <div
                  className="flex items-center gap-3 p-3 rounded-xl"
                  style={{ background: "#F0FDF4", border: "1px solid #BBF7D0" }}
                >
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                    <MapPin className="h-4 w-4 text-green-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-green-800">Coordenadas capturadas</p>
                    <p className="text-[11px] text-green-600 font-mono">{form.lat}, {form.lng}</p>
                  </div>
                </div>
              )}

              {/* GPS error */}
              {gpsState === "error" && (
                <div className="flex items-start gap-3 p-3 rounded-xl" style={{ background: "#FEF2F2", border: "1px solid #FECACA" }}>
                  <AlertTriangle className="h-4 w-4 text-red-500 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-red-700">GPS indisponível</p>
                    <p className="text-[11px] text-red-500">Verifique se o GPS está ativado e tente novamente, ou informe o endereço manualmente.</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ── STEP 3: EVIDENCE ──────────────────────── */}
          {step === 3 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-bold text-gray-900">{stepTitles[step]}</h2>
                <p className="text-sm text-gray-500">{stepSubs[step]}</p>
              </div>

              {/* Count / limit */}
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-gray-700">Arquivos anexados</p>
                <span
                  className="text-xs font-semibold px-2.5 py-1 rounded-full"
                  style={{
                    background: photos.length >= 5 ? "#FEF2F2" : "#F0F4F8",
                    color: photos.length >= 5 ? "#DC2626" : "#6B7280",
                  }}
                >
                  {photos.length}/5
                </span>
              </div>

              {/* Photo grid */}
              <div className="grid grid-cols-3 gap-2.5">
                {photos.map((p, i) => (
                  <div key={p} className="aspect-square rounded-xl relative overflow-hidden" style={{ background: "#E8F4F8" }}>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Image className="h-8 w-8 text-blue-300" />
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                    <button
                      onClick={() => handleRemovePhoto(i)}
                      className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/60 flex items-center justify-center"
                    >
                      <X className="h-3.5 w-3.5 text-white" />
                    </button>
                    <div className="absolute bottom-1.5 left-1.5">
                      <CheckCircle2 className="h-4 w-4 text-green-400" />
                    </div>
                  </div>
                ))}

                {/* Upload in progress placeholder */}
                {uploading && (
                  <div
                    className="aspect-square rounded-xl flex flex-col items-center justify-center gap-2"
                    style={{ background: "#FEF2F2", border: "2px solid #FECACA" }}
                  >
                    <LoadingSpinner className="w-5 h-5 text-red-400" />
                    <span className="text-[10px] text-red-400 font-medium">{uploadProgress}%</span>
                  </div>
                )}

                {/* Add button */}
                {photos.length < 5 && !uploading && (
                  <button
                    onClick={handleAddPhoto}
                    className="aspect-square rounded-xl flex flex-col items-center justify-center gap-1.5 border-2 border-dashed transition-all active:scale-95"
                    style={{ borderColor: "#CBD5E1", background: "white" }}
                  >
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                      <Plus className="h-4 w-4 text-gray-500" />
                    </div>
                    <span className="text-[10px] text-gray-400 font-medium">Adicionar</span>
                  </button>
                )}
              </div>

              {/* Upload progress bar */}
              {uploading && (
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-gray-500">Enviando…</span>
                    <span className="font-medium text-red-600">{uploadProgress}%</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "#F1F5F9" }}>
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{ width: `${uploadProgress}%`, background: "#DC2626" }}
                    />
                  </div>
                </div>
              )}

              {/* Upload options */}
              <div className="grid grid-cols-3 gap-2">
                {[
                  { icon: <Camera className="h-5 w-5" />, label: "Câmera", color: "#0066CC" },
                  { icon: <Video className="h-5 w-5" />, label: "Vídeo", color: "#DC2626" },
                  { icon: <Image className="h-5 w-5" />, label: "Galeria", color: "#7C3AED" },
                ].map(opt => (
                  <button
                    key={opt.label}
                    onClick={handleAddPhoto}
                    disabled={photos.length >= 5 || uploading}
                    className="flex flex-col items-center gap-2 p-3 rounded-xl border transition-all active:scale-95 disabled:opacity-40"
                    style={{ borderColor: "#E5E7EB", background: "white" }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ background: `${opt.color}15`, color: opt.color }}
                    >
                      {opt.icon}
                    </div>
                    <span className="text-xs font-medium text-gray-600">{opt.label}</span>
                  </button>
                ))}
              </div>

              {/* Tip */}
              <div className="flex items-start gap-2.5 p-3 rounded-xl" style={{ background: "#FFFBEB", border: "1px solid #FDE68A" }}>
                <Lightbulb className="h-4 w-4 text-amber-500 mt-0.5 shrink-0" />
                <p className="text-xs text-amber-800">
                  Fotos e vídeos aumentam muito a efetividade da denúncia. Tente capturar o animal, o local e qualquer evidência visível.
                </p>
              </div>

              {photos.length === 0 && !uploading && (
                <p className="text-center text-xs text-gray-400">Evidências são opcionais, mas muito recomendadas.</p>
              )}
            </div>
          )}

          {/* ── STEP 4: INFO ──────────────────────────── */}
          {step === 4 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-bold text-gray-900">{stepTitles[step]}</h2>
                <p className="text-sm text-gray-500">{stepSubs[step]}</p>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-sm font-medium text-gray-800">Descrição da ocorrência *</label>
                  <span className="text-[11px] text-gray-400">{form.description.length}/500</span>
                </div>
                <Textarea
                  placeholder="Descreva o que está vendo: condição do animal, comportamento do responsável, há quanto tempo ocorre, etc."
                  rows={5}
                  value={form.description}
                  onChange={e => update("description", e.target.value)}
                  maxLength={500}
                />
                {form.description.length > 0 && form.description.length < 20 && (
                  <p className="text-xs text-red-500 mt-1">Mínimo de 20 caracteres</p>
                )}
                <p className="text-[11px] text-gray-400 mt-1">Ex: "Cão amarrado com corrente curta, sem água, aparentemente magro..."</p>
              </div>

              {/* Animal information */}
              <section className="rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-[0_3px_12px_rgba(15,23,42,0.035)]">
                <div className="mb-4 flex items-center gap-2.5">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#FEF2F2] text-[#DC2626]">
                    <PawPrint className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="text-[13px] font-extrabold text-[#304054]">Animais envolvidos</h3>
                    <p className="mt-0.5 text-[9px] text-[#8A97A9]">Selecione uma ou mais opções</p>
                  </div>
                </div>

                <label className="mb-2 block text-[11px] font-extrabold text-[#536174]">Espécie</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { value: "Cão", label: "Cachorro", emoji: "🐕" },
                    { value: "Gato", label: "Gato", emoji: "🐈" },
                    { value: "Outro", label: "Outros", emoji: "🐾" },
                  ].map(species => {
                    const selected = form.species.includes(species.value);
                    return (
                      <button
                        key={species.value}
                        onClick={() => toggleSpecies(species.value)}
                        className="flex min-h-[76px] flex-col items-center justify-center gap-1.5 rounded-xl border transition-all active:scale-95"
                        style={{
                          borderColor: selected ? "#DC2626" : "#E5E7EB",
                          background: selected ? "#FEF2F2" : "#F9FAFB",
                          boxShadow: selected ? "inset 0 0 0 1px #DC2626" : "none",
                        }}
                      >
                        <span className="text-2xl">{species.emoji}</span>
                        <span className="text-[10px] font-extrabold" style={{ color: selected ? "#DC2626" : "#64748B" }}>{species.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-4 border-t border-[#EDF1F5] pt-4">
                  <label className="mb-2 block text-[11px] font-extrabold text-[#536174]">Quantidade de animais</label>
                  <div className="grid grid-cols-4 gap-2">
                    {["1", "2", "3–5", "5+"].map(value => {
                      const selected = form.animalCount === value;
                      return (
                        <button
                          key={value}
                          onClick={() => update("animalCount", value)}
                          className="h-10 rounded-xl border text-[11px] font-extrabold transition-all active:scale-95"
                          style={{
                            borderColor: selected ? "#DC2626" : "#E5E7EB",
                            background: selected ? "#DC2626" : "#F9FAFB",
                            color: selected ? "#FFFFFF" : "#64748B",
                          }}
                        >
                          {value}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </section>

              {/* Date + Time */}
              <div className="grid grid-cols-2 gap-3">
                <Input
                  label="Data da ocorrência"
                  type="date"
                  value={form.date}
                  onChange={e => update("date", e.target.value)}
                />
                <Input
                  label="Horário aproximado"
                  type="time"
                  value={form.time}
                  onChange={e => update("time", e.target.value)}
                />
              </div>

              {/* Urgency */}
              <div>
                <label className="block text-sm font-medium text-gray-800 mb-2">Urgência percebida</label>
                <div className="grid grid-cols-3 gap-2">
                  {URGENCY_OPTIONS.map(u => (
                    <button
                      key={u.id}
                      onClick={() => update("urgency", u.id)}
                      className="flex flex-col items-center gap-1 p-3 rounded-xl border-2 transition-all active:scale-95"
                      style={{
                        borderColor: form.urgency === u.id ? u.color : "#E5E7EB",
                        background: form.urgency === u.id ? u.bg : "white",
                      }}
                    >
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ background: u.color }}
                      />
                      <span className="text-xs font-bold" style={{ color: u.color }}>{u.label}</span>
                      <span className="text-[10px] text-gray-400 text-center leading-tight">{u.desc}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ── STEP 5: REPORTER ─────────────────────── */}
          {step === 5 && (
            <div className="space-y-4">
              <div>
                <h2 className="text-lg font-bold text-gray-900">{anonymousOnly ? "Denúncia anônima" : stepTitles[step]}</h2>
                <p className="text-sm text-gray-500">{anonymousOnly ? "Nenhum dado pessoal será solicitado" : stepSubs[step]}</p>
              </div>

              {/* Anonymous toggle */}
              {anonymousOnly ? (
                <div className="flex items-center gap-4 rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#00A651]">
                    <Shield className="h-5 w-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-[#166534]">Denúncia Anônima</p>
                    <p className="text-xs text-[#57906A]">Sua identidade não será solicitada ou enviada</p>
                  </div>
                  <CheckCircle className="h-5 w-5 shrink-0 text-[#00A651]" />
                </div>
              ) : (
                <div
                  className="rounded-xl overflow-hidden border"
                  style={{ borderColor: "#E5E7EB" }}
                >
                  <button
                    onClick={() => update("isAnonymous", false)}
                    className="w-full flex items-center gap-4 p-4 transition-all"
                    style={{ background: !form.isAnonymous ? "#EFF6FF" : "white" }}
                  >
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                      style={{ background: !form.isAnonymous ? "#0066CC" : "#F3F4F6" }}
                    >
                      <User className="h-5 w-5" style={{ color: !form.isAnonymous ? "white" : "#9CA3AF" }} />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="font-semibold text-sm text-gray-900">Denúncia Identificada</p>
                      <p className="text-xs text-gray-500">Seus dados serão enviados ao canal oficial</p>
                    </div>
                    <div
                      className="w-5 h-5 rounded-full border-2 flex items-center justify-center"
                      style={{ borderColor: !form.isAnonymous ? "#0066CC" : "#D1D5DB" }}
                    >
                      {!form.isAnonymous && <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#0066CC" }} />}
                    </div>
                  </button>

                  <div className="h-px" style={{ background: "#E5E7EB" }} />

                  <button
                    onClick={() => update("isAnonymous", true)}
                    className="w-full flex items-center gap-4 p-4 transition-all"
                    style={{ background: form.isAnonymous ? "#F0FDF4" : "white" }}
                  >
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                      style={{ background: form.isAnonymous ? "#00A651" : "#F3F4F6" }}
                    >
                      <Shield className="h-5 w-5" style={{ color: form.isAnonymous ? "white" : "#9CA3AF" }} />
                    </div>
                    <div className="flex-1 text-left">
                      <p className="font-semibold text-sm text-gray-900">Denúncia Anônima</p>
                      <p className="text-xs text-gray-500">Seus dados serão completamente ocultados</p>
                    </div>
                    <div
                      className="w-5 h-5 rounded-full border-2 flex items-center justify-center"
                      style={{ borderColor: form.isAnonymous ? "#00A651" : "#D1D5DB" }}
                    >
                      {form.isAnonymous && <div className="w-2.5 h-2.5 rounded-full" style={{ background: "#00A651" }} />}
                    </div>
                  </button>
                </div>
              )}

              {/* Identified fields */}
              {!form.isAnonymous && (
                <div className="space-y-3">
                  <Input
                    label="Nome completo"
                    placeholder="Seu nome"
                    value={form.reporterName}
                    onChange={e => update("reporterName", e.target.value)}
                    leftIcon={<User className="h-4 w-4" />}
                  />
                  <Input
                    label="Telefone para contato"
                    placeholder="(63) 9 0000-0000"
                    value={form.reporterPhone}
                    onChange={e => update("reporterPhone", e.target.value)}
                    leftIcon={<Phone className="h-4 w-4" />}
                  />
                  <Input
                    label="E-mail (opcional)"
                    type="email"
                    placeholder="seu@email.com"
                    value={form.reporterEmail}
                    onChange={e => update("reporterEmail", e.target.value)}
                    leftIcon={<Mail className="h-4 w-4" />}
                  />
                </div>
              )}

              {/* Privacy notice */}
              {form.isAnonymous && (
                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-4 rounded-xl" style={{ background: "#F0FDF4", border: "1px solid #BBF7D0" }}>
                    <Shield className="h-5 w-5 text-green-600 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-sm font-semibold text-green-800">Seus dados estão protegidos</p>
                      <p className="text-xs text-green-700 mt-1 leading-relaxed">
                        Em modo anônimo, suas informações pessoais não serão incluídas no envio nem compartilhadas com terceiros. O sigilo é garantido por lei.
                      </p>
                    </div>
                  </div>
                  {!anonymousOnly && (
                    <div className="flex items-start gap-3 p-4 rounded-xl" style={{ background: "#EFF6FF", border: "1px solid #BFDBFE" }}>
                      <Info className="h-5 w-5 text-blue-600 mt-0.5 shrink-0" />
                      <p className="text-xs text-blue-700 leading-relaxed">
                        Denúncias identificadas aumentam a prioridade de atendimento e permitem que a equipe entre em contato para obter mais informações.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* ── STEP 6: REVIEW ───────────────────────── */}
          {step === 6 && (
            <div className="space-y-4">
              <section className="overflow-hidden rounded-2xl border border-[#BBF7D0] bg-white shadow-[0_5px_18px_rgba(0,166,81,0.08)]">
                <div
                  className="flex items-center gap-3 p-5"
                  style={{ background: "linear-gradient(135deg, #F0FDF4, #F7FFF9)" }}
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#00A651] text-white shadow-[0_5px_14px_rgba(0,166,81,0.22)]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#008541]">Etapa final</p>
                    <h2 className="mt-0.5 text-[18px] font-extrabold leading-tight text-[#173E28]">Confira antes de enviar</h2>
                    <p className="mt-1.5 text-[12px] leading-relaxed text-[#456A52]">Revise os dados e edite qualquer informação necessária.</p>
                  </div>
                  <span className="shrink-0 rounded-full bg-white px-2.5 py-1 text-[10px] font-extrabold text-[#008541] shadow-sm">5/5</span>
                </div>
              </section>

              {/* Review summary */}
              <section className="rounded-2xl border border-[#E1E8F0] bg-white p-4 shadow-[0_5px_18px_rgba(15,35,66,0.05)]">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <AlertTriangle className="h-3.5 w-3.5" style={{ color: form.typeColor || "#DC2626" }} />
                      <p className="text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#718096]">Tipo de ocorrência</p>
                    </div>
                    <h3 className="mt-2 text-[18px] font-extrabold text-[#26364A]">{form.typeName || "Não informado"}</h3>
                    <span
                      className="mt-2 inline-flex rounded-full px-2.5 py-1 text-[10px] font-extrabold"
                      style={{
                        background: URGENCY_OPTIONS.find(option => option.id === form.urgency)?.bg ?? "#F1F5F9",
                        color: URGENCY_OPTIONS.find(option => option.id === form.urgency)?.color ?? "#64748B",
                      }}
                    >
                      Urgência {URGENCY_OPTIONS.find(option => option.id === form.urgency)?.label ?? "não informada"}
                    </span>
                  </div>
                  <button onClick={() => setStep(1)} aria-label="Editar tipo de ocorrência" className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F1F5F9] text-[#0066CC] active:scale-90">
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                </div>
              </section>

              <div className="grid grid-cols-2 gap-2.5">
                <section className="rounded-2xl border border-[#E1E8F0] bg-white p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#0066CC]"><MapPin className="h-4 w-4" /></div>
                    <button onClick={() => setStep(2)} aria-label="Editar localização" className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F1F5F9] text-[#0066CC]"><Pencil className="h-3 w-3" /></button>
                  </div>
                  <p className="mt-3 text-[10px] font-extrabold uppercase tracking-wide text-[#718096]">Localização</p>
                  <p className="mt-1 line-clamp-3 text-[12px] font-bold leading-snug text-[#304054]">{form.address || "Não informada"}</p>
                </section>

                <section className="rounded-2xl border border-[#E1E8F0] bg-white p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FFF7ED] text-[#F97316]"><Calendar className="h-4 w-4" /></div>
                    <button onClick={() => setStep(4)} aria-label="Editar data e horário" className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F1F5F9] text-[#0066CC]"><Pencil className="h-3 w-3" /></button>
                  </div>
                  <p className="mt-3 text-[10px] font-extrabold uppercase tracking-wide text-[#718096]">Data e horário</p>
                  <p className="mt-1 text-[12px] font-bold text-[#304054]">{form.date || "Data não informada"}</p>
                  <p className="mt-0.5 text-[10px] leading-snug text-[#64748B]">{form.time || "Horário aproximado não informado"}</p>
                </section>

                <section className="rounded-2xl border border-[#E1E8F0] bg-white p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FEF2F2] text-[#DC2626]"><PawPrint className="h-4 w-4" /></div>
                    <button onClick={() => setStep(4)} aria-label="Editar animais envolvidos" className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F1F5F9] text-[#0066CC]"><Pencil className="h-3 w-3" /></button>
                  </div>
                  <p className="mt-3 text-[10px] font-extrabold uppercase tracking-wide text-[#718096]">Animais</p>
                  <p className="mt-1 line-clamp-2 text-[12px] font-bold leading-snug text-[#304054]">{form.species.length ? form.species.join(", ") : "Não informado"}</p>
                  <p className="mt-0.5 text-[10px] text-[#64748B]">Quantidade: {form.animalCount || "—"}</p>
                </section>

                <section className="rounded-2xl border border-[#E1E8F0] bg-white p-3.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F5F3FF] text-[#7C3AED]"><Camera className="h-4 w-4" /></div>
                    <button onClick={() => setStep(3)} aria-label="Editar evidências" className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#F1F5F9] text-[#0066CC]"><Pencil className="h-3 w-3" /></button>
                  </div>
                  <p className="mt-3 text-[10px] font-extrabold uppercase tracking-wide text-[#718096]">Evidências</p>
                  <p className="mt-1 text-[12px] font-bold text-[#304054]">{photos.length ? `${photos.length} arquivo${photos.length > 1 ? "s" : ""}` : "Nenhum arquivo"}</p>
                  <p className="mt-0.5 text-[10px] text-[#64748B]">{photos.length ? "Anexos prontos para envio" : "Envio opcional"}</p>
                </section>
              </div>

              <section className="rounded-2xl border border-[#E1E8F0] bg-white p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <ClipboardList className="h-4 w-4 text-[#F97316]" />
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.1em] text-[#718096]">Descrição da ocorrência</p>
                  </div>
                  <button onClick={() => setStep(4)} className="flex items-center gap-1 text-[10px] font-extrabold text-[#0066CC]"><Pencil className="h-3 w-3" />Editar</button>
                </div>
                <p className="mt-3 text-[12px] leading-relaxed text-[#475569]">{form.description || "Não informada"}</p>
              </section>

              <section className="flex items-center gap-3 rounded-2xl border border-[#D7EBDD] bg-[#F0FDF4] p-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#00A651]"><Shield className="h-4 w-4" /></div>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-extrabold uppercase tracking-wide text-[#4B855E]">Identificação</p>
                  <p className="mt-1 truncate text-[12px] font-extrabold text-[#245238]">{form.isAnonymous ? "Denúncia anônima" : form.reporterName || "Denúncia identificada"}</p>
                </div>
                {!anonymousOnly && (
                  <button onClick={() => setStep(5)} aria-label="Editar identificação" className="flex h-8 w-8 items-center justify-center rounded-lg bg-white text-[#0066CC]">
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                )}
              </section>

              {/* Error state */}
              {submitError && (
                <div className="flex items-start gap-3 p-4 rounded-xl" style={{ background: "#FEF2F2", border: "1px solid #FECACA" }}>
                  <AlertCircle className="h-5 w-5 text-red-500 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-red-700">Erro ao enviar</p>
                    <p className="text-xs text-red-500 mt-0.5">Verifique sua conexão e tente novamente.</p>
                  </div>
                  <button onClick={handleSubmit} className="ml-auto">
                    <RotateCcw className="h-4 w-4 text-red-500" />
                  </button>
                </div>
              )}

              <section className="flex items-start gap-3 rounded-2xl border border-[#C9DEF3] bg-[#EFF6FF] p-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#0066CC] shadow-sm">
                  <Shield className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[12px] font-extrabold text-[#1E4F91]">Envio para a Delegacia Virtual</p>
                  <p className="mt-1 text-[11px] leading-relaxed text-[#476B99]">Após o envio, a denúncia será encaminhada ao canal oficial. O andamento não será acompanhado pelo Pet Seguro.</p>
                </div>
              </section>

              {/* Legal note */}
              <div className="flex items-start gap-2 rounded-xl bg-[#F8FAFC] p-3">
                <Gavel className="h-4 w-4 text-[#94A3B8] mt-0.5 shrink-0" />
                <p className="text-[11px] text-[#64748B] leading-relaxed">
                  Ao enviar, você declara que as informações são verdadeiras. Denúncias falsas podem resultar em sanções legais conforme o art. 340 do Código Penal.
                </p>
              </div>

              {/* Submit button */}
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="w-full h-14 rounded-xl flex items-center justify-center gap-3 font-bold text-base text-white transition-all active:scale-98 disabled:opacity-70"
                style={{ background: submitting ? "#EF4444" : "linear-gradient(135deg, #DC2626, #991B1B)", boxShadow: "0 6px 20px rgba(220,38,38,0.35)" }}
              >
                {submitting
                  ? <><LoadingSpinner className="w-5 h-5 text-white" />Enviando denúncia…</>
                  : <><Send className="h-5 w-5" />Enviar para a Delegacia Virtual</>
                }
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Sticky footer nav (steps 2–5) */}
      {step >= 2 && step <= 5 && (
        <div
          className="px-4 py-4 bg-white"
          style={{ borderTop: "1px solid #F0F2F5", boxShadow: "0 -4px 12px rgba(0,0,0,0.04)" }}
        >
          <div className="flex gap-3">
            <button
              onClick={back}
              className="h-12 px-5 rounded-xl border-2 font-semibold text-sm text-gray-700 transition-all active:scale-95"
              style={{ borderColor: "#E5E7EB" }}
            >
              Voltar
            </button>
            <button
              onClick={next}
              disabled={!canProceed()}
              className="flex-1 h-12 rounded-xl font-bold text-sm text-white transition-all active:scale-95 disabled:opacity-50"
              style={{ background: canProceed() ? "linear-gradient(135deg, #DC2626, #B91C1C)" : "#EF4444" }}
            >
              {step === 5 ? "Revisar denúncia" : "Próximo"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── COMPLAINT SUCCESS ────────────────────────────────────────────────────────

export function ComplaintSuccessScreen({ navigate, params }: NavProps) {
  const type = params?.type ?? "Maus-tratos";
  const anonymous = params?.anonymous === true;
  const now = new Date();
  const dateStr = now.toLocaleDateString("pt-BR");
  const timeStr = now.toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" });

  return (
    <div className="flex min-h-screen flex-col bg-[#F3F6FA]">
      <header className="relative overflow-hidden bg-gradient-to-br from-[#002952] via-[#003D7A] to-[#0066CC] px-6 pb-14 pt-14 text-center">
        <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full border border-white/8" />
        <div className="absolute -bottom-20 left-8 h-44 w-44 rounded-full bg-white/5" />
        <div className="relative mx-auto flex h-24 w-24 items-center justify-center">
          <div className="absolute inset-0 rounded-full border border-[#34D399]/25" />
          <div className="absolute inset-3 rounded-full border border-[#34D399]/35" />
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#00A651] shadow-[0_0_0_10px_rgba(0,166,81,0.14)]">
            <Check className="h-7 w-7 text-white" strokeWidth={3} />
          </div>
        </div>
        <p className="relative mt-5 text-[10px] font-extrabold uppercase tracking-[0.15em] text-green-300">Envio concluído</p>
        <h1 className="relative mt-1 text-[25px] font-extrabold tracking-[-0.03em] text-white">Denúncia enviada</h1>
        <p className="relative mx-auto mt-2 max-w-[280px] text-[11px] leading-relaxed text-blue-100/75">As informações foram recebidas e encaminhadas ao canal oficial.</p>
      </header>

      <main className="relative -mt-7 flex-1 space-y-4 px-4 pb-10">
        <section className="overflow-hidden rounded-[22px] border border-[#DFE6EF] bg-white shadow-[0_10px_30px_rgba(15,35,66,0.12)]">
          <div className="grid grid-cols-2 gap-x-4 gap-y-5 p-5">
            {[
              { label: "Data", value: dateStr, icon: <Calendar className="h-4 w-4" />, color: "#0066CC", bg: "#E8F0FB" },
              { label: "Horário", value: timeStr, icon: <Clock className="h-4 w-4" />, color: "#0066CC", bg: "#E8F0FB" },
              { label: "Tipo", value: type, icon: <AlertTriangle className="h-4 w-4" />, color: "#DC2626", bg: "#FEF2F2" },
              { label: "Destino", value: "Delegacia Virtual", icon: <Shield className="h-4 w-4" />, color: "#00A651", bg: "#DCFCE7" },
            ].map(item => (
              <div key={item.label} className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl" style={{ background: item.bg, color: item.color }}>{item.icon}</div>
                <div className="min-w-0">
                  <p className="text-[8px] font-bold uppercase tracking-wide text-[#9AA6B5]">{item.label}</p>
                  <p className="mt-0.5 line-clamp-2 text-[11px] font-extrabold leading-snug text-[#304054]">{item.value}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mx-4 mb-4 flex items-center gap-3 rounded-xl border border-[#BBE5CC] bg-[#F0FDF4] p-3.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#00A651]"><CheckCircle2 className="h-4 w-4" /></div>
            <div><p className="text-[11px] font-extrabold text-[#15803D]">Encaminhamento realizado</p><p className="mt-0.5 text-[9px] text-[#57906A]">Registro enviado ao canal oficial</p></div>
          </div>
        </section>

        <section className="rounded-2xl border border-[#C9DEF3] bg-[#EFF6FF] p-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#0066CC] shadow-sm"><Shield className="h-[18px] w-[18px]" /></div>
            <div>
              <h2 className="text-[12px] font-extrabold text-[#1E4F91]">Encaminhada à Delegacia Virtual</h2>
              <p className="mt-1.5 text-[10px] leading-relaxed text-[#5277A7]">Após a revisão, sua denúncia foi direcionada para o tratamento oficial. O andamento não é acompanhado pelo Pet Seguro.</p>
            </div>
          </div>
        </section>

        <section className="flex items-start gap-3 rounded-2xl border border-[#E1E8F0] bg-white p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F1F5F9] text-[#64748B]"><Lock className="h-4 w-4" /></div>
          <div><p className="text-[11px] font-extrabold text-[#304054]">Informações protegidas</p><p className="mt-1 text-[9px] leading-relaxed text-[#7B899A]">Os dados enviados são tratados de acordo com as regras de privacidade e segurança dos órgãos responsáveis.</p></div>
        </section>

        <button
          onClick={() => navigate(anonymous ? "login" : "home")}
          className="flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-[#0066CC] text-[12px] font-extrabold text-white shadow-[0_7px_20px_rgba(0,102,204,0.25)] transition-all active:scale-[0.98]"
        >
          {anonymous ? <ArrowLeft className="h-4 w-4" /> : <Home className="h-4 w-4" />}
          {anonymous ? "Voltar para o login" : "Voltar para o início"}
        </button>
      </main>
    </div>
  );
}

// ─── COMPLAINT DETAILS ────────────────────────────────────────────────────────

export function ComplaintDetailsScreen({ navigate, goBack }: NavProps) {
  const currentStep = 2; // "Em análise" is current in the demo

  return (
    <div className="flex flex-col min-h-screen" style={{ background: "#F8FAFC" }}>
      {/* Header */}
      <div
        className="px-5 pt-12 pb-5"
        style={{ background: "linear-gradient(150deg, #991B1B, #DC2626)" }}
      >
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={goBack}
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{ background: "rgba(255,255,255,0.15)" }}
          >
            <ArrowLeft className="h-5 w-5 text-white" />
          </button>
          <div className="flex-1">
            <p className="text-white/60 text-xs">Protocolo</p>
            <p className="text-white font-bold text-lg">#2341</p>
          </div>
          <div className="flex gap-2">
            <button className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: "rgba(255,255,255,0.15)" }}>
              <Share2 className="h-4 w-4 text-white" />
            </button>
          </div>
        </div>

        <div
          className="flex items-center gap-3 p-3 rounded-xl"
          style={{ background: "rgba(255,255,255,0.12)" }}
        >
          <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(255,255,255,0.15)" }}>
            <AlertTriangle className="h-5 w-5 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-white font-semibold text-sm">Maus-tratos em animal</p>
            <div className="flex items-center gap-1.5 mt-0.5">
              <MapPin className="h-3 w-3 text-white/60" />
              <p className="text-white/70 text-xs">Palmas Sul, TO</p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full" style={{ background: "rgba(255,200,0,0.2)" }}>
              <div className="w-1.5 h-1.5 rounded-full bg-yellow-300" />
              <span className="text-yellow-200 text-[11px] font-semibold">Em análise</span>
            </div>
            <p className="text-white/50 text-[10px]">19/06/2026 · 14:30</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-8" style={{ scrollbarWidth: "none" }}>

        {/* Responsible org */}
        <div className="px-4 pt-4">
          <div
            className="flex items-center gap-3 p-4 rounded-xl bg-white"
            style={{ border: "1px solid #F0F2F5", boxShadow: "0 1px 4px rgba(0,0,0,0.04)" }}
          >
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <Shield className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1">
              <p className="text-[11px] text-gray-400 font-medium">Órgão responsável</p>
              <p className="text-sm font-bold text-gray-900">SSP/TO — Proteção Animal</p>
            </div>
            <Badge variant="primary" className="text-[10px]">Ativo</Badge>
          </div>
        </div>

        {/* Photos */}
        <div className="px-4 pt-4">
          <p className="text-sm font-bold text-gray-900 mb-2.5">Evidências (3)</p>
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3].map(i => (
              <div key={i} className="aspect-square rounded-xl relative overflow-hidden" style={{ background: "#E8F4F8" }}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <Image className="h-8 w-8 text-blue-200" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>
            ))}
          </div>
        </div>

        {/* Map */}
        <div className="px-4 pt-4">
          <p className="text-sm font-bold text-gray-900 mb-2.5">Localização</p>
          <div
            className="rounded-xl overflow-hidden relative"
            style={{
              height: 120,
              background: "#D4E8F0",
              backgroundImage: "repeating-linear-gradient(0deg,#BDDCE8 0,#BDDCE8 1px,transparent 1px,transparent 30px),repeating-linear-gradient(90deg,#BDDCE8 0,#BDDCE8 1px,transparent 1px,transparent 30px)",
            }}
          >
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-white/70" style={{ top: "40%" }} />
            <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-white/70" style={{ left: "35%" }} />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex flex-col items-center">
                <div className="w-8 h-8 rounded-full flex items-center justify-center shadow border-2 border-white" style={{ background: "#DC2626" }}>
                  <MapPin className="h-4 w-4 text-white" />
                </div>
                <div className="w-1.5 h-1.5 rounded-full mt-0.5" style={{ background: "#DC2626" }} />
              </div>
            </div>
            <div className="absolute bottom-2.5 right-2.5">
              <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-semibold bg-white shadow" style={{ color: "#0066CC" }}>
                <Navigation className="h-3 w-3" />Ver no mapa
              </button>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="px-4 pt-4">
          <div className="bg-white rounded-xl p-4" style={{ border: "1px solid #F0F2F5" }}>
            <p className="text-sm font-bold text-gray-900 mb-2">Descrição</p>
            <p className="text-sm text-gray-600 leading-relaxed">
              Animal em condições precárias, sem alimentação há dias, amarrado em corrente curta no quintal. Vizinhos relatam que o animal fica sem água durante o calor intenso de Palmas.
            </p>
            <div className="flex gap-2 mt-3 flex-wrap">
              <span className="text-[11px] px-2.5 py-1 rounded-full font-medium" style={{ background: "#FEF2F2", color: "#DC2626" }}>Cão</span>
              <span className="text-[11px] px-2.5 py-1 rounded-full font-medium" style={{ background: "#FEF3C7", color: "#D97706" }}>Urgência: Alta</span>
              <span className="text-[11px] px-2.5 py-1 rounded-full font-medium" style={{ background: "#F0F4F8", color: "#6B7280" }}>1 animal</span>
            </div>
          </div>
        </div>

        {/* Notification notice */}
        <div className="px-4 pt-2">
          <div className="flex items-center gap-3 p-4 rounded-xl" style={{ background: "#EFF6FF", border: "1px solid #BFDBFE" }}>
            <Bell className="h-5 w-5 text-blue-500 shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-semibold text-blue-800">Notificações ativas</p>
              <p className="text-xs text-blue-600 mt-0.5">Você será avisado a cada atualização do caso.</p>
            </div>
            <Switch defaultChecked />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── MY COMPLAINTS ────────────────────────────────────────────────────────────

export const RICH_COMPLAINTS = [
  {
    id: "2341", type: "Maus-tratos", address: "Palmas Sul, TO",
    date: "19/06/2026", time: "14:30", status: "analysis",
    organ: "SSP/TO — Proteção Animal", urgency: "high",
    photos: 3,
  },
  {
    id: "2298", type: "Abandono", address: "Quadra 304 Sul, Palmas",
    date: "18/06/2026", time: "09:00", status: "open",
    organ: "Delegacia de Crimes Ambientais", urgency: "medium",
    photos: 1,
  },
  {
    id: "2201", type: "Sem água/alimento", address: "Plano Diretor Norte, TO",
    date: "15/06/2026", time: "17:30", status: "resolved",
    organ: "Vigilância Sanitária Municipal", urgency: "medium",
    photos: 2,
  },
  {
    id: "2099", type: "Comércio Ilegal", address: "Av. JK, Palmas/TO",
    date: "05/06/2026", time: "11:00", status: "closed",
    organ: "IBAMA/TO", urgency: "low",
    photos: 5,
  },
];

export const STATUS_META: Record<string, { label: string; color: string; bg: string; dot: string }> = {
  open:     { label: "Recebida",      color: "#0066CC", bg: "#EFF6FF", dot: "#0066CC" },
  analysis: { label: "Em análise",   color: "#D97706", bg: "#FFFBEB", dot: "#F59E0B" },
  attend:   { label: "Atendimento",  color: "#7C3AED", bg: "#F5F3FF", dot: "#7C3AED" },
  inspect:  { label: "Fiscalização", color: "#F97316", bg: "#FFF7ED", dot: "#F97316" },
  resolved: { label: "Finalizada",   color: "#059669", bg: "#F0FDF4", dot: "#059669" },
  closed:   { label: "Encerrada",    color: "#6B7280", bg: "#F9FAFB", dot: "#9CA3AF" },
};

export const URGENCY_META: Record<string, { label: string; color: string }> = {
  low:    { label: "Baixa",  color: "#059669" },
  medium: { label: "Média",  color: "#D97706" },
  high:   { label: "Alta",   color: "#DC2626" },
};

export function MyComplaintsScreen({ navigate, goBack }: NavProps) {
  const [filter, setFilter] = useState("all");
  const [showEmpty] = useState(false);

  const filters = [
    { id: "all",      label: "Todas" },
    { id: "open",     label: "Recebidas" },
    { id: "analysis", label: "Em Análise" },
    { id: "resolved", label: "Finalizadas" },
  ];

  const filtered = filter === "all"
    ? RICH_COMPLAINTS
    : RICH_COMPLAINTS.filter(c => c.status === filter);

  return (
    <div className="flex flex-col min-h-screen" style={{ background: "#F8FAFC" }}>
      {/* Header */}
      <div
        className="px-5 pt-12 pb-5"
        style={{ background: "linear-gradient(150deg, #991B1B, #DC2626)" }}
      >
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={goBack}
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{ background: "rgba(255,255,255,0.15)" }}
          >
            <ArrowLeft className="h-5 w-5 text-white" />
          </button>
          <div className="flex-1">
            <p className="text-white/60 text-xs">Pet Seguro</p>
            <p className="text-white font-bold text-lg">Minhas Denúncias</p>
          </div>
          <button
            onClick={() => navigate("new-complaint")}
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{ background: "rgba(255,255,255,0.15)" }}
          >
            <Plus className="h-5 w-5 text-white" />
          </button>
        </div>

        {/* Stats bar */}
        <div className="grid grid-cols-4 gap-1.5">
          {[
            { label: "Total", value: RICH_COMPLAINTS.length, color: "rgba(255,255,255,0.9)" },
            { label: "Análise", value: 1, color: "#FCD34D" },
            { label: "Atend.", value: 0, color: "#6EE7B7" },
            { label: "Resolv.", value: 1, color: "#86EFAC" },
          ].map(s => (
            <div key={s.label} className="rounded-xl p-2 text-center" style={{ background: "rgba(255,255,255,0.10)" }}>
              <p className="text-base font-bold" style={{ color: s.color }}>{s.value}</p>
              <p className="text-[9px]" style={{ color: "rgba(255,255,255,0.55)" }}>{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pb-8" style={{ scrollbarWidth: "none" }}>
        {/* Filters */}
        <div className="px-4 pt-4 flex gap-2 overflow-x-auto pb-2" style={{ scrollbarWidth: "none" }}>
          {filters.map(f => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className="shrink-0 px-4 py-2 rounded-full text-sm font-medium border transition-all active:scale-95"
              style={{
                borderColor: filter === f.id ? "#DC2626" : "#E5E7EB",
                background: filter === f.id ? "#DC2626" : "white",
                color: filter === f.id ? "white" : "#374151",
              }}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Empty state */}
        {(showEmpty || filtered.length === 0) && (
          <div className="flex flex-col items-center justify-center px-8 py-20 text-center">
            <div
              className="w-20 h-20 rounded-full flex items-center justify-center mb-5"
              style={{ background: "#FEF2F2" }}
            >
              <ClipboardList className="h-10 w-10" style={{ color: "#FECACA" }} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Nenhuma denúncia</h3>
            <p className="text-sm text-gray-400 mb-6 leading-relaxed">
              {filter === "all"
                ? "Você ainda não registrou nenhuma denúncia. Que tal começar agora?"
                : "Não há denúncias com este filtro."
              }
            </p>
            {filter === "all" && (
              <button
                onClick={() => navigate("new-complaint")}
                className="h-12 px-8 rounded-xl font-bold text-sm text-white flex items-center gap-2"
                style={{ background: "linear-gradient(135deg, #DC2626, #991B1B)" }}
              >
                <Plus className="h-4 w-4" />
                Fazer uma denúncia
              </button>
            )}
          </div>
        )}

        {/* Complaint cards */}
        {filtered.length > 0 && (
          <div className="px-4 pt-2 space-y-3">
            {filtered.map(c => {
              const sm = STATUS_META[c.status] ?? STATUS_META.open;
              const um = URGENCY_META[c.urgency];
              return (
                <button
                  key={c.id}
                  onClick={() => navigate("complaint-details")}
                  className="w-full text-left bg-white rounded-xl overflow-hidden transition-all active:scale-[0.99]"
                  style={{ border: "1px solid #F0F2F5", boxShadow: "0 2px 8px rgba(0,0,0,0.05)" }}
                >
                  {/* Status top bar */}
                  <div className="flex items-center justify-between px-4 py-2.5" style={{ background: sm.bg }}>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ background: sm.dot }} />
                      <span className="text-xs font-bold" style={{ color: sm.color }}>{sm.label}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-semibold" style={{ color: um.color }}>
                        ● {um.label}
                      </span>
                      <span className="text-[10px] text-gray-400 font-mono">#{c.id}</span>
                    </div>
                  </div>

                  {/* Card body */}
                  <div className="px-4 py-3">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div className="flex items-center gap-2.5">
                        <div
                          className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                          style={{ background: "#FEF2F2" }}
                        >
                          <AlertTriangle className="h-4 w-4" style={{ color: "#DC2626" }} />
                        </div>
                        <div>
                          <p className="font-bold text-sm text-gray-900">{c.type}</p>
                          <div className="flex items-center gap-1 mt-0.5">
                            <MapPin className="h-3 w-3 text-gray-400" />
                            <p className="text-xs text-gray-500">{c.address}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3 text-gray-400" />
                          <span className="text-[11px] text-gray-400">{c.date} · {c.time}</span>
                        </div>
                        {c.photos > 0 && (
                          <div className="flex items-center gap-1">
                            <Camera className="h-3 w-3 text-gray-400" />
                            <span className="text-[11px] text-gray-400">{c.photos}</span>
                          </div>
                        )}
                      </div>
                      <ChevronRight className="h-4 w-4 text-gray-300" />
                    </div>

                    <p className="text-[10px] text-gray-400 mt-2">{c.organ}</p>
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {/* FAB */}
        <div className="fixed bottom-6 right-4 z-20">
          <button
            onClick={() => navigate("new-complaint")}
            className="w-14 h-14 rounded-full flex items-center justify-center shadow-xl transition-all active:scale-90"
            style={{ background: "linear-gradient(135deg, #DC2626, #991B1B)", boxShadow: "0 6px 20px rgba(220,38,38,0.4)" }}
          >
            <Plus className="h-6 w-6 text-white" />
          </button>
        </div>
      </div>
    </div>
  );
}
