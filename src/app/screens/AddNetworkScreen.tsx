import React, { useState } from "react";
import {
  ArrowLeft, Bell, Building2, CheckCircle2, Clock, HeartHandshake,
  Camera, Globe, Home, Instagram, MapPin, MessageSquare, PawPrint, Phone, Send,
  Plus, Shield, ShoppingBag, Stethoscope, X,
} from "lucide-react";
import { NavProps } from "../shared";
import { Input } from "../components/ui/input";
import { LoadingSpinner } from "../components/ui/loading-spinner";
import { LocationMapPicker } from "../components/LocationMapPicker";

export default function AddNetworkScreen({ navigate, goBack }: NavProps) {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [showMapPicker, setShowMapPicker] = useState(false);
  const [mapLocation, setMapLocation] = useState("");
  const [category, setCategory] = useState("clinic");
  const [customCategory, setCustomCategory] = useState("");
  const [name, setName] = useState("");
  const [serviceInput, setServiceInput] = useState("");
  const [services, setServices] = useState<string[]>([]);
  const [specialtyInput, setSpecialtyInput] = useState("");
  const [specialties, setSpecialties] = useState<string[]>([]);
  const cats = [
    { id: "clinic", label: "Clínica", icon: Stethoscope },
    { id: "hospital", label: "Hospital", icon: Building2 },
    { id: "ngo", label: "ONG", icon: HeartHandshake },
    { id: "shelter", label: "Abrigo", icon: Home },
    { id: "feeding", label: "Alimentação", icon: ShoppingBag },
    { id: "castration", label: "Castração", icon: PawPrint },
    { id: "other", label: "Outro", icon: Building2 },
  ];
  const selectedCategoryLabel = category === "other"
    ? customCategory.trim() || "Outro estabelecimento"
    : cats.find(item => item.id === category)?.label ?? "Ponto de apoio";
  const addService = () => {
    const service = serviceInput.trim();
    if (!service || services.includes(service)) return;
    setServices(current => [...current, service]);
    setServiceInput("");
  };
  const addSpecialty = () => {
    const specialty = specialtyInput.trim();
    if (!specialty || specialties.includes(specialty)) return;
    setSpecialties(current => [...current, specialty]);
    setSpecialtyInput("");
  };
  const handleSave = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1400);
  };

  if (submitted) {
    return (
      <div className="flex min-h-screen flex-col bg-[#F6F8FB]">
        <div className="px-5 pt-12">
          <button onClick={() => navigate("support-points")} className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#304054] shadow-sm active:scale-90">
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="flex flex-1 flex-col items-center justify-center px-7 pb-24 text-center">
          <div className="relative mb-7">
            <div className="absolute inset-0 scale-150 rounded-full bg-[#0066CC]/5" />
            <div className="relative flex h-24 w-24 items-center justify-center rounded-[30px] bg-[#E8F2FC]">
              <CheckCircle2 className="h-12 w-12 text-[#0066CC]" strokeWidth={1.8} />
            </div>
          </div>
          <span className="mb-3 rounded-full bg-[#FFF4D6] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#9A6700]">
            Aguardando análise
          </span>
          <h1 className="text-[24px] font-extrabold tracking-[-0.03em] text-[#172235]">Solicitação enviada</h1>
          <p className="mt-3 max-w-[310px] text-[13px] leading-relaxed text-[#64748B]">
            Seu ponto de apoio será verificado por um administrador antes de aparecer publicamente na rede.
          </p>

          <div className="mt-8 w-full rounded-2xl border border-[#DCE6F1] bg-white p-4 text-left shadow-[0_8px_24px_rgba(30,64,105,0.06)]">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF]">
                <Bell className="h-4 w-4 text-[#0066CC]" />
              </div>
              <div>
                <p className="text-[12px] font-extrabold text-[#304054]">Você receberá uma notificação</p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#738198]">Avisaremos quando o cadastro for aprovado ou se forem necessários mais dados.</p>
              </div>
            </div>
          </div>

          <button
            onClick={() => navigate("support-points")}
            className="mt-8 flex h-13 w-full items-center justify-center rounded-xl bg-[#0066CC] text-[14px] font-extrabold text-white shadow-[0_8px_20px_rgba(0,102,204,0.25)] active:scale-[0.98]"
          >
            Voltar para a Rede de Apoio
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#F3F7F6]">
      <header className="relative z-10 overflow-hidden bg-gradient-to-br from-[#004D45] via-[#006D63] to-[#00897B] px-4 pb-4 pt-12">
        <div className="absolute -right-12 -top-16 h-40 w-40 rounded-full border border-white/10" />
        <div className="relative grid grid-cols-[44px_1fr_44px] items-center">
          <button onClick={goBack} aria-label="Voltar" className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/15 text-white active:scale-90">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div className="text-center">
            <p className="text-[9px] font-extrabold uppercase tracking-[0.12em] text-[#94E7DC]">Rede de Apoio</p>
            <h1 className="text-[16px] font-extrabold text-white">Novo ponto de apoio</h1>
          </div>
        </div>
      </header>

      <section className="relative flex h-[246px] shrink-0 items-center justify-center overflow-hidden bg-[#DDF3ED]">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#073B33]/75" />
        <button className="relative z-[1] flex h-24 w-44 flex-col items-center justify-center rounded-2xl border border-dashed border-white/60 bg-white/20 text-white shadow-lg backdrop-blur-sm active:scale-[0.98]">
          <Camera className="h-6 w-6" />
          <span className="mt-2 text-[11px] font-extrabold">Adicionar foto</span>
          <span className="mt-0.5 text-[9px] text-white/75">Fachada ou logotipo</span>
        </button>
        <div className="absolute bottom-4 left-4 right-4">
          <p className="text-[9px] font-extrabold uppercase tracking-[0.12em] text-white/70">{selectedCategoryLabel}</p>
          <p className="mt-1 text-[20px] font-extrabold text-white">{name.trim() || "Nome do estabelecimento"}</p>
        </div>
      </section>

      <main className="flex-1 space-y-5 px-4 pb-10 pt-4">
        <section className="flex gap-3 rounded-xl border border-[#C8E5DD] bg-[#EAF8F4] p-4">
          <Shield className="mt-0.5 h-5 w-5 shrink-0 text-[#00897B]" />
          <div>
            <h2 className="text-[12px] font-extrabold text-[#245A50]">Cadastro sujeito à aprovação</h2>
            <p className="mt-1 text-[10px] leading-relaxed text-[#5D756F]">As informações serão verificadas antes de o perfil aparecer publicamente na Rede de Apoio.</p>
          </div>
        </section>

        <section>
          <h2 className="mb-3 text-[17px] font-extrabold text-[#1B302A]">Identificação do local</h2>
          <div className="space-y-4 rounded-xl border border-[#DCE7E4] bg-white p-4 shadow-[0_3px_12px_rgba(9,70,61,0.04)]">
            <div>
              <p className="mb-2 text-[11px] font-bold text-[#536174]">Tipo de estabelecimento</p>
              <div className="grid grid-cols-3 gap-2">
                {cats.map(c => (
                  <button key={c.id} onClick={() => setCategory(c.id)}
                    className={`flex min-h-[68px] flex-col items-center justify-center gap-1.5 rounded-xl border transition-all active:scale-95 ${category === c.id ? "border-[#00897B] bg-[#EAF5F2] shadow-[inset_0_0_0_1px_#00897B]" : "border-[#E1E8F0] bg-[#FAFBFC]"}`}>
                    <c.icon className={`h-5 w-5 ${category === c.id ? "text-[#00897B]" : "text-[#718096]"}`} />
                    <span className={`text-[10px] font-bold ${category === c.id ? "text-[#00776B]" : "text-[#64748B]"}`}>{c.label}</span>
                  </button>
                ))}
              </div>
            </div>
            {category === "other" && (
              <Input label="Informe o tipo de estabelecimento *" placeholder="Ex.: Farmácia veterinária, projeto comunitário..." value={customCategory} onChange={event => setCustomCategory(event.target.value)} leftIcon={<Building2 className="h-4 w-4" />} />
            )}
            <Input label="Nome do estabelecimento *" placeholder="Ex.: Clínica VetAmigos" value={name} onChange={event => setName(event.target.value)} leftIcon={<Building2 className="h-4 w-4" />} />
          </div>
        </section>

        <section>
          <h2 className="mb-3 text-[17px] font-extrabold text-[#1B302A]">Informações do local</h2>
          <div className="space-y-4 rounded-xl border border-[#DCE7E4] bg-white p-4">
            <Input label="Endereço *" placeholder="Rua, avenida e número" leftIcon={<MapPin className="h-4 w-4" />} />
            <div className="grid grid-cols-2 gap-3">
              <Input label="Bairro *" placeholder="Ex.: Centro" />
              <Input label="Cidade / UF *" placeholder="Ex.: Palmas, TO" />
            </div>
            <button onClick={() => setShowMapPicker(true)}
              className={`flex w-full items-center gap-3 rounded-xl border p-3 text-left transition-all active:scale-[0.99] ${mapLocation ? "border-[#9DD4C8] bg-[#EAF8F4]" : "border-dashed border-[#B9C9DD] bg-[#F8FAFC]"}`}>
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#00897B] shadow-sm"><MapPin className="h-4 w-4" /></div>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-extrabold text-[#304054]">{mapLocation ? "Localização adicionada" : "Adicionar localização no mapa"}</p>
                <p className="mt-0.5 truncate text-[9px] text-[#7B8BA1]">{mapLocation || "Marque o ponto exato do estabelecimento"}</p>
              </div>
              {mapLocation && <CheckCircle2 className="h-4 w-4 text-[#00A651]" />}
            </button>
            <Input label="Horário de funcionamento *" placeholder="Ex.: Seg–Sex, das 8h às 18h" leftIcon={<Clock className="h-4 w-4" />} />
          </div>
        </section>

        <section>
          <h2 className="mb-3 text-[17px] font-extrabold text-[#1B302A]">Serviços oferecidos</h2>
          <div className="space-y-4 rounded-xl border border-[#DCE7E4] bg-white p-4">
            {services.length > 0 && (
              <div className="grid grid-cols-2 gap-2">
                {services.map(service => (
                  <div key={service} className="flex min-h-11 items-center gap-2 rounded-xl border border-[#DCE7E4] bg-[#FAFCFB] px-3 py-2">
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#00897B]" />
                    <span className="min-w-0 flex-1 text-[10px] font-bold leading-snug text-[#4B6058]">{service}</span>
                    <button onClick={() => setServices(current => current.filter(item => item !== service))} aria-label={`Remover ${service}`} className="shrink-0 text-[#94A3B8] active:scale-90">
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
            <Input
              label="Adicionar serviço *"
              placeholder="Ex.: Consulta veterinária"
              value={serviceInput}
              onChange={event => setServiceInput(event.target.value)}
              onKeyDown={event => { if (event.key === "Enter") addService(); }}
            />
            <button onClick={addService} className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#BFDCD5] bg-[#EAF5F2] text-[11px] font-extrabold text-[#00776B] active:scale-[0.98]">
              <Plus className="h-4 w-4" />Adicionar serviço
            </button>
          </div>
        </section>

        <section>
          <h2 className="mb-3 text-[17px] font-extrabold text-[#1B302A]">Especialidades</h2>
          <div className="space-y-4 rounded-xl border border-[#DCE7E4] bg-white p-4">
            {specialties.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {specialties.map(specialty => (
                  <div key={specialty} className="flex items-center gap-2 rounded-xl border border-[#C8E5DD] bg-[#EAF5F2] px-3.5 py-2">
                    <span className="text-[10px] font-extrabold text-[#00776B]">{specialty}</span>
                    <button onClick={() => setSpecialties(current => current.filter(item => item !== specialty))} aria-label={`Remover ${specialty}`} className="text-[#6B9A90] active:scale-90">
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
            <Input
              label="Adicionar especialidade (opcional)"
              placeholder="Ex.: Dermatologia"
              value={specialtyInput}
              onChange={event => setSpecialtyInput(event.target.value)}
              onKeyDown={event => { if (event.key === "Enter") addSpecialty(); }}
            />
            <button onClick={addSpecialty} className="flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#BFDCD5] bg-[#EAF5F2] text-[11px] font-extrabold text-[#00776B] active:scale-[0.98]">
              <Plus className="h-4 w-4" />Adicionar especialidade
            </button>
          </div>
        </section>

        <section>
          <h2 className="mb-3 text-[17px] font-extrabold text-[#1B302A]">Contato</h2>
          <div className="space-y-4 rounded-xl border border-[#DCE7E4] bg-white p-4">
            <Input label="Telefone *" placeholder="(63) 9 0000-0000" leftIcon={<Phone className="h-4 w-4" />} />
            <Input label="WhatsApp (opcional)" placeholder="(63) 9 0000-0000" leftIcon={<MessageSquare className="h-4 w-4" />} />
            <Input label="Site (opcional)" placeholder="www.estabelecimento.com.br" leftIcon={<Globe className="h-4 w-4" />} />
            <Input label="Instagram (opcional)" placeholder="@estabelecimento" leftIcon={<Instagram className="h-4 w-4" />} />
          </div>
        </section>

        <button onClick={handleSave} disabled={loading}
          className="flex h-14 w-full items-center justify-center gap-2 rounded-xl bg-[#00897B] text-[14px] font-extrabold text-white shadow-[0_8px_20px_rgba(0,137,123,0.26)] transition-all active:scale-[0.98] disabled:opacity-60">
          {loading ? <><LoadingSpinner className="text-white/80" /><span>Enviando para análise...</span></> : <><Send className="h-4 w-4" /><span>Enviar para aprovação</span></>}
        </button>
        <p className="px-4 text-center text-[10px] leading-relaxed text-[#718096]">Ao enviar, você confirma que as informações são verdadeiras. O cadastro não será publicado automaticamente.</p>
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
