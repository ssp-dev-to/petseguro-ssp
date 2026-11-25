import React, { useState } from "react";
import {
  AlertTriangle, PawPrint, MapPin, Clock, Eye, Share2, MessageSquare,
  Plus, ArrowLeft, ChevronRight, Phone, Calendar, Search, Check, CheckCircle, X,
  Shield, Heart, PhoneCall, Sparkles, Filter,
  Image, Camera, Lightbulb, User, Navigation, Star,
  Edit2, Pin, Trash2,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Switch } from "../components/ui/switch";
import { Screen, NavProps, PS } from "../shared";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import petImg7  from "@/imports/image-7.png";   // Rex — cachorro dourado
import petImg8  from "@/imports/image-8.png";   // Mia — gato branco
import petImg10 from "@/imports/image-10.png";  // Sem nome — cachorro caramelo
import petImg13 from "@/imports/image-13.png";  // Romeu — gato preto
import foundCatImg from "@/imports/image.png";
import foundDogImg from "@/imports/image-2.png";

export interface AnimalRecord {
  id: string;
  type: "lost" | "found";
  name?: string;
  species: string;
  breed: string;
  sex: string;
  size: string;
  color: string;
  age?: string;
  date: string;
  neighborhood: string;
  location: string;
  timeAgo: string;
  distance: string;
  emoji: string;
  bg: string;
  photo?: string;       // foto real importada como módulo ES
  urgent?: boolean;
  microchip?: boolean;
  collar?: boolean;
  collarDescription?: string;
  description: string;
  contact?: string;
}

const PINNED_ANIMALS_KEY = "pet-seguro-pinned-animals";

function readPinnedAnimalIds() {
  if (typeof window === "undefined") return new Set<string>();
  try {
    return new Set<string>(JSON.parse(window.localStorage.getItem(PINNED_ANIMALS_KEY) ?? "[]"));
  } catch {
    return new Set<string>();
  }
}

function savePinnedAnimalIds(ids: Set<string>) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(PINNED_ANIMALS_KEY, JSON.stringify([...ids]));
}

function animalRegistrationTime(animal: AnimalRecord) {
  const [day, month, year] = animal.date.split("/").map(Number);
  return new Date(year || 0, (month || 1) - 1, day || 1).getTime();
}

function orderAnimals(animals: AnimalRecord[], pinnedIds: Set<string>) {
  return [...animals].sort((a, b) => {
    const pinDifference = Number(pinnedIds.has(b.id)) - Number(pinnedIds.has(a.id));
    return pinDifference || animalRegistrationTime(b) - animalRegistrationTime(a);
  });
}

export const MOCK_LOST: AnimalRecord[] = [
  {
    id: "l1", type: "lost", name: "Rex", species: "Cão", breed: "Labrador Amarelo",
    sex: "Macho", size: "Grande", color: "Amarelo dourado", age: "3 anos",
    date: "18/06/2026", neighborhood: "Quadra 304 Sul", location: "Palmas, TO",
    timeAgo: "há 1 dia", distance: "0,8 km",
    emoji: "🐕", bg: "linear-gradient(145deg,#FEF9C3,#FDE68A)", photo: petImg7,
    microchip: true, collar: true,
    description: "Rex desapareceu perto de casa. Usa coleira azul e tem microchip. Muito dócil e sociável.",
    contact: "(63) 9 9000-0001",
  },
  {
    id: "l2", type: "lost", name: "Mia", species: "Gato", breed: "Persa",
    sex: "Fêmea", size: "Pequeno", color: "Branca", age: "2 anos",
    date: "16/06/2026", neighborhood: "Plano Diretor Norte", location: "Palmas, TO",
    timeAgo: "há 3 dias", distance: "1,4 km",
    emoji: "🐈", bg: "linear-gradient(145deg,#FCE7F3,#FBCFE8)", photo: petImg8,
    urgent: false, microchip: true,
    description: "Mia é uma gata persa branca muito meiga. Desapareceu após fogos de artifício.",
    contact: "(63) 9 9000-0002",
  },
  {
    id: "l3", type: "lost", name: "Romeu", species: "Gato", breed: "SRD",
    sex: "Macho", size: "Pequeno", color: "Preto", age: "2 anos",
    date: "20/06/2026", neighborhood: "Plano Diretor Sul", location: "Palmas, TO",
    timeAgo: "há 6h", distance: "1,6 km",
    emoji: "🐈‍⬛", bg: "linear-gradient(145deg,#1E293B,#334155)", photo: petImg13,
    microchip: false, collar: true, collarDescription: "Coleira verde sem plaquinha",
    description: "Romeu desapareceu próximo de casa. É um gato preto, calmo e um pouco assustado com desconhecidos. Usa coleira verde.",
    contact: "(63) 9 9000-0007",
  },
];

export const MOCK_FOUND: AnimalRecord[] = [
  {
    id: "f1", type: "found", species: "Gato", breed: "SRD",
    sex: "Fêmea", size: "Pequeno", color: "Laranja",
    date: "19/06/2026", neighborhood: "Jardim Taquari", location: "Palmas, TO",
    timeAgo: "há 3h", distance: "0,6 km",
    emoji: "🐱", bg: "linear-gradient(145deg,#DCFCE7,#BBF7D0)",
    description: "Gatinho laranja encontrado sem coleira. Filhote, aparentemente saudável.",
    contact: "(63) 9 9000-0003",
  },
  {
    id: "f2", type: "found", species: "Cão", breed: "SRD",
    sex: "Fêmea", size: "Médio", color: "Caramelo",
    date: "17/06/2026", neighborhood: "Palmas Sul Q406", location: "Palmas, TO",
    timeAgo: "há 2 dias", distance: "2,0 km",
    emoji: "🐶", bg: "linear-gradient(145deg,#FEF3C7,#FDE68A)", photo: petImg10,
    description: "Cachorra caramelo encontrada na rua. Muito dócil, aparenta ser doméstica.",
    contact: "(63) 9 9000-0004",
  },
  {
    id: "f3", type: "found", species: "Gato", breed: "Siamês mestiço",
    sex: "Macho", size: "Pequeno", color: "Creme com extremidades cinzas",
    date: "20/06/2026", neighborhood: "Rodoviária de Palmas", location: "Palmas, TO",
    timeAgo: "há 1h", distance: "1,1 km",
    emoji: "🐱", bg: "linear-gradient(145deg,#E0F2FE,#BAE6FD)", photo: foundCatImg,
    description: "Gato jovem de olhos azuis encontrado dentro de uma mochila próxima à rodoviária. Está alerta, dócil e aparentemente saudável.",
    contact: "(63) 9 9000-0005",
  },
  {
    id: "f4", type: "found", species: "Cão", breed: "SRD",
    sex: "Macho", size: "Médio", color: "Caramelo",
    date: "20/06/2026", neighborhood: "Jardim Aureny III", location: "Palmas, TO",
    timeAgo: "há 4h", distance: "3,2 km",
    emoji: "🐕", bg: "linear-gradient(145deg,#FEF3C7,#FDE68A)", photo: foundDogImg,
    description: "Cão caramelo encontrado caminhando sozinho próximo à calçada. Não usava coleira e aparenta estar bem cuidado.",
    contact: "(63) 9 9000-0006",
  },
];

// ─── LOST & FOUND MODULE ─────────────────────────────────────────────────────

export function AnimalCard({
  animal,
  navigate,
  pinned = false,
  onTogglePinned,
}: {
  animal: AnimalRecord;
  navigate: (s: Screen, p?: Record<string, any>) => void;
  pinned?: boolean;
  onTogglePinned?: () => void;
}) {
  const isLost = animal.type === "lost";
  const accentColor = isLost ? "#F97316" : "#00A651";

  return (
    <article
      className="relative bg-white rounded-xl overflow-hidden transition-all"
      style={{ boxShadow: "0 4px 16px rgba(15,35,66,0.07)", border: "1px solid #E1E7EF" }}
    >
      <button
        onClick={() => navigate("animal-details", { animal })}
        className="w-full p-2 flex gap-2.5 text-left transition-all active:bg-gray-50"
      >
        <div
          className="w-24 h-24 rounded-xl shrink-0 relative overflow-hidden"
          style={{ background: animal.bg }}
        >
          {animal.photo ? (
            <ImageWithFallback
              src={animal.photo}
              alt={animal.name ?? animal.species}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-4xl">
              <span role="img">{animal.emoji}</span>
            </div>
          )}
          <div
            className="absolute inset-x-0 bottom-0 h-5 flex items-center justify-center"
            style={{ background: accentColor }}
          >
            <span className="text-[8px] font-extrabold uppercase tracking-[0.08em] text-white">
              {isLost ? "Desaparecido" : "Encontrado"}
            </span>
          </div>
        </div>

        <div className="flex-1 min-w-0 py-1 pr-6">
          <p className="font-extrabold text-[14px] truncate" style={{ color: "#172033", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
            {animal.name ?? "Sem identificação"}
          </p>
          <p className="text-[10px] font-medium truncate mt-0.5" style={{ color: "#718096" }}>
            {animal.species} · {animal.breed}
          </p>

          <div className="mt-2.5 space-y-1.5">
            <div className="flex items-center gap-1.5 min-w-0">
              <MapPin className="h-3 w-3 shrink-0" style={{ color: accentColor }} />
              <span className="text-[10px] font-semibold truncate" style={{ color: "#526176" }}>{animal.neighborhood}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock className="h-3 w-3 shrink-0" style={{ color: "#94A3B8" }} />
              <span className="text-[9px] font-medium" style={{ color: "#718096" }}>{animal.timeAgo}</span>
            </div>
          </div>
        </div>
      </button>

      <button
        onClick={onTogglePinned}
        aria-label={pinned ? "Desafixar animal" : "Fixar animal"}
        aria-pressed={pinned}
        className="absolute top-2.5 right-2.5 w-8 h-8 flex items-center justify-center transition-all active:scale-90"
      >
        <Pin className="h-[15px] w-[15px]" style={{ color: pinned ? "#DC2626" : "#94A3B8", fill: pinned ? "#FEE2E2" : "none" }} />
      </button>
    </article>
  );
}

export function AnimalListScreen({ navigate, goBack }: NavProps) {
  const [tab, setTab] = useState<"all" | "lost" | "found" | "pinned">("all");
  const [search, setSearch] = useState("");
  const [pinnedAnimals, setPinnedAnimals] = useState<Set<string>>(() => readPinnedAnimalIds());

  const allAnimals = [...MOCK_LOST, ...MOCK_FOUND];
  const sourceAnimals = tab === "all" ? allAnimals : tab === "lost" ? MOCK_LOST : tab === "found" ? MOCK_FOUND : allAnimals.filter(animal => pinnedAnimals.has(animal.id));
  const displayed = orderAnimals(sourceAnimals, pinnedAnimals)
    .filter(a => !search || (a.name ?? "").toLowerCase().includes(search.toLowerCase()) || a.breed.toLowerCase().includes(search.toLowerCase()));

  const togglePinned = (id: string) => {
    setPinnedAnimals(current => {
      const next = new Set(current);
      next.has(id) ? next.delete(id) : next.add(id);
      savePinnedAnimalIds(next);
      return next;
    });
  };

  return (
    <div className="flex flex-col min-h-screen" style={{ background: "#F0F4F8" }}>
      {/* Header */}
      <div
        className="px-5 pt-12 pb-5 relative"
        style={{ background: "linear-gradient(150deg, #002952 0%, #003D7A 40%, #0066CC 100%)" }}
      >
        <div className="flex items-center mb-4">
          <div className="flex items-center gap-3">
            <button onClick={goBack} className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: "rgba(255,255,255,0.12)" }}>
              <ArrowLeft className="h-5 w-5 text-white" />
            </button>
            <div>
              <h1 className="text-white text-lg font-bold">Animais Perdidos</h1>
              <p className="text-blue-200 text-xs">& Encontrados · Palmas/TO</p>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Buscar por nome, raça, cor..."
            className="w-full h-11 pl-10 pr-10 rounded-xl text-sm outline-none"
            style={{ background: "white", color: "#1F2937" }}
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center" style={{ background: "#F0F4F8" }}>
            <Filter className="h-3.5 w-3.5 text-gray-600" />
          </button>
        </div>

      </div>

      {/* Match Alert */}
      <div className="px-4 -mt-1 mb-1 mt-4">
        <button
          onClick={() => navigate("animal-match")}
          className="w-full text-left rounded-xl p-3 flex items-center gap-3 transition-all active:scale-[0.98]"
          style={{ background: "linear-gradient(135deg, #7C3AED, #5B21B6)", boxShadow: "0 4px 16px rgba(124,58,237,0.3)" }}
        >
          <div className="w-9 h-9 rounded-full flex items-center justify-center shrink-0" style={{ background: "rgba(255,255,255,0.2)" }}>
            <Sparkles className="h-4 w-4 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-white text-xs font-bold">🔔 Possível correspondência detectada!</p>
            <p className="text-purple-200 text-[11px]">Rex × Cão encontrado — 87% compatibilidade</p>
          </div>
          <ChevronRight className="h-4 w-4 text-white/60 shrink-0" />
        </button>
      </div>

      {/* Tabs */}
      <div className="px-4 mt-3 mb-3">
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
          {([
            { id: "all", label: "Todos", count: allAnimals.length },
            { id: "lost", label: "Perdidos", count: MOCK_LOST.length },
            { id: "found", label: "Encontrados", count: MOCK_FOUND.length },
            { id: "pinned", label: "Fixados", count: pinnedAnimals.size },
          ] as const).map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className="shrink-0 flex items-center justify-center gap-1.5 h-9 px-3 rounded-xl text-[11px] font-extrabold transition-all"
              style={{
                background: tab === t.id ? (t.id === "lost" ? "#F97316" : t.id === "found" ? "#00A651" : t.id === "pinned" ? "#DC2626" : "#0066CC") : "#FFFFFF",
                color: tab === t.id ? "#FFFFFF" : "#64748B",
                border: tab === t.id ? "1px solid transparent" : "1px solid #E2E8F0",
                boxShadow: tab === t.id ? "0 4px 12px rgba(15,35,66,0.14)" : "none",
              }}
            >
              {t.id === "pinned" && <Pin className="h-3 w-3" style={{ fill: tab === "pinned" ? "#FEE2E2" : "none" }} />}
              {t.label}
              <span
                className="min-w-4 h-4 px-1 rounded-full text-[9px] flex items-center justify-center"
                style={{ background: tab === t.id ? "rgba(255,255,255,0.22)" : "#F1F5F9" }}
              >
                {t.count}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 pb-8" style={{ scrollbarWidth: "none" }}>
        {displayed.length > 0 ? (
          <div className="space-y-3">
            {displayed.map(a => (
              <AnimalCard
                key={a.id}
                animal={a}
                navigate={navigate}
                pinned={pinnedAnimals.has(a.id)}
                onTogglePinned={() => togglePinned(a.id)}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
              {tab === "pinned" ? <Pin className="h-7 w-7 text-gray-400" /> : <Search className="h-7 w-7 text-gray-400" />}
            </div>
            <p className="font-semibold text-gray-700">{tab === "pinned" ? "Nenhum animal fixado" : "Nenhum resultado"}</p>
            <p className="text-sm text-gray-400 mt-1">{tab === "pinned" ? "Use o alfinete para manter um animal em destaque" : "Tente outros termos de busca"}</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── LOST ANIMAL — MULTI-STEP FORM ───────────────────────────────────────────

export function LostAnimalScreen({ navigate, goBack, params }: NavProps) {
  const editingAnimal: AnimalRecord | undefined = params?.editing ? params?.animal : undefined;
  const [step, setStep] = useState(1);
  const [name, setName] = useState(editingAnimal?.name ?? "");
  const [species, setSpecies] = useState(editingAnimal?.species ?? "");
  const [breed, setBreed] = useState(editingAnimal?.breed ?? "");
  const [sex, setSex] = useState(editingAnimal?.sex ?? "");
  const [size, setSize] = useState(editingAnimal?.size ?? "");
  const [color, setColor] = useState(editingAnimal?.color ?? "");
  const [age, setAge] = useState(editingAnimal?.age ?? "");
  const [date, setDate] = useState(editingAnimal?.date ?? "");
  const [neighborhood, setNeighborhood] = useState(editingAnimal?.neighborhood ?? "");
  const [location, setLocation] = useState(editingAnimal?.location ?? "Palmas, TO");
  const [description, setDescription] = useState(editingAnimal?.description ?? "");
  const [contact, setContact] = useState(editingAnimal?.contact ?? "");
  const [collarDescription, setCollarDescription] = useState(editingAnimal?.collarDescription ?? "");
  const [extras, setExtras] = useState({
    microchip: editingAnimal?.microchip ?? false,
    collar: editingAnimal?.collar ?? false,
  });
  const [loading, setLoading] = useState(false);

  const TOTAL = 4;
  const ORANGE = "#F97316";

  const handleSubmit = () => {
    setLoading(true);
    const animal: AnimalRecord = {
      id: editingAnimal?.id ?? `lost-${Date.now()}`,
      type: "lost",
      name: name.trim() || "Sem identificação",
      species: species || "Não informada",
      breed: breed.trim() || "Não informada",
      sex: sex || "Não informado",
      size: size || "Não informado",
      color: color.trim() || "Não informada",
      age: age.trim() || undefined,
      date: date || new Date().toLocaleDateString("pt-BR"),
      neighborhood: neighborhood.trim() || "Último local não informado",
      location: location.trim() || "Palmas, TO",
      timeAgo: editingAnimal?.timeAgo ?? "agora",
      distance: editingAnimal?.distance ?? "—",
      emoji: species === "Gato" ? "🐈" : species === "Cão" ? "🐕" : "🐾",
      bg: editingAnimal?.bg ?? "linear-gradient(145deg,#FEF9C3,#FDE68A)",
      photo: editingAnimal?.photo,
      microchip: extras.microchip,
      collar: extras.collar,
      collarDescription: extras.collar ? collarDescription.trim() || "Usa coleira" : undefined,
      description: description.trim() || "Nenhuma informação adicional foi fornecida.",
      contact: contact.trim() || undefined,
    };
    setTimeout(() => { setLoading(false); navigate("animal-details", { animal, fromRegistry: Boolean(editingAnimal) }); }, 1500);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Header */}
      <div className="px-5 pt-12 pb-4" style={{ background: "linear-gradient(135deg, #C2410C, #F97316)" }}>
        <div className="flex items-center gap-3 mb-3">
          <button onClick={goBack} className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: "rgba(255,255,255,0.15)" }}>
            <ArrowLeft className="h-5 w-5 text-white" />
          </button>
          <div>
            <h1 className="text-white font-bold text-lg">{editingAnimal ? "Editar Animal Desaparecido" : "Animal Desaparecido"}</h1>
            <p className="text-orange-100 text-xs">Passo {step} de {TOTAL}</p>
          </div>
        </div>
        <div className="flex gap-1">
          {Array.from({ length: TOTAL }, (_, i) => (
            <div key={i} className="flex-1 h-1.5 rounded-full" style={{ background: i < step ? "white" : "rgba(255,255,255,0.25)" }} />
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 pb-8" style={{ scrollbarWidth: "none" }}>

        {/* STEP 1 — PHOTOS */}
        {step === 1 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Fotos do Animal</h2>
              <p className="text-sm text-gray-500">Foto clara aumenta as chances de reencontro</p>
            </div>

            <button className="w-full h-52 rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-3 transition-all active:scale-[0.98]" style={{ borderColor: ORANGE, background: "#FFF7ED" }}>
              <div className="w-14 h-14 rounded-xl flex items-center justify-center" style={{ background: ORANGE }}>
                <Camera className="h-7 w-7 text-white" />
              </div>
              <div className="text-center">
                <p className="font-semibold text-sm" style={{ color: ORANGE }}>Adicionar foto principal</p>
                <p className="text-xs text-gray-400 mt-0.5">Toque para tirar foto ou escolher da galeria</p>
              </div>
            </button>

            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Fotos adicionais (até 5)</p>
              <div className="grid grid-cols-4 gap-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className="aspect-square rounded-xl bg-gray-100 flex items-center justify-center">
                    <Image className="h-5 w-5 text-gray-400" />
                  </div>
                ))}
                <button className="aspect-square rounded-xl border-2 border-dashed border-gray-200 flex items-center justify-center">
                  <Plus className="h-5 w-5 text-gray-400" />
                </button>
              </div>
            </div>

            <div className="p-3 rounded-xl flex items-start gap-2" style={{ background: "#FFF7ED" }}>
              <Lightbulb className="h-4 w-4 mt-0.5 shrink-0" style={{ color: ORANGE }} />
              <p className="text-xs text-orange-700">Dica: use fotos de frente, perfil e de características únicas como manchas ou coleira.</p>
            </div>

            <Button className="w-full" size="lg" style={{ background: ORANGE }} onClick={() => setStep(2)}>
              Próximo — Informações do Animal
            </Button>
          </div>
        )}

        {/* STEP 2 — ANIMAL INFO */}
        {step === 2 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Informações do Animal</h2>
              <p className="text-sm text-gray-500">Seja o mais detalhista possível</p>
            </div>

            <Input label="Nome do animal" placeholder="Ex: Rex, Mia, Bob..." value={name} onChange={event => setName(event.target.value)} leftIcon={<PawPrint className="h-4 w-4" />} />

            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Espécie *</p>
              <div className="flex gap-2">
                {["Cão", "Gato", "Outro"].map(s => (
                  <button key={s} onClick={() => setSpecies(s)}
                    className="flex-1 h-10 rounded-xl text-sm font-medium transition-all border-2"
                    style={{ borderColor: species === s ? ORANGE : "#E5E7EB", background: species === s ? "#FFF7ED" : "white", color: species === s ? ORANGE : "#6B7280" }}
                  >{s}</button>
                ))}
              </div>
            </div>

            <Input label="Raça" placeholder="Ex: Labrador, SRD, Persa..." value={breed} onChange={event => setBreed(event.target.value)} />

            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Sexo *</p>
              <div className="grid grid-cols-3 gap-2">
                {["Macho", "Fêmea", "Não sei"].map(s => (
                  <button key={s} onClick={() => setSex(s)}
                    className="h-10 rounded-xl text-xs font-medium border-2 transition-all"
                    style={{ borderColor: sex === s ? ORANGE : "#E5E7EB", background: sex === s ? "#FFF7ED" : "white", color: sex === s ? ORANGE : "#6B7280" }}
                  >{s}</button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Porte *</p>
              <div className="grid grid-cols-3 gap-2">
                {["Pequeno", "Médio", "Grande"].map(s => (
                  <button key={s} onClick={() => setSize(s)}
                    className="h-10 rounded-xl text-xs font-bold border-2 transition-all"
                    style={{ borderColor: size === s ? ORANGE : "#E5E7EB", background: size === s ? "#FFF7ED" : "white", color: size === s ? ORANGE : "#6B7280" }}
                  >{s}</button>
                ))}
              </div>
            </div>

            <Input label="Cor predominante" placeholder="Ex: Amarelo dourado, malhado..." value={color} onChange={event => setColor(event.target.value)} />
            <Input label="Idade aproximada" placeholder="Ex: 3 anos, 6 meses..." value={age} onChange={event => setAge(event.target.value)} />

            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setStep(1)}>Voltar</Button>
              <Button className="flex-1" style={{ background: ORANGE }} onClick={() => setStep(3)}>Próximo</Button>
            </div>
          </div>
        )}

        {/* STEP 3 — LOCATION */}
        {step === 3 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Localização</h2>
              <p className="text-sm text-gray-500">Onde e quando o animal desapareceu</p>
            </div>

            <Input label="Data do desaparecimento" placeholder="DD/MM/AAAA" value={date} onChange={event => setDate(event.target.value)} leftIcon={<Calendar className="h-4 w-4" />} />

            <div>
              <p className="text-sm font-medium text-gray-700 mb-2">Marcar no mapa</p>
              <div
                className="h-40 rounded-xl flex items-center justify-center border-2 border-dashed relative overflow-hidden"
                style={{ borderColor: ORANGE, background: "#E8F4F8" }}
              >
                <div className="absolute inset-0" style={{
                  backgroundImage: "repeating-linear-gradient(0deg,#d0e8f0 0,#d0e8f0 1px,transparent 1px,transparent 30px),repeating-linear-gradient(90deg,#d0e8f0 0,#d0e8f0 1px,transparent 1px,transparent 30px)",
                }} />
                <div className="relative text-center">
                  <div className="w-10 h-10 rounded-full mx-auto mb-2 flex items-center justify-center" style={{ background: ORANGE }}>
                    <MapPin className="h-5 w-5 text-white" />
                  </div>
                  <p className="text-xs font-medium" style={{ color: ORANGE }}>Toque para marcar o local</p>
                </div>
              </div>
            </div>

            <Input label="Último bairro onde foi visto" placeholder="Ex: Jardim Aureny III" value={neighborhood} onChange={event => setNeighborhood(event.target.value)} leftIcon={<MapPin className="h-4 w-4" />} />
            <Input label="Cidade / UF" placeholder="Ex: Palmas, TO" value={location} onChange={event => setLocation(event.target.value)} />
            <Textarea label="Descrição do desaparecimento" placeholder="Descreva as circunstâncias, características marcantes e comportamento do animal." value={description} onChange={event => setDescription(event.target.value)} rows={4} />

            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setStep(2)}>Voltar</Button>
              <Button className="flex-1" style={{ background: ORANGE }} onClick={() => setStep(4)}>Próximo</Button>
            </div>
          </div>
        )}

        {/* STEP 4 — CONTACT + EXTRAS */}
        {step === 4 && (
          <div className="space-y-5">
            <div>
              <h2 className="text-lg font-bold text-gray-900">Contato e Detalhes</h2>
              <p className="text-sm text-gray-500">Dados exibidos de forma protegida no perfil</p>
            </div>

            <Input label="Telefone de contato" placeholder="(63) 9 0000-0000" value={contact} onChange={event => setContact(event.target.value)} leftIcon={<Phone className="h-4 w-4" />} />

            <div className="p-4 bg-white rounded-xl space-y-3" style={{ border: "1px solid #F0F2F5", boxShadow: "0 1px 6px rgba(0,0,0,0.05)" }}>
              <p className="text-sm font-semibold text-gray-900">Sinais de identificação</p>
              {[
                { key: "microchip" as const, label: "Possui microchip", icon: "💡" },
                { key: "collar" as const, label: "Usa coleira", icon: "🟦" },
              ].map(item => (
                <div key={item.key} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span>{item.icon}</span>
                    <span className="text-sm text-gray-700">{item.label}</span>
                  </div>
                  <Switch
                    checked={extras[item.key]}
                    onCheckedChange={v => setExtras(e => ({ ...e, [item.key]: v }))}
                  />
                </div>
              ))}
              {extras.collar && (
                <Input label="Descrição da coleira" placeholder="Ex: Coleira azul com plaquinha" value={collarDescription} onChange={event => setCollarDescription(event.target.value)} />
              )}
            </div>

            <div className="p-3 rounded-xl flex items-start gap-2" style={{ background: "#FFF7ED" }}>
              <Shield className="h-4 w-4 mt-0.5 shrink-0" style={{ color: ORANGE }} />
              <p className="text-xs text-orange-700">Seus dados são protegidos. O telefone será visível apenas para pessoas registradas no sistema.</p>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={() => setStep(3)}>Voltar</Button>
              <Button
                variant="warning"
                className="flex-1"
                loading={loading}
                onClick={handleSubmit}
              >
                <AlertTriangle className="h-4 w-4" />
                {editingAnimal ? "Salvar alterações" : "Registrar"}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── FOUND ANIMAL FORM ───────────────────────────────────────────────────────

export function FoundAnimalScreen({ navigate, goBack, params }: NavProps) {
  const editingAnimal: AnimalRecord | undefined = params?.editing ? params?.animal : undefined;
  const [name, setName] = useState(editingAnimal?.name ?? "");
  const [species, setSpecies] = useState(editingAnimal?.species ?? "");
  const [breed, setBreed] = useState(editingAnimal?.breed ?? "");
  const [sex, setSex] = useState(editingAnimal?.sex ?? "");
  const [size, setSize] = useState(editingAnimal?.size ?? "");
  const [color, setColor] = useState(editingAnimal?.color ?? "");
  const [date, setDate] = useState(editingAnimal?.date ?? "");
  const [neighborhood, setNeighborhood] = useState(editingAnimal?.neighborhood ?? "");
  const [location, setLocation] = useState(editingAnimal?.location ?? "Palmas, TO");
  const [description, setDescription] = useState(editingAnimal?.description ?? "");
  const [contact, setContact] = useState(editingAnimal?.contact ?? "");
  const [loading, setLoading] = useState(false);
  const GREEN = "#00A651";

  const handleSubmit = () => {
    setLoading(true);
    const animal: AnimalRecord = {
      id: editingAnimal?.id ?? `found-${Date.now()}`,
      type: "found",
      name: name.trim() || undefined,
      species: species || "Não informada",
      breed: breed.trim() || "Não informada",
      sex: sex || "Não informado",
      size: size || "Não informado",
      color: color.trim() || "Não informada",
      date: date || new Date().toLocaleDateString("pt-BR"),
      neighborhood: neighborhood.trim() || "Local não informado",
      location: location.trim() || "Palmas, TO",
      timeAgo: editingAnimal?.timeAgo ?? "agora",
      distance: editingAnimal?.distance ?? "—",
      emoji: species === "Gato" ? "🐱" : species === "Cão" ? "🐶" : "🐾",
      bg: editingAnimal?.bg ?? "linear-gradient(145deg,#DCFCE7,#BBF7D0)",
      photo: editingAnimal?.photo,
      description: description.trim() || "Nenhuma característica adicional foi informada.",
      contact: contact.trim() || undefined,
    };
    setTimeout(() => { setLoading(false); navigate("animal-details", { animal, fromRegistry: Boolean(editingAnimal) }); }, 1500);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <div className="px-5 pt-12 pb-5" style={{ background: "linear-gradient(135deg, #006431, #00A651)" }}>
        <div className="flex items-center gap-3">
          <button onClick={goBack} className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: "rgba(255,255,255,0.15)" }}>
            <ArrowLeft className="h-5 w-5 text-white" />
          </button>
          <div>
            <h1 className="text-white font-bold text-lg">{editingAnimal ? "Editar Animal Encontrado" : "Animal Encontrado"}</h1>
            <p className="text-green-100 text-xs">{editingAnimal ? "Atualize as informações do perfil" : "Registre as informações do animal"}</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 pb-8 space-y-5" style={{ scrollbarWidth: "none" }}>
        <div className="rounded-xl border border-[#BBF7D0] bg-[#F0FDF4] p-3.5">
          <div className="flex items-start gap-3">
            <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#00A651]" />
            <div>
              <p className="text-sm font-semibold text-[#166534]">Crie o perfil do animal encontrado</p>
              <p className="mt-0.5 text-xs leading-relaxed text-[#57906A]">As informações abaixo serão exibidas no perfil público e ajudarão o tutor a reconhecer o animal.</p>
            </div>
          </div>
        </div>

        {/* Photos */}
        <div>
          <p className="text-sm font-semibold text-gray-900 mb-2">Fotos do Animal</p>
          <button className="w-full h-44 rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-2 transition-all" style={{ borderColor: GREEN, background: "#F0FDF4" }}>
            <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: GREEN }}>
              <Camera className="h-6 w-6 text-white" />
            </div>
            <p className="text-sm font-medium" style={{ color: GREEN }}>Adicionar fotos</p>
            <p className="text-xs text-gray-400">Fotos claras ajudam a identificar o tutor</p>
          </button>
        </div>

        {/* Animal profile data */}
        <section className="space-y-4 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-[0_3px_14px_rgba(15,35,66,0.05)]">
          <div className="flex items-center gap-2">
            <PawPrint className="h-4 w-4 text-[#00A651]" />
            <h2 className="text-sm font-bold text-gray-900">Ficha do animal</h2>
          </div>

          <Input label="Nome ou identificação (opcional)" placeholder="Ex: Sem identificação" value={name} onChange={event => setName(event.target.value)} />

          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">Espécie</p>
            <div className="flex gap-2">
              {["Cão", "Gato", "Outro"].map(s => (
                <button key={s} onClick={() => setSpecies(s)}
                  className="flex-1 h-10 rounded-xl text-sm font-medium border-2 transition-all"
                  style={{ borderColor: species === s ? GREEN : "#E5E7EB", background: species === s ? "#F0FDF4" : "white", color: species === s ? GREEN : "#6B7280" }}
                >{s}</button>
              ))}
            </div>
          </div>

          <Input label="Raça (estimada)" placeholder="Ex: SRD, Labrador..." value={breed} onChange={event => setBreed(event.target.value)} />

          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">Sexo (estimado)</p>
            <div className="grid grid-cols-3 gap-2">
              {["Macho", "Fêmea", "Não sei"].map(s => (
                <button key={s} onClick={() => setSex(s)}
                  className="h-10 rounded-xl text-xs font-medium border-2 transition-all"
                  style={{ borderColor: sex === s ? GREEN : "#E5E7EB", background: sex === s ? "#F0FDF4" : "white", color: sex === s ? GREEN : "#6B7280" }}
                >{s}</button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">Porte</p>
            <div className="grid grid-cols-3 gap-2">
              {["Pequeno", "Médio", "Grande"].map(s => (
                <button key={s} onClick={() => setSize(s)}
                  className="h-10 rounded-xl text-xs font-bold border-2 transition-all"
                  style={{ borderColor: size === s ? GREEN : "#E5E7EB", background: size === s ? "#F0FDF4" : "white", color: size === s ? GREEN : "#6B7280" }}
                >{s}</button>
              ))}
            </div>
          </div>

          <Input label="Cor predominante" placeholder="Ex: Caramelo, preto e branco..." value={color} onChange={event => setColor(event.target.value)} />
        </section>

        {/* Location shown on the profile */}
        <section className="space-y-4 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-[0_3px_14px_rgba(15,35,66,0.05)]">
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-[#00A651]" />
            <h2 className="text-sm font-bold text-gray-900">Local do encontro</h2>
          </div>

          <div className="h-36 rounded-xl relative overflow-hidden" style={{ background: "#E8F4F8" }}>
            <div className="absolute inset-0" style={{
              backgroundImage: "repeating-linear-gradient(0deg,#d0e8f0 0,#d0e8f0 1px,transparent 1px,transparent 30px),repeating-linear-gradient(90deg,#d0e8f0 0,#d0e8f0 1px,transparent 1px,transparent 30px)",
            }} />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-10 h-10 rounded-full mx-auto mb-1 flex items-center justify-center" style={{ background: GREEN }}>
                  <MapPin className="h-5 w-5 text-white" />
                </div>
                <p className="text-xs font-medium" style={{ color: GREEN }}>Marcar localização</p>
              </div>
            </div>
          </div>

          <Input label="Data do encontro" placeholder="DD/MM/AAAA" value={date} onChange={event => setDate(event.target.value)} leftIcon={<Calendar className="h-4 w-4" />} />
          <Input label="Bairro" placeholder="Ex: Jardim Taquari" value={neighborhood} onChange={event => setNeighborhood(event.target.value)} leftIcon={<MapPin className="h-4 w-4" />} />
          <Input label="Cidade / UF" placeholder="Ex: Palmas, TO" value={location} onChange={event => setLocation(event.target.value)} />
        </section>

        <section className="space-y-4 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-[0_3px_14px_rgba(15,35,66,0.05)]">
          <div className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4 text-[#00A651]" />
            <h2 className="text-sm font-bold text-gray-900">Sobre o animal</h2>
          </div>
          <Textarea label="Características observadas" placeholder="Descreva comportamento, condições de saúde, coleira e outros sinais que ajudem na identificação." value={description} onChange={event => setDescription(event.target.value)} rows={4} />
          <Input label="Telefone para contato" placeholder="(63) 9 0000-0000" value={contact} onChange={event => setContact(event.target.value)} leftIcon={<Phone className="h-4 w-4" />} />
          <div className="flex items-start gap-2 rounded-xl bg-[#F0FDF4] p-3">
            <Shield className="mt-0.5 h-4 w-4 shrink-0 text-[#00A651]" />
            <p className="text-xs leading-relaxed text-[#57906A]">O contato será exibido de forma protegida apenas quando alguém solicitar a identificação do animal.</p>
          </div>
        </section>

        <Button variant="secondary" className="w-full" size="lg" loading={loading} onClick={handleSubmit}>
          <CheckCircle className="h-5 w-5" />
          {editingAnimal ? "Salvar alterações" : "Registrar Animal Encontrado"}
        </Button>
      </div>
    </div>
  );
}

// ─── ANIMAL DETAILS ───────────────────────────────────────────────────────────

export function AnimalDetailsScreen({ navigate, goBack, params }: NavProps) {
  const [animal, setAnimal] = useState<AnimalRecord>(params?.animal ?? MOCK_LOST[0]);
  const [draft, setDraft] = useState<AnimalRecord>(params?.animal ?? MOCK_LOST[0]);
  const [isEditing, setIsEditing] = useState(false);
  const isLost = animal.type === "lost";
  const canEdit = params?.fromRegistry === true;
  const accentColor = isLost ? "#F97316" : "#00A651";
  const accentDark = isLost ? "#9A3412" : "#006431";
  const accentBg = isLost ? "#FFF7ED" : "#F0FDF4";
  const accentBorder = isLost ? "#FED7AA" : "#BBF7D0";
  const [profilePinned, setProfilePinned] = useState(() => readPinnedAnimalIds().has(animal.id));
  const [showProtectedContact, setShowProtectedContact] = useState(false);
  const [showLocationHistory, setShowLocationHistory] = useState(false);
  const updateDraft = (key: keyof AnimalRecord, value: string | boolean) => {
    setDraft(current => ({ ...current, [key]: value }));
  };
  const startEditing = () => {
    setDraft({ ...animal });
    setIsEditing(true);
  };
  const cancelEditing = () => {
    setDraft({ ...animal });
    setIsEditing(false);
  };
  const saveEditing = () => {
    setAnimal({ ...draft });
    setIsEditing(false);
  };
  const removeRecord = () => {
    if (window.confirm("Deseja remover este registro? Esta ação não poderá ser desfeita.")) {
      navigate("requests");
    }
  };
  const toggleProfilePinned = () => {
    setProfilePinned(current => {
      const nextValue = !current;
      const pinnedIds = readPinnedAnimalIds();
      nextValue ? pinnedIds.add(animal.id) : pinnedIds.delete(animal.id);
      savePinnedAnimalIds(pinnedIds);
      return nextValue;
    });
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${animal.name ?? "Animal"} — Pet Seguro`,
        text: isLost ? "Ajude a encontrar este animal." : "Ajude a localizar o tutor deste animal.",
      }).catch(() => undefined);
    }
  };

  const details = [
    { label: "Espécie", value: animal.species, icon: <PawPrint className="h-4 w-4" /> },
    { label: "Raça", value: animal.breed, icon: <Star className="h-4 w-4" /> },
    { label: "Sexo", value: animal.sex, icon: <User className="h-4 w-4" /> },
    { label: "Porte", value: animal.size, icon: <Shield className="h-4 w-4" /> },
    { label: "Cor", value: animal.color, icon: <Sparkles className="h-4 w-4" /> },
    { label: animal.age ? "Idade" : "Registrado em", value: animal.age ?? animal.date, icon: <Calendar className="h-4 w-4" /> },
  ];

  return (
    <div className="flex flex-col min-h-screen" style={{ background: "#F4F7FB" }}>
      {/* Cabeçalho contextual */}
      <header
        className="relative z-10 px-4 pt-12 pb-4 overflow-hidden"
        style={{
          background: isLost
            ? "linear-gradient(145deg, #9A3412 0%, #C2410C 48%, #F97316 100%)"
            : "linear-gradient(145deg, #004D27 0%, #007A3D 48%, #00A651 100%)",
        }}
      >
        <div className="absolute -top-16 -right-12 w-40 h-40 rounded-full" style={{ border: "1px solid rgba(255,255,255,0.10)" }} />
        <div className="absolute -bottom-20 right-16 w-32 h-32 rounded-full" style={{ background: "rgba(255,255,255,0.05)" }} />
        <div className="relative flex items-center gap-3">
          <button
            onClick={goBack}
            aria-label="Voltar"
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white transition-all active:scale-90 shrink-0"
            style={{ background: "rgba(255,255,255,0.14)", border: "1px solid rgba(255,255,255,0.12)" }}
          >
            <ArrowLeft className="h-5 w-5" />
          </button>

          <div className="flex-1 min-w-0">
            <p className="text-[9px] font-extrabold uppercase tracking-[0.14em]" style={{ color: "rgba(255,255,255,0.66)" }}>
              Pet Seguro · SSP/TO
            </p>
            <h1 className="text-[18px] font-extrabold text-white leading-tight truncate" style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
              {isLost ? "Animal desaparecido" : "Animal encontrado"}
            </h1>
          </div>

          <button
            onClick={handleShare}
            aria-label="Compartilhar perfil"
            className="w-10 h-10 rounded-xl flex items-center justify-center text-white transition-all active:scale-90 shrink-0"
            style={{ background: "rgba(255,255,255,0.14)", border: "1px solid rgba(255,255,255,0.12)" }}
          >
            <Share2 className="h-[17px] w-[17px]" />
          </button>
          {canEdit && (
            <button
              onClick={isEditing ? cancelEditing : startEditing}
              aria-label={isEditing ? "Cancelar edição" : "Editar dados do animal"}
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white transition-all active:scale-90 shrink-0"
              style={{ background: "rgba(255,255,255,0.14)", border: "1px solid rgba(255,255,255,0.12)" }}
            >
              {isEditing ? <X className="h-[17px] w-[17px]" /> : <Edit2 className="h-[17px] w-[17px]" />}
            </button>
          )}
          <button
            onClick={toggleProfilePinned}
            aria-label={profilePinned ? "Desafixar animal" : "Fixar animal"}
            aria-pressed={profilePinned}
            className="w-10 h-10 rounded-xl flex items-center justify-center transition-all active:scale-90 shrink-0"
            style={{ background: profilePinned ? "#FFFFFF" : "rgba(255,255,255,0.14)", border: "1px solid rgba(255,255,255,0.12)" }}
          >
            <Pin className="h-[17px] w-[17px]" style={{ color: profilePinned ? "#DC2626" : "#FFFFFF", fill: profilePinned ? "#FEE2E2" : "none" }} />
          </button>
        </div>
      </header>

      {/* Retrato principal */}
      <section className="relative h-[292px] shrink-0 overflow-hidden" style={{ background: animal.bg }}>
        {animal.photo ? (
          <ImageWithFallback
            src={animal.photo}
            alt={`${animal.name ?? animal.species}, animal ${isLost ? "desaparecido" : "encontrado"}`}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-8xl">{animal.emoji}</div>
        )}
        <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, transparent 34%, rgba(7,18,38,0.80) 100%)" }} />
        {isEditing && (
          <button className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5 rounded-2xl border border-white/25 bg-black/35 px-5 py-3 text-white backdrop-blur-md">
            <Camera className="h-5 w-5" />
            <span className="text-[10px] font-extrabold">Alterar foto</span>
          </button>
        )}

        <div className="absolute bottom-7 left-4 right-4 flex items-end justify-between gap-3">
          <div className="min-w-0">
            <h1 className="text-[28px] font-extrabold text-white leading-none truncate" style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", letterSpacing: "-0.03em" }}>
              {animal.name ?? "Sem identificação"}
            </h1>
          </div>
          <div
            className="shrink-0 rounded-xl px-3 py-2 text-white"
            style={{ background: accentColor, boxShadow: `0 5px 16px ${accentColor}55` }}
          >
            <p className="text-[10px] font-extrabold whitespace-nowrap">
              {isLost ? "Desaparecido" : "Encontrado"} {animal.timeAgo}
            </p>
          </div>
        </div>
      </section>

      <main className="relative z-[2] pt-4 pb-28" style={{ background: "#F4F7FB" }}>
        {/* Resumo de localização */}
        <section
          className={`mx-4 p-3.5 bg-white rounded-xl flex items-center gap-3 text-left ${isLost ? "mb-2" : "mb-5"}`}
          style={{ width: "calc(100% - 2rem)", border: "1px solid #DDE5EF", boxShadow: "0 8px 24px rgba(15,35,66,0.10)" }}
        >
          <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: accentBg, color: accentColor }}>
            <MapPin className="h-5 w-5" />
          </div>
          {isEditing ? (
            <div className="grid min-w-0 flex-1 grid-cols-2 gap-2">
              <Input label="Bairro" value={draft.neighborhood} onChange={event => updateDraft("neighborhood", event.target.value)} />
              <Input label="Cidade / UF" value={draft.location} onChange={event => updateDraft("location", event.target.value)} />
            </div>
          ) : (
            <>
              <div className="flex-1 min-w-0">
                <p className="text-[10px] font-extrabold uppercase tracking-[0.1em]" style={{ color: accentDark }}>{isLost ? "Último local visto" : "Local do encontro"}</p>
                <p className="text-[13px] font-bold truncate mt-0.5" style={{ color: "#172033" }}>{animal.neighborhood}, {animal.location}</p>
              </div>
              <button onClick={() => navigate("map", { animalId: animal.id, neighborhood: animal.neighborhood })} className="text-right shrink-0 transition-all active:scale-95">
                <p className="text-[13px] font-extrabold" style={{ color: accentColor }}>{animal.distance}</p>
                <span className="flex items-center justify-end gap-0.5 text-[9px] font-bold mt-0.5" style={{ color: "#64748B" }}>
                  Ver no mapa <ChevronRight className="h-3 w-3" />
                </span>
              </button>
            </>
          )}
        </section>
        {isLost && !isEditing && (
          <button onClick={() => setShowLocationHistory(true)} className="mx-auto mb-5 flex items-center justify-center gap-1 text-[11px] font-extrabold" style={{ color: accentColor }}>
            Ver mais <ChevronRight className="h-3.5 w-3.5" />
          </button>
        )}

        {/* Ficha */}
        <section className="px-4 mb-5">
          <div className="flex items-end justify-between mb-3">
            <h2 className="text-[17px] font-extrabold" style={{ color: "#172033", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>Ficha do animal</h2>
            <span className="text-[10px] font-bold px-2 py-1 rounded-full" style={{ color: "#64748B", background: "#E9EEF5" }}>Atualizada</span>
          </div>
          {isEditing ? (
            <div className="space-y-3 rounded-xl border border-[#E2E8F0] bg-white p-4">
              <Input label="Nome ou identificação" value={draft.name ?? ""} onChange={event => updateDraft("name", event.target.value)} />
              <div className="grid grid-cols-2 gap-3">
                <Input label="Espécie" value={draft.species} onChange={event => updateDraft("species", event.target.value)} />
                <Input label="Raça" value={draft.breed} onChange={event => updateDraft("breed", event.target.value)} />
                <Input label="Sexo" value={draft.sex} onChange={event => updateDraft("sex", event.target.value)} />
                <Input label="Porte" value={draft.size} onChange={event => updateDraft("size", event.target.value)} />
                <Input label="Cor" value={draft.color} onChange={event => updateDraft("color", event.target.value)} />
                <Input label={isLost ? "Idade" : "Data do encontro"} value={isLost ? draft.age ?? "" : draft.date} onChange={event => updateDraft(isLost ? "age" : "date", event.target.value)} />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2.5">
              {details.map(info => (
                <div key={info.label} className="bg-white rounded-xl p-3 flex items-center gap-2.5" style={{ border: "1px solid #E2E8F0" }}>
                  <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0" style={{ background: accentBg, color: accentColor }}>{info.icon}</div>
                  <div className="min-w-0">
                    <p className="text-[9px] font-bold uppercase tracking-wide" style={{ color: "#94A3B8" }}>{info.label}</p>
                    <p className="text-[12px] font-extrabold truncate mt-0.5" style={{ color: "#26354A" }}>{info.value}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {isLost && isEditing && (
          <section className="px-4 mb-5">
            <h2 className="text-[13px] font-extrabold mb-2.5" style={{ color: "#26354A" }}>Sinais de identificação</h2>
            <div className="space-y-3 rounded-xl border border-[#E2E8F0] bg-white p-4">
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-semibold text-[#536174]">Possui microchip</span>
                <Switch checked={Boolean(draft.microchip)} onCheckedChange={value => updateDraft("microchip", value)} />
              </div>
              <div className="h-px bg-[#EDF1F5]" />
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-semibold text-[#536174]">Usa coleira</span>
                <Switch checked={Boolean(draft.collar)} onCheckedChange={value => updateDraft("collar", value)} />
              </div>
              {draft.collar && <Input label="Descrição da coleira" value={draft.collarDescription ?? ""} onChange={event => updateDraft("collarDescription", event.target.value)} />}
            </div>
          </section>
        )}

        {isLost && !isEditing && (animal.microchip || animal.collar) && (
          <section className="px-4 mb-5">
            <h2 className="text-[13px] font-extrabold mb-2.5" style={{ color: "#26354A" }}>Sinais de identificação</h2>
            <div className="flex flex-wrap gap-2">
              {animal.microchip && <span className="px-3 py-2 rounded-xl text-[10px] font-extrabold" style={{ background: accentBg, color: accentDark, border: `1px solid ${accentBorder}` }}>✓ Possui microchip</span>}
              {animal.collar && <span className="px-3 py-2 rounded-xl text-[10px] font-extrabold" style={{ background: "#EFF6FF", color: "#1D4ED8", border: "1px solid #BFDBFE" }}>{animal.collarDescription ?? "Usa coleira"}</span>}
            </div>
          </section>
        )}

        {/* História */}
        <section className="mx-4 mb-5 bg-white rounded-xl overflow-hidden" style={{ border: "1px solid #E1E7EF", boxShadow: "0 3px 14px rgba(15,35,66,0.05)" }}>
          <div className="px-4 py-3 flex items-center gap-2" style={{ borderBottom: "1px solid #EDF1F5" }}>
            <MessageSquare className="h-4 w-4" style={{ color: accentColor }} />
            <h2 className="text-[13px] font-extrabold" style={{ color: "#26354A" }}>Sobre {animal.name ?? "o animal"}</h2>
          </div>
          {isEditing ? (
            <div className="p-4">
              <Textarea label="Descrição" value={draft.description} onChange={event => updateDraft("description", event.target.value)} rows={4} />
              <div className="mt-3">
                <Input label="Telefone para contato" value={draft.contact ?? ""} onChange={event => updateDraft("contact", event.target.value)} leftIcon={<Phone className="h-4 w-4" />} />
              </div>
            </div>
          ) : (
            <p className="px-4 py-3.5 text-[12px] leading-relaxed" style={{ color: "#59697E" }}>{animal.description}</p>
          )}
        </section>

        {/* Correspondência sugerida */}
        {!isEditing && <div className="px-4 mb-5">
          <button
            onClick={() => navigate("animal-match")}
            className="w-full rounded-xl p-3.5 flex items-center gap-3 text-left transition-all active:scale-[0.98]"
            style={{ background: "linear-gradient(135deg, #5130A9, #7C3AED)", boxShadow: "0 7px 20px rgba(91,33,182,0.22)" }}
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-white/15">
              <Sparkles className="h-[18px] w-[18px] text-white" />
            </div>
            <div className="flex-1">
              <p className="text-white text-[12px] font-extrabold">Possível correspondência</p>
              <p className="text-purple-200 text-[10px] mt-0.5">
                {isLost ? "87% de compatibilidade com um animal encontrado" : "87% de compatibilidade com um animal desaparecido"}
              </p>
            </div>
            <ChevronRight className="h-4 w-4 text-white/70" />
          </button>
        </div>}

      </main>

      {/* Ação persistente */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 z-30 w-full max-w-[390px] px-4 pt-3 pb-7" style={{ background: "linear-gradient(to top, #FFFFFF 78%, rgba(255,255,255,0.92))", borderTop: "1px solid #E3E9F0", boxShadow: "0 -8px 24px rgba(15,35,66,0.08)" }}>
        {isEditing ? (
          <div className="flex gap-2.5">
            <button onClick={removeRecord} className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#FECACA] bg-[#FEF2F2] text-[#DC2626] transition-all active:scale-[0.97]" aria-label="Remover registro">
              <Trash2 className="h-4 w-4" />
            </button>
            <button onClick={cancelEditing} className="h-12 px-4 rounded-xl border border-[#D8E0E8] bg-white text-[11px] font-extrabold text-[#64748B] transition-all active:scale-[0.97]">
              Cancelar
            </button>
            <button onClick={saveEditing} className="flex-1 h-12 rounded-xl flex items-center justify-center gap-2 text-[12px] font-extrabold text-white transition-all active:scale-[0.97]" style={{ background: accentColor, boxShadow: `0 6px 18px ${accentColor}55` }}>
              <Check className="h-4 w-4" /> Salvar alterações
            </button>
          </div>
        ) : (
          <div className="flex gap-2.5">
            {isLost && (
              <button onClick={() => navigate("report-sighting")} className="h-12 px-3 rounded-xl flex items-center justify-center gap-2 text-[11px] font-extrabold transition-all active:scale-[0.97]" style={{ color: accentDark, background: accentBg, border: `1px solid ${accentBorder}` }}>
                <Eye className="h-4 w-4" /> Avistei
              </button>
            )}
            <button onClick={() => setShowProtectedContact(true)} className="flex-1 h-12 rounded-xl flex items-center justify-center gap-2 text-[12px] font-extrabold text-white transition-all active:scale-[0.97]" style={{ background: accentColor, boxShadow: `0 6px 18px ${accentColor}55` }}>
              {isLost ? <><PawPrint className="h-4 w-4" /> Encontrei este pet</> : <><Search className="h-4 w-4" /> Este pet é meu</>}
            </button>
          </div>
        )}
      </div>

      {showProtectedContact && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#071426]/65 px-4 backdrop-blur-[3px]"
          onClick={() => setShowProtectedContact(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="protected-contact-title"
            onClick={event => event.stopPropagation()}
            className="w-full max-w-[358px] overflow-hidden rounded-[24px] bg-white shadow-[0_24px_70px_rgba(0,0,0,0.32)]"
          >
            <div className="relative px-5 pb-5 pt-6 text-center" style={{ background: "linear-gradient(145deg, #004D27, #00A651)" }}>
              <button onClick={() => setShowProtectedContact(false)} aria-label="Fechar contato" className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-xl bg-white/12 text-white active:scale-90">
                <X className="h-4 w-4" />
              </button>
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 text-white">
                <Shield className="h-7 w-7" />
              </div>
              <h2 id="protected-contact-title" className="mt-3 text-[18px] font-extrabold text-white">Contato protegido</h2>
              <p className="mt-1 text-[10px] leading-relaxed text-green-100">
                {isLost ? "Fale com o tutor responsável para informar onde o animal foi encontrado." : "Fale com a pessoa que encontrou o animal para confirmar a identificação."}
              </p>
            </div>

            <div className="p-5">
              <div className="flex items-start gap-3 rounded-xl border border-[#D9E9DF] bg-[#F0FDF4] p-3.5">
                <CheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#00A651]" />
                <div>
                  <p className="text-[11px] font-extrabold text-[#245238]">Contato verificado pelo Pet Seguro</p>
                  <p className="mt-1 text-[10px] leading-relaxed text-[#5D7567]">
                    {isLost ? "Compartilhe a localização e as condições atuais do animal diretamente com o tutor." : "Por segurança, confirme características que somente o verdadeiro tutor saberia."}
                  </p>
                </div>
              </div>

              {animal.contact ? (
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  <a href={`tel:${animal.contact}`} className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#00A651] text-[11px] font-extrabold text-white shadow-[0_5px_14px_rgba(0,166,81,0.2)]">
                    <PhoneCall className="h-4 w-4" /> Ligar
                  </a>
                  <a href={`sms:${animal.contact}`} className="flex h-12 items-center justify-center gap-2 rounded-xl border border-[#CFE0D5] bg-white text-[11px] font-extrabold text-[#007A3D]">
                    <MessageSquare className="h-4 w-4" /> Mensagem
                  </a>
                </div>
              ) : (
                <p className="mt-4 rounded-xl bg-[#F4F7FB] p-3 text-center text-[10px] text-[#64748B]">O contato será intermediado pela equipe Pet Seguro.</p>
              )}

            </div>
          </div>
        </div>
      )}

      {isLost && showLocationHistory && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center bg-[#071426]/65 px-4 backdrop-blur-[3px]"
          onClick={() => setShowLocationHistory(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="location-history-title"
            onClick={event => event.stopPropagation()}
            className="w-full max-w-[358px] overflow-hidden rounded-[24px] bg-[#FFFCFA] shadow-[0_24px_70px_rgba(64,31,15,0.28)]"
          >
            <div className="relative overflow-hidden border-b border-[#FED7AA] px-5 pb-5 pt-5" style={{ background: "linear-gradient(145deg, #FFF7ED 0%, #FFEDD5 100%)" }}>
              <div className="absolute -right-10 -top-12 h-36 w-36 rounded-full border border-[#F97316]/10" />
              <div className="relative flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#C2410C] shadow-sm">
                  <Navigation className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[9px] font-extrabold uppercase tracking-[0.12em] text-[#C2410C]">Acompanhamento</p>
                  <h2 id="location-history-title" className="mt-0.5 text-[17px] font-extrabold text-[#7C2D12]">Histórico de localidades</h2>
                </div>
                <button onClick={() => setShowLocationHistory(false)} aria-label="Fechar histórico" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#9A3412] shadow-sm active:scale-90">
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="p-4">
              <div className="mb-3 flex items-center justify-between px-1">
                <div>
                  <h3 className="text-[12px] font-extrabold text-[#304054]">Linha do tempo</h3>
                  <p className="mt-0.5 text-[9px] text-[#8A97A9]">Do registro mais recente ao inicial</p>
                </div>
                <span className="rounded-full bg-[#FFF7ED] px-2.5 py-1 text-[8px] font-extrabold text-[#C2410C]">3 locais</span>
              </div>

              <div className="overflow-hidden rounded-2xl border border-[#DFE6EF] bg-white shadow-[0_4px_14px_rgba(15,35,66,0.04)]">
                {[
                  { place: `${animal.neighborhood}, ${animal.location}`, date: "Hoje, 08:45", note: "Último local confirmado", current: true },
                  { place: "Quadra 306 Sul, Palmas", date: "Ontem, 17:40", note: "Avistamento informado", current: false },
                  { place: "Próximo ao Parque Cesamar", date: `${animal.date}, 10:15`, note: "Local do desaparecimento", current: false },
                ].map((location, index) => (
                  <div key={`${location.place}-${location.date}`} className={`flex items-start gap-3 p-3.5 ${index < 2 ? "border-b border-[#EDF1F5]" : ""}`} style={{ background: location.current ? "#FFFAF7" : "#FFFFFF" }}>
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl" style={{ background: location.current ? accentBg : "#F1F5F9", color: location.current ? accentColor : "#94A3B8" }}>
                      <MapPin className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <p className="truncate text-[11px] font-extrabold leading-snug text-[#304054]">{location.place}</p>
                        {location.current && <span className="shrink-0 rounded-full px-2 py-1 text-[7px] font-extrabold text-white" style={{ background: accentColor }}>RECENTE</span>}
                      </div>
                      <p className="mt-1 text-[9px] font-semibold text-[#64748B]">{location.note}</p>
                      <p className="mt-1.5 flex items-center gap-1 text-[8px] text-[#A0AAB6]"><Clock className="h-2.5 w-2.5" />{location.date}</p>
                    </div>
                  </div>
                ))}
              </div>

              <button onClick={() => navigate("map", { animalId: animal.id, neighborhood: animal.neighborhood })} className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-[#F97316] text-[11px] font-extrabold text-white shadow-[0_6px_16px_rgba(249,115,22,0.22)] active:scale-[0.98]">
                <MapPin className="h-4 w-4" />
                Ver localidades no mapa
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── REDE DE APOIO — SUPPORT MODULE ─────────────────────────────────────────

interface Estab {
  id: string; name: string;
  catId: string; catLabel: string; catColor: string; catBg: string; catEmoji: string;
  rating: number; reviews: number; distance: string; distN: number;
  address: string; hood: string;
  phone: string; whatsapp: string; email: string; website: string;
  hours: string; hoursTable: { d: string; h: string }[];
  isOpen: boolean; is24h: boolean; isFree: boolean; isGov: boolean;
  wildlife: boolean; homeVisit: boolean;
  desc: string; services: string[]; tags: string[];
  emoji: string; bgColor: string; mx: string; my: string; fav: boolean;
}

const SUPPORT_CATS = [
  { id: "all",         label: "Todos",        emoji: "🔍", color: "#0066CC", bg: "#E8F0FB" },
  { id: "clinic",      label: "Clínicas",     emoji: "🏥", color: "#0066CC", bg: "#EFF6FF" },
  { id: "hospital",    label: "Hospitais",    emoji: "🚑", color: "#DC2626", bg: "#FEF2F2" },
  { id: "shelter",     label: "Abrigos",      emoji: "🏠", color: "#00A651", bg: "#F0FDF4" },
  { id: "ngo",         label: "ONGs",         emoji: "❤️", color: "#7C3AED", bg: "#F5F3FF" },
  { id: "food",        label: "Alimentação",  emoji: "🥣", color: "#F97316", bg: "#FFF7ED" },
  { id: "castration",  label: "Castração",    emoji: "✂️", color: "#0891B2", bg: "#F0F9FF" },
  { id: "vaccination", label: "Vacinação",    emoji: "💉", color: "#059669", bg: "#ECFDF5" },
  { id: "adoption",    label: "Adoção",       emoji: "🐶", color: "#EC4899", bg: "#FDF2F8" },
  { id: "emergency",   label: "Emergência",   emoji: "🚨", color: "#EF4444", bg: "#FEF2F2" },
  { id: "government",  label: "Órgãos Púb.",  emoji: "🏛", color: "#6B7280", bg: "#F9FAFB" },
];

const SUPPORT_FILTER_OPTS = [
  { id: "h24",        label: "Atendimento 24 horas",  icon: "🕐" },
  { id: "free",       label: "Gratuito",              icon: "🆓" },
  { id: "emergency",  label: "Atend. Emergencial",    icon: "🚨" },
  { id: "wildlife",   label: "Fauna Silvestre",        icon: "🦎" },
  { id: "home",       label: "Atend. Domiciliar",     icon: "🏠" },
  { id: "gov",        label: "Serviços Públicos",     icon: "🏛" },
  { id: "private",    label: "Serviços Privados",     icon: "🏢" },
  { id: "castration", label: "Castração Gratuita",    icon: "✂️" },
  { id: "adoption",   label: "Adoção disponível",     icon: "🐾" },
  { id: "shelter",    label: "Com Abrigo",            icon: "🛖" },
];

const ESTABS: Estab[] = [
  {
    id: "1", name: "Clínica VetAmigos",
    catId: "clinic", catLabel: "Clínica Veterinária", catColor: "#0066CC", catBg: "#EFF6FF", catEmoji: "🏥",
    rating: 4.8, reviews: 312, distance: "0,8 km", distN: 0.8,
    address: "Qd. 210 Sul, Al. 5, Lote 3", hood: "210 Sul",
    phone: "(63) 3213-0000", whatsapp: "(63) 9 8213-0000", email: "contato@vetamigos.com.br", website: "vetamigos.com.br",
    hours: "Seg–Sex 8h–20h · Sáb 8h–14h",
    hoursTable: [{ d: "Seg–Sex", h: "08:00–20:00" }, { d: "Sábado", h: "08:00–14:00" }, { d: "Domingo", h: "Fechado" }],
    isOpen: true, is24h: false, isFree: false, isGov: false, wildlife: false, homeVisit: false,
    desc: "Clínica veterinária especializada no atendimento de cães e gatos. Equipe experiente, equipamentos modernos de diagnóstico por imagem e ambiente acolhedor para seu pet.",
    services: ["Consultas clínicas", "Cirurgias", "Vacinação", "Exames laboratoriais", "Ultrassonografia", "Internação", "Odontologia veterinária"],
    tags: ["Particular", "Cães e Gatos", "Exames"],
    emoji: "🏥", bgColor: "#EFF6FF", mx: "22%", my: "35%", fav: true,
  },
  {
    id: "2", name: "Hospital Vet. UNITINS",
    catId: "hospital", catLabel: "Hospital Veterinário", catColor: "#DC2626", catBg: "#FEF2F2", catEmoji: "🚑",
    rating: 4.7, reviews: 528, distance: "2,1 km", distN: 2.1,
    address: "Av. NS-15, s/n, Câmpus Universitário", hood: "Câmpus",
    phone: "(63) 3219-8800", whatsapp: "(63) 9 9219-8800", email: "hospital.vet@unitins.br", website: "unitins.br",
    hours: "24 horas todos os dias",
    hoursTable: [{ d: "Todos os dias", h: "24 horas" }],
    isOpen: true, is24h: true, isFree: true, isGov: true, wildlife: true, homeVisit: false,
    desc: "Hospital Veterinário Universitário com atendimento clínico, cirúrgico e emergencial 24h. Referência no Tocantins com residência médica veterinária e tecnologia avançada.",
    services: ["Emergência 24h", "UTI Veterinária", "Cirurgias complexas", "Oncologia", "Neurologia", "Oftalmologia", "Fauna silvestre"],
    tags: ["24 horas", "Gratuito", "Emergência", "Fauna Silvestre", "Universitário"],
    emoji: "🚑", bgColor: "#FEF2F2", mx: "62%", my: "42%", fav: false,
  },
  {
    id: "3", name: "ONG Patinhas Unidas",
    catId: "ngo", catLabel: "ONG", catColor: "#7C3AED", catBg: "#F5F3FF", catEmoji: "❤️",
    rating: 4.9, reviews: 187, distance: "1,5 km", distN: 1.5,
    address: "Qd. 502 Norte, Conj. 5, Lote 12", hood: "502 Norte",
    phone: "(63) 9 8000-0000", whatsapp: "(63) 9 8000-0000", email: "patinhasunidas@gmail.com", website: "",
    hours: "Ter–Dom 9h–17h",
    hoursTable: [{ d: "Terça–Domingo", h: "09:00–17:00" }, { d: "Segunda-feira", h: "Fechado" }],
    isOpen: true, is24h: false, isFree: true, isGov: false, wildlife: false, homeVisit: false,
    desc: "ONG dedicada ao resgate, reabilitação e adoção responsável de animais em Palmas. Mais de 10 anos de atuação e centenas de animais adotados em lares responsáveis.",
    services: ["Resgate de animais", "Reabilitação", "Adoção responsável", "Castração parceira", "Apoio a protetores"],
    tags: ["Gratuito", "Adoção", "Resgate", "Voluntários"],
    emoji: "❤️", bgColor: "#F5F3FF", mx: "40%", my: "60%", fav: true,
  },
  {
    id: "4", name: "Abrigo Municipal — Palmas",
    catId: "shelter", catLabel: "Abrigo", catColor: "#00A651", catBg: "#F0FDF4", catEmoji: "🏠",
    rating: 4.5, reviews: 93, distance: "3,2 km", distN: 3.2,
    address: "Av. LO-27, s/n, Zona Rural Norte", hood: "Zona Rural",
    phone: "(63) 3218-0580", whatsapp: "", email: "abrigo@palmas.to.gov.br", website: "palmas.to.gov.br",
    hours: "Seg–Sex 8h–17h",
    hoursTable: [{ d: "Seg–Sex", h: "08:00–17:00" }, { d: "Sáb–Dom", h: "Fechado" }],
    isOpen: true, is24h: false, isFree: true, isGov: true, wildlife: false, homeVisit: false,
    desc: "Abrigo municipal mantido pela Prefeitura de Palmas com capacidade para 40 animais. Realiza adoções e parcerias com ONGs, clínicas e a SSP/TO.",
    services: ["Abrigamento temporário", "Adoção", "Castração", "Alimentação", "Cuidados básicos de saúde"],
    tags: ["Público", "Gratuito", "Adoção", "32/40 animais"],
    emoji: "🏠", bgColor: "#F0FDF4", mx: "75%", my: "28%", fav: false,
  },
  {
    id: "5", name: "Centro de Castração Municipal",
    catId: "castration", catLabel: "Castração", catColor: "#0891B2", catBg: "#F0F9FF", catEmoji: "✂️",
    rating: 4.6, reviews: 201, distance: "1,2 km", distN: 1.2,
    address: "Qd. 304 Sul, Av. Teotônio Segurado", hood: "304 Sul",
    phone: "(63) 3218-0600", whatsapp: "(63) 9 9218-0600", email: "castracao@palmas.to.gov.br", website: "",
    hours: "Seg–Sex 7h30–17h",
    hoursTable: [{ d: "Seg–Sex", h: "07:30–17:00" }, { d: "Sáb–Dom", h: "Fechado" }],
    isOpen: true, is24h: false, isFree: true, isGov: true, wildlife: false, homeVisit: false,
    desc: "Centro público de castração gratuita para cães e gatos de tutores residentes em Palmas. Agendamento obrigatório — vagas limitadas semanalmente.",
    services: ["Castração gratuita (cães e gatos)", "Avaliação pré-operatória", "Recuperação pós-cirúrgica", "Orientações"],
    tags: ["Gratuito", "Público", "Agendamento necessário"],
    emoji: "✂️", bgColor: "#F0F9FF", mx: "35%", my: "50%", fav: false,
  },
  {
    id: "6", name: "Ponto Solidário — Qd. 403 Norte",
    catId: "food", catLabel: "Ponto Solidário", catColor: "#F97316", catBg: "#FFF7ED", catEmoji: "🥣",
    rating: 5.0, reviews: 58, distance: "0,4 km", distN: 0.4,
    address: "Qd. 403 Norte, Praça Central", hood: "403 Norte",
    phone: "(63) 9 7123-4567", whatsapp: "(63) 9 7123-4567", email: "", website: "",
    hours: "Todos os dias 7h–19h",
    hoursTable: [{ d: "Todos os dias", h: "07:00–19:00" }],
    isOpen: true, is24h: false, isFree: true, isGov: false, wildlife: false, homeVisit: false,
    desc: "Ponto de alimentação solidária para animais em situação de rua. Voluntários garantem ração de qualidade e água fresca diariamente.",
    services: ["Alimentação diária", "Água fresca", "Monitoramento de saúde", "Cadastro de animais"],
    tags: ["Gratuito", "Voluntários", "Diário"],
    emoji: "🥣", bgColor: "#FFF7ED", mx: "18%", my: "62%", fav: false,
  },
  {
    id: "7", name: "Hospital Vet. São Lucas 24h",
    catId: "hospital", catLabel: "Hospital Veterinário", catColor: "#DC2626", catBg: "#FEF2F2", catEmoji: "🚑",
    rating: 4.8, reviews: 440, distance: "4,5 km", distN: 4.5,
    address: "Av. JK, Qd. 110 Norte, Lote 1", hood: "110 Norte",
    phone: "(63) 3214-9900", whatsapp: "(63) 9 8214-9900", email: "atendimento@saolucasvet.com.br", website: "saolucasvet.com.br",
    hours: "24 horas todos os dias",
    hoursTable: [{ d: "Todos os dias", h: "24 horas" }],
    isOpen: true, is24h: true, isFree: false, isGov: false, wildlife: false, homeVisit: true,
    desc: "Hospital veterinário privado com atendimento emergencial 24h. CTI veterinário, bloco cirúrgico moderno e equipe especializada. Atendimento domiciliar disponível.",
    services: ["Emergência 24h", "CTI Veterinário", "Cirurgias", "Diagnóstico por imagem", "Internação", "Atendimento domiciliar"],
    tags: ["24 horas", "Particular", "Atend. domiciliar", "Emergência"],
    emoji: "🚑", bgColor: "#FEF2F2", mx: "80%", my: "68%", fav: false,
  },
  {
    id: "8", name: "ONG Animal Feliz",
    catId: "ngo", catLabel: "ONG", catColor: "#7C3AED", catBg: "#F5F3FF", catEmoji: "❤️",
    rating: 4.7, reviews: 124, distance: "2,8 km", distN: 2.8,
    address: "Qd. 601 Norte, Conj. 2, Lote 5", hood: "601 Norte",
    phone: "(63) 9 9100-2233", whatsapp: "(63) 9 9100-2233", email: "animalfeliz.to@gmail.com", website: "",
    hours: "Seg–Sáb 9h–17h",
    hoursTable: [{ d: "Seg–Sáb", h: "09:00–17:00" }, { d: "Domingo", h: "Fechado" }],
    isOpen: true, is24h: false, isFree: true, isGov: false, wildlife: false, homeVisit: false,
    desc: "ONG focada em adoção responsável, castração e educação sobre bem-estar animal. Realiza feiras mensais de adoção e parcerias com clínicas.",
    services: ["Adoção responsável", "Castração parceira", "Eventos educativos", "Feiras mensais de adoção"],
    tags: ["Gratuito", "Adoção", "Eventos mensais"],
    emoji: "❤️", bgColor: "#F5F3FF", mx: "50%", my: "72%", fav: true,
  },
  {
    id: "9", name: "ClínicaPet Tocantins",
    catId: "clinic", catLabel: "Clínica Veterinária", catColor: "#0066CC", catBg: "#EFF6FF", catEmoji: "🏥",
    rating: 4.3, reviews: 89, distance: "3,4 km", distN: 3.4,
    address: "Rua 27, Qd. 12, Plano Diretor Norte", hood: "Plano Diretor N.",
    phone: "(63) 3215-1122", whatsapp: "", email: "clinicapet@gmail.com", website: "",
    hours: "Seg–Sex 8h–18h",
    hoursTable: [{ d: "Seg–Sex", h: "08:00–18:00" }, { d: "Sáb–Dom", h: "Fechado" }],
    isOpen: false, is24h: false, isFree: false, isGov: false, wildlife: false, homeVisit: false,
    desc: "Clínica veterinária com atendimento geral para cães e gatos. Oferece consultas clínicas, vacinação e exames básicos com preços acessíveis.",
    services: ["Consultas clínicas", "Vacinação", "Exames básicos", "Internação simples"],
    tags: ["Particular", "Cães e Gatos"],
    emoji: "🏥", bgColor: "#EFF6FF", mx: "88%", my: "45%", fav: false,
  },
  {
    id: "10", name: "Zoonoses Municipal — Palmas",
    catId: "government", catLabel: "Órgão Público", catColor: "#6B7280", catBg: "#F9FAFB", catEmoji: "🏛",
    rating: 4.2, reviews: 65, distance: "1,8 km", distN: 1.8,
    address: "Qd. 107 Norte, Av. LO-5, s/n", hood: "107 Norte",
    phone: "(63) 3218-0580", whatsapp: "", email: "zoonoses@palmas.to.gov.br", website: "palmas.to.gov.br/zoonoses",
    hours: "Seg–Sex 8h–17h",
    hoursTable: [{ d: "Seg–Sex", h: "08:00–17:00" }, { d: "Sáb–Dom", h: "Fechado" }],
    isOpen: true, is24h: false, isFree: true, isGov: true, wildlife: false, homeVisit: false,
    desc: "Órgão municipal responsável pela vigilância e controle de zoonoses. Realiza campanhas de vacinação, controle de vetores e orientação à população.",
    services: ["Vacinação pública", "Controle de vetores", "Recebimento de denúncias", "Orientações ao cidadão"],
    tags: ["Público", "Gratuito", "Vacinação"],
    emoji: "🏛", bgColor: "#F9FAFB", mx: "45%", my: "35%", fav: false,
  },
];

// ── Support helpers ──────────────────────────────────────────────────────────

function StarRating({ value, size = 12 }: { value: number; size?: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map(i => (
        <Star
          key={i}
          stroke="#FBBF24"
          fill={i <= Math.round(value) ? "#FBBF24" : "none"}
          style={{ width: size, height: size }}
        />
      ))}
    </div>
  );
}

function EstabCard({ estab, isFav, onFav, onDetails }: {
  estab: Estab; isFav: boolean; onFav: () => void; onDetails: () => void;
}) {
  return (
    <div
      className="bg-white rounded-xl overflow-hidden"
      style={{ boxShadow: "0 2px 16px rgba(0,0,0,0.08)", border: "1px solid rgba(0,0,0,0.04)" }}
    >
      {/* Photo / hero area */}
      <div className="h-[130px] relative flex items-center justify-center" style={{ background: estab.bgColor }}>
        <span className="text-7xl select-none" role="img">{estab.emoji}</span>

        <div className="absolute top-3 left-3">
          <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold text-white" style={{ background: estab.catColor }}>
            {estab.catEmoji} {estab.catLabel}
          </span>
        </div>

        <div className="absolute top-3 right-11">
          <span
            className="px-2.5 py-1 rounded-full text-[11px] font-bold"
            style={estab.isOpen ? { background: "#DCFCE7", color: "#166534" } : { background: "#FEE2E2", color: "#991B1B" }}
          >
            {estab.isOpen ? (estab.is24h ? "Aberto 24h" : "Aberto") : "Fechado"}
          </span>
        </div>

        <button
          onClick={e => { e.stopPropagation(); onFav(); }}
          className="absolute top-2.5 right-2.5 w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-md transition-all active:scale-90"
        >
          <Heart className="h-4 w-4 transition-colors" fill={isFav ? "#DC2626" : "none"} stroke={isFav ? "#DC2626" : "#9CA3AF"} />
        </button>

        {estab.is24h && (
          <div className="absolute bottom-3 left-3">
            <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-[#DC2626] text-white">24H</span>
          </div>
        )}
      </div>

      {/* Body */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1.5">
          <h3 className="font-bold text-gray-900 text-base leading-tight flex-1">{estab.name}</h3>
          <div className="flex items-center gap-1 shrink-0 mt-0.5">
            <Navigation className="h-3.5 w-3.5 text-gray-400" />
            <span className="text-sm font-semibold" style={{ color: "#0066CC" }}>{estab.distance}</span>
          </div>
        </div>

        <div className="flex items-center gap-1.5 mb-2">
          <StarRating value={estab.rating} size={13} />
          <span className="text-sm font-bold text-amber-500">{estab.rating.toFixed(1)}</span>
          <span className="text-xs text-gray-400">({estab.reviews} avaliações)</span>
        </div>

        <div className="flex items-center gap-2 mb-1.5">
          <div className="w-2 h-2 rounded-full shrink-0" style={{ background: estab.isOpen ? "#22C55E" : "#EF4444" }} />
          <span className="text-xs font-semibold" style={{ color: estab.isOpen ? "#166534" : "#991B1B" }}>
            {estab.isOpen ? "Aberto agora" : "Fechado"}
          </span>
          <span className="text-xs text-gray-400 truncate">· {estab.hours}</span>
        </div>

        <div className="flex items-start gap-1.5 mb-3">
          <MapPin className="h-3.5 w-3.5 text-gray-400 shrink-0 mt-0.5" />
          <span className="text-xs text-gray-500 leading-snug">{estab.address}, {estab.hood}</span>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-3">
          {estab.tags.slice(0, 3).map(t => (
            <span key={t} className="px-2 py-0.5 rounded-full text-[10px] font-medium" style={{ background: "#F0F2F5", color: "#374151" }}>
              {t}
            </span>
          ))}
        </div>

        <div className="h-px mb-3" style={{ background: "#F0F2F5" }} />

        <div className="flex gap-2">
          <button className="flex-1 h-9 rounded-xl flex items-center justify-center gap-1.5 text-[11px] font-semibold transition-all active:scale-95" style={{ background: "#E8F0FB", color: "#0066CC" }}>
            <Phone className="h-3.5 w-3.5" />Ligar
          </button>
          {estab.whatsapp && (
            <button className="flex-1 h-9 rounded-xl flex items-center justify-center gap-1.5 text-[11px] font-semibold transition-all active:scale-95" style={{ background: "#F0FDF4", color: "#166534" }}>
              <MessageSquare className="h-3.5 w-3.5" />WhatsApp
            </button>
          )}
          <button className="flex-1 h-9 rounded-xl flex items-center justify-center gap-1.5 text-[11px] font-semibold transition-all active:scale-95" style={{ background: "#FFF7ED", color: "#C2410C" }}>
            <Navigation className="h-3.5 w-3.5" />Rotas
          </button>
          <button onClick={onDetails} className="h-9 w-9 rounded-xl flex items-center justify-center transition-all active:scale-95" style={{ background: "#F0F2F5" }}>
            <ChevronRight className="h-4 w-4 text-gray-600" />
          </button>
        </div>
      </div>
    </div>
  );
}

// ── SupportPointsScreen — main hub ───────────────────────────────────────────
