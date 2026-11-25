import React, { useState } from "react";
import {
  ArrowLeft, BadgeCheck, Bell, Calendar, Camera, CheckCircle2, Clock,
  ExternalLink, MapPin, Megaphone, Send, Share2, Shield,
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { NavProps } from "../shared";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { LoadingSpinner } from "../components/ui/loading-spinner";
import { LocationMapPicker } from "../components/LocationMapPicker";

type Campaign = {
  id: string;
  category: string;
  title: string;
  description: string;
  date: string;
  day: string;
  month: string;
  location: string;
  color: string;
  softColor: string;
  status: string;
  image: string;
  note: string;
  link?: string;
};

const FALLBACK_CAMPAIGN: Campaign = {
  id: "campanha",
  category: "Saúde",
  title: "Campanha Pet Seguro",
  description: "Uma ação de cuidado, proteção e bem-estar animal.",
  date: "Data a confirmar",
  day: "—",
  month: "—",
  location: "Palmas, TO",
  color: "#2353B3",
  softColor: "#E8EEFB",
  status: "Programada",
  image: "",
  note: "Acompanhe as atualizações desta campanha pelo aplicativo Pet Seguro.",
  link: "https://www.to.gov.br/ssp",
};

export function CampaignDetailsScreen({ goBack, params }: NavProps) {
  const campaign: Campaign = params?.campaign ?? FALLBACK_CAMPAIGN;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: campaign.title,
        text: `${campaign.description} ${campaign.date} — ${campaign.location}`,
      }).catch(() => undefined);
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F7FB]">
      <header className="relative h-[290px] overflow-hidden bg-[#163B82]">
        {campaign.image && (
          <ImageWithFallback src={campaign.image} alt={campaign.title} className="absolute inset-0 h-full w-full object-cover" />
        )}
        <div className="absolute inset-0 bg-gradient-to-b from-[#071836]/55 via-[#071836]/10 to-[#071836]/95" />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 pt-12">
          <button onClick={goBack} aria-label="Voltar" className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#071836]/45 text-white backdrop-blur-md active:scale-90">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <button onClick={handleShare} aria-label="Compartilhar campanha" className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-[#071836]/45 text-white backdrop-blur-md active:scale-90">
            <Share2 className="h-[18px] w-[18px]" />
          </button>
        </div>
        <div className="absolute inset-x-0 bottom-0 p-5">
          <div className="mb-2 flex items-center gap-2">
            <span className="rounded-full bg-white/15 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-[0.12em] text-white backdrop-blur-md">{campaign.category}</span>
            <span className="rounded-full px-2.5 py-1 text-[9px] font-extrabold" style={{ background: campaign.softColor, color: campaign.color }}>{campaign.status}</span>
          </div>
          <h1 className="max-w-[320px] text-[24px] font-extrabold leading-[1.12] tracking-[-0.03em] text-white">{campaign.title}</h1>
        </div>
      </header>

      <main className="flex-1 space-y-4 px-4 py-4 pb-10">
        <section className="grid grid-cols-2 gap-2.5">
          <div className="rounded-2xl border border-[#DFE6EF] bg-white p-3.5">
            <Calendar className="mb-2 h-4 w-4" style={{ color: campaign.color }} />
            <p className="text-[9px] font-bold uppercase tracking-wide text-[#95A2B1]">Data</p>
            <p className="mt-1 text-[12px] font-extrabold text-[#304054]">{campaign.date}</p>
          </div>
          <div className="rounded-2xl border border-[#DFE6EF] bg-white p-3.5">
            <MapPin className="mb-2 h-4 w-4" style={{ color: campaign.color }} />
            <p className="text-[9px] font-bold uppercase tracking-wide text-[#95A2B1]">Local</p>
            <p className="mt-1 line-clamp-2 text-[12px] font-extrabold leading-snug text-[#304054]">{campaign.location}</p>
          </div>
        </section>

        <section className="rounded-2xl border border-[#DFE6EF] bg-white p-4 shadow-[0_5px_16px_rgba(15,35,66,0.04)]">
          <h2 className="text-[14px] font-extrabold text-[#26354A]">Sobre a campanha</h2>
          <p className="mt-2 text-[12px] leading-relaxed text-[#617084]">{campaign.description}</p>
          <div className="mt-4 rounded-xl p-3" style={{ background: campaign.softColor }}>
            <div className="flex items-start gap-2.5">
              <Shield className="mt-0.5 h-4 w-4 shrink-0" style={{ color: campaign.color }} />
              <p className="text-[11px] leading-relaxed text-[#3D4A5D]">{campaign.note}</p>
            </div>
          </div>
        </section>

        {campaign.link && (
          <a
            href={campaign.link}
            target="_blank"
            rel="noreferrer"
            className="flex h-13 w-full items-center justify-center gap-2 rounded-xl text-[13px] font-extrabold text-white shadow-[0_7px_18px_rgba(35,83,179,0.24)] active:scale-[0.98]"
            style={{ background: campaign.color }}
          >
            Saiba mais
            <ExternalLink className="h-4 w-4" />
          </a>
        )}
      </main>
    </div>
  );
}

export function CreateCampaignScreen({ navigate, goBack }: NavProps) {
  const [category, setCategory] = useState("Saúde");
  const [customCategory, setCustomCategory] = useState("");
  const [externalLink, setExternalLink] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showMapPicker, setShowMapPicker] = useState(false);
  const [mapLocation, setMapLocation] = useState("");
  const categories = ["Saúde", "Proteção", "Cidadania", "Educação", "Outro"];

  const handleSubmit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  if (submitted) {
    return (
      <div className="flex min-h-screen flex-col bg-[#F4F7FB] px-6 pb-16 pt-12">
        <button onClick={() => navigate("campaigns")} className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#304054] shadow-sm">
          <ArrowLeft className="h-5 w-5" />
        </button>
        <div className="flex flex-1 flex-col items-center justify-center text-center">
          <div className="flex h-24 w-24 items-center justify-center rounded-[30px] bg-[#E8EEFB]">
            <CheckCircle2 className="h-12 w-12 text-[#2353B3]" strokeWidth={1.8} />
          </div>
          <span className="mt-6 rounded-full bg-[#FFF4D6] px-3 py-1 text-[9px] font-extrabold uppercase tracking-[0.12em] text-[#9A6700]">Em análise</span>
          <h1 className="mt-3 text-[23px] font-extrabold tracking-[-0.03em] text-[#172235]">Campanha enviada</h1>
          <p className="mt-3 max-w-[310px] text-[12px] leading-relaxed text-[#64748B]">
            Um administrador verificará os dados antes que a campanha seja publicada no Pet Seguro.
          </p>
          <div className="mt-7 flex w-full items-start gap-3 rounded-2xl border border-[#DCE6F1] bg-white p-4 text-left">
            <Bell className="mt-0.5 h-4 w-4 shrink-0 text-[#2353B3]" />
            <p className="text-[11px] leading-relaxed text-[#617084]">Você receberá uma notificação quando a campanha for aprovada ou se precisarmos de mais informações.</p>
          </div>
          <button onClick={() => navigate("campaigns")} className="mt-7 h-13 w-full rounded-xl bg-[#2353B3] text-[13px] font-extrabold text-white">
            Voltar para campanhas
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F7FB]">
      <header className="sticky top-0 z-20 bg-[#163B82] px-4 pb-4 pt-11">
        <div className="grid grid-cols-[44px_1fr_44px] items-center">
          <button onClick={goBack} className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white active:scale-90">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="text-center">
            <h1 className="text-[16px] font-extrabold text-white">Criar campanha</h1>
            <p className="text-[10px] text-white/60">Envie sua iniciativa</p>
          </div>
        </div>
      </header>

      <main className="space-y-4 px-4 py-4 pb-10">
        <section className="flex gap-3 rounded-2xl border border-[#CFE0F2] bg-[#EDF6FF] p-4">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#2353B3]">
            <BadgeCheck className="h-4 w-4 text-white" />
          </div>
          <div>
            <h2 className="text-[12px] font-extrabold text-[#173F6B]">Publicação após aprovação</h2>
            <p className="mt-1 text-[10px] leading-relaxed text-[#4770A7]">A equipe administradora validará a iniciativa, as datas e o responsável antes da publicação.</p>
          </div>
        </section>

        <section className="rounded-2xl border border-[#E1E8F0] bg-white p-4">
          <div className="mb-4 flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E8EEFB]"><Megaphone className="h-4 w-4 text-[#2353B3]" /></div>
            <div>
              <h2 className="text-[13px] font-extrabold text-[#304054]">Informações da campanha</h2>
              <p className="text-[10px] text-[#8A97A9]">Conte sobre a iniciativa</p>
            </div>
          </div>
          <p className="mb-2 text-[11px] font-bold text-[#536174]">Categoria</p>
          <div className="grid grid-cols-2 gap-2">
            {categories.map(item => (
              <button key={item} onClick={() => setCategory(item)} className={`h-10 rounded-xl border text-[11px] font-extrabold ${category === item ? "border-[#2353B3] bg-[#EEF3FF] text-[#2353B3]" : "border-[#E1E8F0] bg-[#FAFBFC] text-[#718096]"}`}>
                {item}
              </button>
            ))}
          </div>
          {category === "Outro" && (
            <div className="mt-3">
              <Input
                label="Informe a categoria *"
                placeholder="Ex.: Bem-estar, assistência comunitária..."
                value={customCategory}
                onChange={event => setCustomCategory(event.target.value)}
                leftIcon={<Megaphone className="h-4 w-4" />}
              />
            </div>
          )}
          <div className="mt-4 space-y-4">
            <Input label="Nome da campanha *" placeholder="Ex.: Vacinação Antirrábica Gratuita" leftIcon={<Megaphone className="h-4 w-4" />} />
            <Textarea label="Descrição *" placeholder="Explique o objetivo, público e como participar..." rows={4} />
            <Textarea label="Informações importantes" placeholder="Ex.: documentos necessários, critérios de participação ou orientações." rows={3} />
          </div>
        </section>

        <section className="rounded-2xl border border-[#E1E8F0] bg-white p-4">
          <div className="mb-4 flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E8EEFB]"><Calendar className="h-4 w-4 text-[#2353B3]" /></div>
            <h2 className="text-[13px] font-extrabold text-[#304054]">Data e local</h2>
          </div>
          <div className="space-y-4">
            <Input label="Data *" type="date" leftIcon={<Calendar className="h-4 w-4" />} />
            <Input label="Horário *" placeholder="Ex.: 08h às 17h" leftIcon={<Clock className="h-4 w-4" />} />
            <Input label="Local completo *" placeholder="Nome do local, endereço e cidade" leftIcon={<MapPin className="h-4 w-4" />} />
            <button
              onClick={() => setShowMapPicker(true)}
              className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-all active:scale-[0.99] ${mapLocation ? "border-[#9BC2EA] bg-[#EFF6FF]" : "border-dashed border-[#B9C9DD] bg-[#F8FAFC]"}`}
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#2353B3] shadow-sm">
                <MapPin className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-extrabold text-[#304054]">{mapLocation ? "Localização adicionada" : "Adicionar localização no mapa"}</p>
                <p className="mt-0.5 truncate text-[9px] text-[#7B8BA1]">{mapLocation || "Marque onde a campanha será realizada"}</p>
              </div>
              {mapLocation && <CheckCircle2 className="h-4 w-4 text-[#00A651]" />}
            </button>
          </div>
        </section>

        <section className="rounded-2xl border border-[#E1E8F0] bg-white p-4">
          <div className="mb-4 flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#E8EEFB]"><ExternalLink className="h-4 w-4 text-[#2353B3]" /></div>
            <div>
              <h2 className="text-[13px] font-extrabold text-[#304054]">Conteúdo externo</h2>
              <p className="text-[10px] text-[#8A97A9]">Direcione para um site ou artigo com mais informações</p>
            </div>
          </div>
          <div className="space-y-4">
            <Input
              label="Link externo (opcional)"
              type="url"
              placeholder="https://www.exemplo.com.br/campanha"
              value={externalLink}
              onChange={event => setExternalLink(event.target.value)}
              leftIcon={<ExternalLink className="h-4 w-4" />}
            />
            <p className="text-[10px] leading-relaxed text-[#718096]">O botão “Saiba mais” será exibido no perfil somente quando um link for informado.</p>
            {externalLink.trim() && (
              <div className="rounded-xl border border-[#D7E0F0] bg-[#F7F9FD] p-3">
                <p className="mb-2 text-[9px] font-bold uppercase tracking-wide text-[#95A2B1]">Prévia no perfil</p>
                <div className="flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#2353B3] text-[12px] font-extrabold text-white">
                  Saiba mais <ExternalLink className="h-4 w-4" />
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="rounded-2xl border border-[#E1E8F0] bg-white p-4">
          <h2 className="text-[13px] font-extrabold text-[#304054]">Imagem de divulgação</h2>
          <button className="mt-3 flex h-28 w-full flex-col items-center justify-center rounded-xl border border-dashed border-[#B9C9DD] bg-[#F8FAFC] text-[#718096]">
            <Camera className="h-5 w-5 text-[#2353B3]" />
            <span className="mt-2 text-[11px] font-extrabold">Adicionar imagem</span>
            <span className="mt-0.5 text-[9px]">JPG ou PNG</span>
          </button>
        </section>

        <button onClick={handleSubmit} disabled={loading} className="flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-[#2353B3] text-[13px] font-extrabold text-white shadow-[0_8px_20px_rgba(35,83,179,0.25)] disabled:opacity-60">
          {loading ? <><LoadingSpinner className="text-white/80" /> Enviando...</> : <><Send className="h-4 w-4" /> Enviar para aprovação</>}
        </button>
      </main>
      {showMapPicker && (
        <LocationMapPicker
          onClose={() => setShowMapPicker(false)}
          onConfirm={location => {
            setMapLocation(location);
            setShowMapPicker(false);
          }}
        />
      )}
    </div>
  );
}
