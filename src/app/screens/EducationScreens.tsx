import React, { useEffect, useState } from "react";
import {
  ArrowLeft, Search, X, BookOpen, Clock, Eye, Share2, Heart, Star,
  Check, MapPin, Calendar, ChevronRight, Sparkles, CheckCircle, AlertCircle,
  Award, Megaphone, User, Shield, Video,
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Chip } from "../components/ui/chip";
import { EmptyState } from "../components/ui/empty-state";
import { Screen, NavProps, PS } from "../shared";

// ═══════════════════════════════════════════════════════════════════════════
// MÓDULO EDUCAÇÃO — DADOS
// ═══════════════════════════════════════════════════════════════════════════

export const EDU_CATEGORIES = [
  { id: "all", label: "Todos", emoji: "📚", color: "#0066CC", bg: "#E8F0FB" },
  { id: "guarda", label: "Guarda Responsável", emoji: "🏠", color: "#0066CC", bg: "#E8F0FB" },
  { id: "maus-tratos", label: "Maus-Tratos", emoji: "⚠️", color: "#DC2626", bg: "#FEF2F2" },
  { id: "adocao", label: "Adoção", emoji: "❤️", color: "#7C3AED", bg: "#F5F3FF" },
  { id: "castracao", label: "Castração", emoji: "✂️", color: "#059669", bg: "#D1FAE5" },
  { id: "vacinacao", label: "Vacinação", emoji: "💉", color: "#0891B2", bg: "#E0F7FA" },
  { id: "zoonoses", label: "Zoonoses", emoji: "🦠", color: "#D97706", bg: "#FEF3C7" },
  { id: "legislacao", label: "Legislação", emoji: "⚖️", color: "#374151", bg: "#F3F4F6" },
  { id: "direitos", label: "Direitos Animais", emoji: "🐾", color: "#00A651", bg: "#DCFCE7" },
  { id: "primeiros-socorros", label: "Primeiros Socorros", emoji: "🏥", color: "#DC2626", bg: "#FEF2F2" },
  { id: "infantil", label: "Ed. Infantil", emoji: "🧒", color: "#F97316", bg: "#FFF7ED" },
  { id: "campanhas", label: "Campanhas", emoji: "📢", color: "#0066CC", bg: "#E8F0FB" },
];

export const EDU_ARTICLES = [
  { id: "1", title: "Como identificar sinais de maus-tratos em animais", subtitle: "Aprenda a reconhecer os principais indicadores de sofrimento animal e como agir.", category: "Maus-Tratos", catId: "maus-tratos", catColor: "#DC2626", catBg: "#FEF2F2", readTime: "6 min", date: "19/06/2026", views: 1240, emoji: "⚠️", author: "Dr. Carlos Melo", featured: true },
  { id: "2", title: "Guia completo para adoção responsável", subtitle: "Tudo o que você precisa saber antes de adotar um animal de estimação.", category: "Adoção", catId: "adocao", catColor: "#7C3AED", catBg: "#F5F3FF", readTime: "8 min", date: "18/06/2026", views: 980, emoji: "❤️", author: "Ana Paula Santos", featured: true },
  { id: "3", title: "Vacinação: calendário completo para cães e gatos", subtitle: "Quais vacinas são obrigatórias, quando aplicar e por que são essenciais.", category: "Vacinação", catId: "vacinacao", catColor: "#0891B2", catBg: "#E0F7FA", readTime: "5 min", date: "17/06/2026", views: 756, emoji: "💉", author: "Dra. Renata Lima", featured: true },
  { id: "4", title: "Lei de proteção animal no Tocantins", subtitle: "Conheça seus direitos e deveres como tutor e cidadão do Estado.", category: "Legislação", catId: "legislacao", catColor: "#374151", catBg: "#F3F4F6", readTime: "10 min", date: "15/06/2026", views: 634, emoji: "⚖️", author: "Adv. Marcos Pereira" },
  { id: "5", title: "Primeiros socorros para pets em emergências", subtitle: "Como agir em situações de urgência até chegar ao veterinário.", category: "Primeiros Socorros", catId: "primeiros-socorros", catColor: "#DC2626", catBg: "#FEF2F2", readTime: "7 min", date: "14/06/2026", views: 520, emoji: "🏥", author: "Dr. André Costa" },
  { id: "6", title: "Castração: mitos, verdades e benefícios", subtitle: "Por que castrar seu animal é um ato de amor e responsabilidade.", category: "Castração", catId: "castracao", catColor: "#059669", catBg: "#D1FAE5", readTime: "4 min", date: "12/06/2026", views: 410, emoji: "✂️", author: "Dra. Fernanda Alves" },
  { id: "7", title: "Zoonoses: como proteger sua família", subtitle: "Doenças transmissíveis entre animais e humanos e como preveni-las.", category: "Zoonoses", catId: "zoonoses", catColor: "#D97706", catBg: "#FEF3C7", readTime: "6 min", date: "10/06/2026", views: 388, emoji: "🦠", author: "Dr. Paulo Henrique" },
  { id: "8", title: "Guarda responsável: o que diz a lei", subtitle: "Obrigações legais de todo tutor de animais domésticos.", category: "Guarda Responsável", catId: "guarda", catColor: "#0066CC", catBg: "#E8F0FB", readTime: "5 min", date: "08/06/2026", views: 320, emoji: "🏠", author: "SSP/TO" },
];

export const EDU_VIDEOS = [
  { id: "1", title: "Como fazer uma denúncia pelo Pet Seguro", duration: "3:42", category: "Tutorial", catColor: "#0066CC", views: "2.1k", emoji: "📱" },
  { id: "2", title: "Zoonoses: proteja sua família e seu pet", duration: "8:15", category: "Zoonoses", catColor: "#D97706", views: "1.8k", emoji: "🦠" },
  { id: "3", title: "Adoção responsável: prepare seu lar", duration: "5:20", category: "Adoção", catColor: "#7C3AED", views: "956", emoji: "🏠" },
  { id: "4", title: "Reconheça sinais de maus-tratos", duration: "6:05", category: "Maus-Tratos", catColor: "#DC2626", views: "3.2k", emoji: "⚠️" },
  { id: "5", title: "Vacinação: tire suas dúvidas com o vet", duration: "4:50", category: "Vacinação", catColor: "#0891B2", views: "1.4k", emoji: "💉" },
  { id: "6", title: "Primeiros socorros para cães e gatos", duration: "7:30", category: "Primeiros Socorros", catColor: "#DC2626", views: "2.7k", emoji: "🏥" },
];

export const EDU_EVENTS = [
  { id: "1", title: "Vacinação Antirrábica Gratuita", date: "22/06/2026", day: "22", month: "JUN", location: "Palmas — todos os bairros", type: "Vacinação", typeColor: "#0891B2", typeBg: "#E0F7FA", free: true, org: "SSP/TO" },
  { id: "2", title: "Feira de Adoção — ONG Patinhas Unidas", date: "29/06/2026", day: "29", month: "JUN", location: "Praça dos Girassóis, Palmas", type: "Adoção", typeColor: "#7C3AED", typeBg: "#F5F3FF", free: true, org: "ONG" },
  { id: "3", title: "Mutirão de Castração Gratuita", date: "05/07/2026", day: "05", month: "JUL", location: "Centro Veterinário Municipal", type: "Castração", typeColor: "#059669", typeBg: "#D1FAE5", free: true, org: "Prefeitura" },
  { id: "4", title: "Semana da Proteção Animal — SSP/TO", date: "14/07/2026", day: "14", month: "JUL", location: "Palmas, Tocantins", type: "Campanha", typeColor: "#0066CC", typeBg: "#E8F0FB", free: true, org: "SSP/TO" },
  { id: "5", title: "Palestra: Guarda Responsável nas Escolas", date: "21/07/2026", day: "21", month: "JUL", location: "Escola Est. João XXIII, Palmas", type: "Educação", typeColor: "#F97316", typeBg: "#FFF7ED", free: true, org: "SSP/TO" },
];

export const QUIZ_DATA = [
  {
    id: 1,
    emoji: "⚖️",
    bg: "#F3F4F6",
    question: "Qual lei federal criminaliza os maus-tratos a animais no Brasil?",
    options: ["Lei nº 9.605/98", "Lei nº 8.069/90", "Lei nº 10.406/02", "Lei nº 6.938/81"],
    correct: 0,
    explanation: "A Lei de Crimes Ambientais (9.605/98) tipifica maus-tratos a animais com detenção de 3 meses a 1 ano e multa, podendo chegar a 5 anos se a crueldade for comprovada.",
  },
  {
    id: 2,
    emoji: "💉",
    bg: "#E0F7FA",
    question: "Com que frequência deve ser aplicada a vacina antirrábica em cães e gatos?",
    options: ["A cada 2 anos", "Anualmente", "A cada 3 anos", "Apenas uma vez na vida"],
    correct: 1,
    explanation: "A vacinação antirrábica é anual e obrigatória por lei. A SSP/TO realiza campanhas gratuitas todo ano em todo o estado do Tocantins.",
  },
  {
    id: 3,
    emoji: "🐾",
    bg: "#DCFCE7",
    question: "O que é guarda responsável de animais?",
    options: [
      "Dar apenas comida e água",
      "Manter o animal sempre preso",
      "Prover saúde, bem-estar e segurança ao animal",
      "Registrar o animal na prefeitura",
    ],
    correct: 2,
    explanation: "Guarda responsável significa prover alimentação, saúde, segurança, bem-estar físico e emocional, e garantir que o animal não cause danos a terceiros.",
  },
  {
    id: 4,
    emoji: "❤️",
    bg: "#F5F3FF",
    question: "Qual é a principal vantagem da castração de animais domésticos?",
    options: [
      "Deixa o animal mais gordo",
      "Reduz superpopulação e previne doenças",
      "Melhora o olfato do animal",
      "Não tem vantagem comprovada",
    ],
    correct: 1,
    explanation: "A castração reduz a superpopulação animal, previne doenças como tumores mamários e infecções uterinas, e diminui o comportamento agressivo nos animais.",
  },
  {
    id: 5,
    emoji: "📞",
    bg: "#FEF3C7",
    question: "Qual número ligar para denunciar maus-tratos a animais em emergência?",
    options: ["192", "190", "193", "156"],
    correct: 1,
    explanation: "Para denúncias urgentes, ligue 190 (Polícia Militar). Você também pode usar o app Pet Seguro ou ligar para a Ouvidoria SSP/TO: 0800-647-1512.",
  },
];

// ═══════════════════════════════════════════════════════════════════════════
// TELA HUB — EDUCAÇÃO
// ═══════════════════════════════════════════════════════════════════════════

export function EducationScreen({ navigate, goBack }: NavProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [featuredIndex, setFeaturedIndex] = useState(0);

  const availableCategories = EDU_CATEGORIES.filter(category => category.id !== "adocao");
  const availableArticles = EDU_ARTICLES.filter(article => article.catId !== "adocao");
  const featuredArticles = availableArticles.slice(0, 4);
  const featuredArticle = featuredArticles[featuredIndex] ?? featuredArticles[0];
  const normalizedSearch = searchQuery.trim().toLowerCase();
  const filteredArticles = availableArticles.filter(article => {
    const matchesCategory = activeCategory === "all" || article.catId === activeCategory;
    const matchesSearch = !normalizedSearch
      || article.title.toLowerCase().includes(normalizedSearch)
      || article.subtitle.toLowerCase().includes(normalizedSearch)
      || article.category.toLowerCase().includes(normalizedSearch);
    return matchesCategory && matchesSearch;
  });

  const quickAccess = [
    { label: "Vídeos", caption: `${EDU_VIDEOS.length} aulas`, icon: <Video className="h-5 w-5" />, screen: "edu-videos" as Screen, color: "#2563EB", bg: "#EFF6FF" },
    { label: "Quiz", caption: "5 questões", icon: <Award className="h-5 w-5" />, screen: "edu-quiz" as Screen, color: "#7C3AED", bg: "#F5F3FF" },
  ];

  useEffect(() => {
    if (featuredArticles.length < 2) return;
    const timer = window.setInterval(() => {
      setFeaturedIndex(index => (index + 1) % featuredArticles.length);
    }, 8000);
    return () => window.clearInterval(timer);
  }, [featuredArticles.length]);

  return (
    <div className="flex flex-col min-h-screen" style={{ background: "#F4F5FA" }}>
      <header className="relative px-4 pt-12 pb-5 overflow-hidden" style={{ background: "linear-gradient(145deg, #332B78 0%, #463D9A 52%, #5C51BC 100%)" }}>
        <div className="absolute -top-20 -right-14 w-52 h-52 rounded-full" style={{ border: "1px solid rgba(255,255,255,0.09)" }} />
        <div className="absolute -bottom-16 left-12 w-36 h-36 rounded-full" style={{ background: "rgba(255,255,255,0.05)" }} />

        <div className="relative flex items-center gap-3 mb-4">
          <button onClick={goBack} aria-label="Voltar" className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0 transition-all active:scale-90" style={{ background: "rgba(255,255,255,0.14)", border: "1px solid rgba(255,255,255,0.12)" }}>
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <p className="text-[9px] font-extrabold uppercase tracking-[0.14em]" style={{ color: "#C8C3FF" }}>Conhecimento que protege</p>
            <h1 className="text-[21px] font-extrabold text-white leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", letterSpacing: "-0.02em" }}>Educação</h1>
          </div>
        </div>

        <div className="relative h-11 rounded-xl overflow-hidden" style={{ background: "#FFFFFF", boxShadow: "0 7px 20px rgba(30,23,78,0.22)" }}>
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: "#817E9B" }} />
          <input value={searchQuery} onChange={event => setSearchQuery(event.target.value)} placeholder="Buscar conteúdos educativos" className="w-full h-full pl-10 pr-10 text-[12px] outline-none" style={{ color: "#292641", background: "transparent" }} />
          {searchQuery && (
            <button onClick={() => setSearchQuery("")} aria-label="Limpar busca" className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "#F1F0F8" }}><X className="h-3.5 w-3.5" style={{ color: "#716D8E" }} /></button>
          )}
        </div>
      </header>

      <main className="flex-1 px-4 pt-4 pb-9">
        {/* Atalhos */}
        <section className="grid grid-cols-2 gap-2.5 mb-6">
          {quickAccess.map(item => (
            <button key={item.label} onClick={() => navigate(item.screen)} className="bg-white rounded-xl p-2.5 flex items-center gap-2.5 text-left transition-all active:scale-[0.97]" style={{ border: "1px solid #E1E3EC", boxShadow: "0 3px 12px rgba(42,39,78,0.05)" }}>
              <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: item.bg, color: item.color }}>{item.icon}</div>
              <p className="text-[11px] font-extrabold flex-1" style={{ color: "#292641" }}>{item.label}</p>
              <ChevronRight className="h-3.5 w-3.5 shrink-0" style={{ color: item.color }} />
            </button>
          ))}
        </section>

        {/* Destaque */}
        {!normalizedSearch && activeCategory === "all" && featuredArticle && (
          <section className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-[16px] font-extrabold" style={{ color: "#242138", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>Leitura em destaque</h2>
            </div>

            <div className="overflow-hidden rounded-2xl bg-white" style={{ border: "1px solid #E0E1EA", boxShadow: "0 10px 28px rgba(52,43,120,0.12)" }}>
              <button
                key={featuredArticle.id}
                onClick={() => navigate("article", { article: featuredArticle })}
                className="w-full text-left transition-all active:scale-[0.99]"
              >
                <div className="relative h-[138px] overflow-hidden p-4" style={{ background: `linear-gradient(135deg, ${featuredArticle.catColor} 0%, #332B78 125%)` }}>
                  <div className="absolute -right-8 -top-10 h-40 w-40 rounded-full border border-white/10" />
                  <div className="absolute -bottom-12 left-20 h-28 w-28 rounded-full bg-white/5" />
                  <div className="absolute right-5 top-1/2 -translate-y-1/2 text-[74px] opacity-90 drop-shadow-lg">{featuredArticle.emoji}</div>
                  <div className="relative flex h-full max-w-[220px] flex-col justify-between">
                    <span className="w-fit rounded-full bg-white/15 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wide text-white backdrop-blur-sm">{featuredArticle.category}</span>
                    <div>
                      <p className="text-[9px] font-bold uppercase tracking-[0.12em] text-white/60">Guia educativo</p>
                      <h3 className="mt-1 line-clamp-2 text-[17px] font-extrabold leading-tight text-white">{featuredArticle.title}</h3>
                    </div>
                  </div>
                </div>

                <div className="p-4">
                  <p className="line-clamp-2 text-[11px] leading-relaxed text-[#77758A]">{featuredArticle.subtitle}</p>
                  <div className="mt-3 flex items-center justify-between border-t border-[#EEEFF4] pt-3">
                    <div className="flex items-center gap-3 text-[9px] font-semibold text-[#9290A2]">
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{featuredArticle.readTime}</span>
                      <span className="flex items-center gap-1"><Eye className="h-3 w-3" />{featuredArticle.views.toLocaleString()}</span>
                    </div>
                    <span className="flex items-center gap-0.5 text-[10px] font-extrabold" style={{ color: featuredArticle.catColor }}>Ler artigo <ChevronRight className="h-3.5 w-3.5" /></span>
                  </div>
                </div>
              </button>

              <div className="flex items-center justify-center gap-1.5 border-t border-[#EEEFF4] py-3">
                {featuredArticles.map((item, index) => (
                  <button
                    key={item.id}
                    onClick={() => setFeaturedIndex(index)}
                    aria-label={`Exibir destaque ${index + 1}`}
                    aria-pressed={featuredIndex === index}
                    className="h-1.5 rounded-full transition-all"
                    style={{ width: featuredIndex === index ? 22 : 6, background: featuredIndex === index ? featuredArticle.catColor : "#D7D7E2" }}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Categorias */}
        <section className="mb-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-[16px] font-extrabold" style={{ color: "#242138", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>Conteúdos</h2>
            <span className="text-[10px] font-bold" style={{ color: "#9491A5" }}>{filteredArticles.length} artigos</span>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {availableCategories.map(category => {
              const selected = activeCategory === category.id;
              return (
                <button key={category.id} onClick={() => setActiveCategory(category.id)} className="shrink-0 h-9 px-3 rounded-xl flex items-center gap-1.5 text-[10px] font-extrabold transition-all active:scale-95" style={{ background: selected ? category.color : "#FFFFFF", color: selected ? "#FFFFFF" : category.color, border: selected ? "1px solid transparent" : `1px solid ${category.color}26`, boxShadow: selected ? `0 4px 12px ${category.color}25` : "none" }}>
                  <span>{category.emoji}</span>{category.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Artigos */}
        {filteredArticles.length === 0 ? (
          <div className="bg-white rounded-xl py-14 px-6 text-center" style={{ border: "1px solid #E1E3EC" }}>
            <div className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4" style={{ background: "#F0EFF7", color: "#817BAA" }}><BookOpen className="h-6 w-6" /></div>
            <p className="text-[14px] font-extrabold" style={{ color: "#292641" }}>Nenhum conteúdo encontrado</p>
            <p className="text-[10px] mt-1.5" style={{ color: "#8C899D" }}>Tente outra categoria ou termo de busca.</p>
          </div>
        ) : (
          <div className="space-y-2.5">
            {filteredArticles.map(article => (
              <button key={article.id} onClick={() => navigate("article", { article })} className="w-full bg-white rounded-xl p-3 flex items-center gap-3 text-left transition-all active:scale-[0.985]" style={{ border: "1px solid #E1E3EC", boxShadow: "0 3px 12px rgba(42,39,78,0.045)" }}>
                <div className="w-[58px] h-[64px] rounded-xl flex items-center justify-center text-2xl shrink-0" style={{ background: article.catBg }}>{article.emoji}</div>
                <div className="flex-1 min-w-0">
                  <span className="text-[8px] font-extrabold uppercase tracking-wide" style={{ color: article.catColor }}>{article.category}</span>
                  <h3 className="text-[12px] font-extrabold leading-snug mt-1 line-clamp-2" style={{ color: "#292641" }}>{article.title}</h3>
                  <div className="flex items-center gap-3 mt-1.5 text-[8px] font-semibold" style={{ color: "#9794A5" }}>
                    <span className="flex items-center gap-1"><Clock className="h-2.5 w-2.5" />{article.readTime}</span>
                    <span className="flex items-center gap-1"><Eye className="h-2.5 w-2.5" />{article.views.toLocaleString()}</span>
                  </div>
                </div>
                <ChevronRight className="h-4 w-4 shrink-0" style={{ color: "#BBB9C7" }} />
              </button>
            ))}
          </div>
        )}

        <div className="mt-5 rounded-xl p-3.5 flex items-center gap-3" style={{ background: "#EEEFFC", border: "1px solid #DADCF4" }}>
          <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: "#E0E1F8", color: "#5C51BC" }}><CheckCircle className="h-4 w-4" /></div>
          <div>
            <p className="text-[10px] font-extrabold" style={{ color: "#40377E" }}>Conteúdo educativo verificado</p>
            <p className="text-[9px] leading-relaxed mt-0.5" style={{ color: "#756FA3" }}>Informações revisadas por profissionais e órgãos parceiros.</p>
          </div>
        </div>
      </main>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// TELA ARTIGO — LEITOR RICO
// ═══════════════════════════════════════════════════════════════════════════

const ARTICLE_GUIDES: Record<string, {
  overview: string;
  essentials: string[];
  actionTitle: string;
  actionText: string;
  alertTitle: string;
  alertText: string;
}> = {
  "maus-tratos": {
    overview: "Reconhecer os sinais rapidamente ajuda a interromper situações de sofrimento e permite que os órgãos responsáveis atuem com segurança.",
    essentials: ["Ferimentos recorrentes ou sem tratamento", "Falta constante de água, alimento ou abrigo", "Animal preso em espaço insalubre ou sob sol intenso", "Medo extremo, apatia ou comportamento agressivo repentino"],
    actionTitle: "Como agir com segurança",
    actionText: "Não confronte o responsável. Registre fotos, vídeos, endereço e horários sem se colocar em risco. Envie as evidências pelo Pet Seguro ou acione a Polícia Militar em casos urgentes.",
    alertTitle: "Denúncias podem ser anônimas",
    alertText: "Sua identidade é protegida. Quanto mais precisas forem as informações, mais eficiente será a apuração.",
  },
  adocao: {
    overview: "Adotar é assumir um compromisso de cuidado por toda a vida do animal. A decisão deve considerar rotina, espaço, custos e a participação de toda a família.",
    essentials: ["Avalie o tempo disponível para cuidados diários", "Considere despesas com alimentação e veterinário", "Prepare a casa antes da chegada", "Respeite o período de adaptação do animal"],
    actionTitle: "Antes de confirmar a adoção",
    actionText: "Converse com a instituição responsável, conheça o histórico do animal e confirme se o perfil dele combina com sua rotina. Planejamento reduz devoluções e fortalece o vínculo.",
    alertTitle: "Adoção é responsabilidade",
    alertText: "Animais não são presentes ou objetos. A guarda responsável inclui saúde, segurança, afeto e proteção permanente.",
  },
  vacinacao: {
    overview: "A vacinação protege cães, gatos e toda a comunidade contra doenças graves. O calendário deve ser definido por um médico-veterinário.",
    essentials: ["Mantenha a vacina antirrábica atualizada", "Filhotes precisam de um protocolo próprio", "Guarde a carteira de vacinação", "Não aplique vacinas sem orientação profissional"],
    actionTitle: "Organize o calendário",
    actionText: "Leve a carteira de vacinação em todas as consultas e anote a data da próxima dose. Se o histórico for desconhecido, procure uma unidade veterinária para avaliação.",
    alertTitle: "Atenção aos atrasos",
    alertText: "Vacinas atrasadas podem exigir a retomada do protocolo. Um profissional deve orientar a conduta adequada.",
  },
  legislacao: {
    overview: "A legislação brasileira reconhece os maus-tratos como crime e estabelece deveres para tutores, responsáveis e poder público.",
    essentials: ["A Lei nº 9.605/98 criminaliza maus-tratos", "A pena é maior quando envolve cães e gatos", "Abandono também configura maus-tratos", "Evidências ajudam na responsabilização"],
    actionTitle: "Exerça seus direitos",
    actionText: "Ao identificar uma possível infração, reúna informações confiáveis e registre a ocorrência pelos canais oficiais. Não divulgue dados pessoais sem necessidade.",
    alertTitle: "Emergência exige ação imediata",
    alertText: "Quando houver risco de morte ou violência em andamento, ligue para a Polícia Militar pelo número 190.",
  },
  "primeiros-socorros": {
    overview: "Os primeiros cuidados podem estabilizar o animal, mas nunca substituem o atendimento de um médico-veterinário.",
    essentials: ["Mantenha o animal calmo e em local seguro", "Evite oferecer medicamentos humanos", "Controle sangramentos com compressão suave", "Transporte o animal com o mínimo de movimento"],
    actionTitle: "Em uma emergência",
    actionText: "Ligue para uma clínica antes do deslocamento, descreva o ocorrido e siga as orientações da equipe. Em caso de trauma, use uma superfície firme para o transporte.",
    alertTitle: "Não improvise tratamentos",
    alertText: "Medicamentos e procedimentos incorretos podem agravar o quadro. Procure atendimento veterinário o quanto antes.",
  },
  castracao: {
    overview: "A castração contribui para o controle populacional e pode prevenir doenças. A indicação deve considerar idade, saúde e avaliação veterinária.",
    essentials: ["Faça exames antes do procedimento", "Siga corretamente o jejum orientado", "Mantenha repouso no pós-operatório", "Não permita que o animal mexa nos pontos"],
    actionTitle: "Prepare o pré e pós-operatório",
    actionText: "Organize um espaço limpo e tranquilo para a recuperação. Administre apenas as medicações prescritas e retorne na data indicada para reavaliação.",
    alertTitle: "Observe sinais de alerta",
    alertText: "Sangramento, abertura dos pontos, febre ou apatia intensa exigem contato imediato com a equipe veterinária.",
  },
  zoonoses: {
    overview: "Zoonoses são doenças transmitidas entre animais e seres humanos. Informação, higiene e acompanhamento veterinário são as principais formas de prevenção.",
    essentials: ["Mantenha vacinas e vermífugos em dia", "Higienize ambientes e utensílios", "Evite contato com animais silvestres", "Procure atendimento após mordidas ou arranhões"],
    actionTitle: "Proteja toda a família",
    actionText: "Lave as mãos após o contato com animais, recolha fezes corretamente e mantenha consultas periódicas. Informe sintomas incomuns ao serviço de saúde.",
    alertTitle: "Saúde integrada",
    alertText: "Cuidar da saúde animal também protege as pessoas e o ambiente. Em caso de suspeita, procure orientação profissional.",
  },
  guarda: {
    overview: "Guarda responsável significa oferecer condições adequadas de saúde, segurança e bem-estar durante toda a vida do animal.",
    essentials: ["Forneça alimentação e água diariamente", "Garanta abrigo seguro e confortável", "Mantenha acompanhamento veterinário", "Use identificação e impeça acesso desacompanhado à rua"],
    actionTitle: "Cuidados para todos os dias",
    actionText: "Crie uma rotina de alimentação, higiene, exercícios e afeto. Atualize os dados de identificação e planeje quem cuidará do animal em viagens ou emergências.",
    alertTitle: "Abandono é crime",
    alertText: "Se não puder mais manter a guarda, procure uma rede de apoio responsável. Nunca deixe o animal na rua.",
  },
};

export function ArticleScreen({ navigate, goBack, params }: NavProps) {
  const article = params?.article ?? EDU_ARTICLES[0];
  const [favorited, setFavorited] = useState(false);
  const guide = ARTICLE_GUIDES[article.catId] ?? ARTICLE_GUIDES.guarda;
  const related = EDU_ARTICLES.filter(item => item.id !== article.id).slice(0, 3);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: article.title, text: article.subtitle }).catch(() => undefined);
    }
  };

  return (
    <div className="flex min-h-screen flex-col" style={{ background: "#F4F5FA" }}>
      <header className="relative overflow-hidden px-4 pb-7 pt-12" style={{ background: `linear-gradient(145deg, #27215F 0%, ${article.catColor} 145%)` }}>
        <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full border border-white/10" />
        <div className="absolute -bottom-20 left-16 h-36 w-36 rounded-full bg-white/5" />
        <div className="relative grid grid-cols-[84px_1fr_84px] items-center">
          <button onClick={goBack} aria-label="Voltar" className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-white active:scale-90">
            <ArrowLeft className="h-5 w-5" />
          </button>
          <p className="text-center text-[10px] font-extrabold uppercase tracking-[0.14em] text-white/70">Artigo</p>
          <div className="flex justify-end gap-2">
            <button onClick={() => setFavorited(value => !value)} aria-label="Favoritar artigo" className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-white active:scale-90">
              <Heart className="h-[17px] w-[17px]" fill={favorited ? "currentColor" : "none"} />
            </button>
            <button onClick={handleShare} aria-label="Compartilhar artigo" className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/10 text-white active:scale-90">
              <Share2 className="h-[17px] w-[17px]" />
            </button>
          </div>
        </div>

        <div className="relative mt-7">
          <div className="mb-3 flex items-center gap-2">
            <span className="rounded-full bg-white/15 px-2.5 py-1 text-[9px] font-extrabold uppercase tracking-wide text-white">{article.category}</span>
            <span className="flex items-center gap-1 text-[9px] font-bold text-white/65"><Clock className="h-3 w-3" />{article.readTime}</span>
          </div>
          <h1 className="text-[25px] font-extrabold leading-[1.13] tracking-[-0.035em] text-white">{article.title}</h1>
          <p className="mt-3 text-[12px] leading-relaxed text-white/72">{article.subtitle}</p>
        </div>
      </header>

      <main className="flex-1 space-y-4 px-4 pb-10 pt-4">
        <section className="flex items-center gap-3 rounded-2xl border border-[#E0E1EA] bg-white p-3.5 shadow-[0_5px_18px_rgba(42,39,78,0.05)]">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[14px] font-extrabold" style={{ background: article.catBg, color: article.catColor }}>
            {(article.author ?? "SSP/TO").charAt(0)}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[11px] font-extrabold text-[#292641]">{article.author ?? "Equipe Pet Seguro"}</p>
            <p className="mt-0.5 text-[9px] text-[#918EA4]">{article.date} · Conteúdo verificado</p>
          </div>
          <div className="flex items-center gap-1 rounded-lg bg-[#F4F5FA] px-2 py-1 text-[9px] font-bold text-[#817E94]"><Eye className="h-3 w-3" />{article.views.toLocaleString()}</div>
        </section>

        <article className="overflow-hidden rounded-2xl border border-[#E0E1EA] bg-white shadow-[0_5px_18px_rgba(42,39,78,0.05)]">
          <div className="flex items-center gap-3 border-b border-[#ECECF2] p-4">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl text-2xl" style={{ background: article.catBg }}>{article.emoji}</div>
            <div>
              <p className="text-[9px] font-extrabold uppercase tracking-[0.11em]" style={{ color: article.catColor }}>Introdução</p>
              <h2 className="mt-0.5 text-[14px] font-extrabold text-[#292641]">Entenda o tema</h2>
            </div>
          </div>
          <p className="p-4 text-[13px] leading-[1.75] text-[#5E5B70]">{guide.overview}</p>
        </article>

        <article className="rounded-2xl border border-[#E0E1EA] bg-white p-4 shadow-[0_5px_18px_rgba(42,39,78,0.05)]">
          <div className="mb-4 flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ background: article.catBg, color: article.catColor }}><BookOpen className="h-4 w-4" /></div>
            <h2 className="text-[15px] font-extrabold text-[#292641]">O que você precisa saber</h2>
          </div>
          <div className="space-y-3">
            {guide.essentials.map((item, index) => (
              <div key={item} className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[9px] font-extrabold" style={{ background: article.catBg, color: article.catColor }}>{index + 1}</span>
                <p className="pt-0.5 text-[12px] leading-relaxed text-[#5E5B70]">{item}</p>
              </div>
            ))}
          </div>
        </article>

        <article className="rounded-2xl border border-[#E0E1EA] bg-white p-4 shadow-[0_5px_18px_rgba(42,39,78,0.05)]">
          <div className="mb-3 flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg" style={{ background: article.catBg, color: article.catColor }}><CheckCircle className="h-4 w-4" /></div>
            <h2 className="text-[15px] font-extrabold text-[#292641]">{guide.actionTitle}</h2>
          </div>
          <p className="text-[12px] leading-[1.7] text-[#5E5B70]">{guide.actionText}</p>
        </article>

        <aside className="rounded-2xl p-4" style={{ background: article.catBg, border: `1px solid ${article.catColor}28` }}>
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" style={{ color: article.catColor }} />
            <div>
              <h2 className="text-[12px] font-extrabold" style={{ color: article.catColor }}>{guide.alertTitle}</h2>
              <p className="mt-1.5 text-[11px] leading-relaxed text-[#5E5B70]">{guide.alertText}</p>
            </div>
          </div>
        </aside>

        <section className="rounded-2xl border border-[#DADCF0] bg-[#EEEFFC] p-4">
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white text-[#5C51BC]"><Shield className="h-4 w-4" /></div>
            <div>
              <p className="text-[11px] font-extrabold text-[#40377E]">Conteúdo educativo verificado</p>
              <p className="mt-1 text-[10px] leading-relaxed text-[#756FA3]">Material revisado por profissionais e parceiros da rede Pet Seguro.</p>
            </div>
          </div>
        </section>

        {related.length > 0 && (
          <section className="pt-2">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-[16px] font-extrabold text-[#292641]">Continue aprendendo</h2>
              <span className="text-[9px] font-bold text-[#918EA4]">Mais artigos</span>
            </div>
            <div className="space-y-2.5">
              {related.map(item => (
                <button key={item.id} onClick={() => navigate("article", { article: item })} className="flex w-full items-center gap-3 rounded-xl border border-[#E1E3EC] bg-white p-3 text-left transition-all active:scale-[0.985]">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl" style={{ background: item.catBg }}>{item.emoji}</div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[8px] font-extrabold uppercase tracking-wide" style={{ color: item.catColor }}>{item.category}</span>
                    <p className="mt-1 line-clamp-2 text-[11px] font-extrabold leading-snug text-[#292641]">{item.title}</p>
                  </div>
                  <ChevronRight className="h-4 w-4 shrink-0 text-[#BBB9C7]" />
                </button>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// BIBLIOTECA DE VÍDEOS
// ═══════════════════════════════════════════════════════════════════════════

export function EduVideosScreen({ navigate, goBack }: NavProps) {
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [activeVideoId, setActiveVideoId] = useState("4");

  const availableVideos = EDU_VIDEOS.filter(video => video.category !== "Adoção");
  const filters = [
    { id: "all", label: "Todos" },
    { id: "Tutorial", label: "Tutoriais" },
    { id: "Maus-Tratos", label: "Maus-Tratos" },
    { id: "Vacinação", label: "Vacinação" },
    { id: "Zoonoses", label: "Zoonoses" },
    { id: "Primeiros Socorros", label: "Primeiros Socorros" },
  ];
  const normalizedSearch = search.trim().toLowerCase();
  const filteredVideos = availableVideos.filter(video => {
    const matchesCategory = activeFilter === "all" || video.category === activeFilter;
    const matchesSearch = !normalizedSearch || video.title.toLowerCase().includes(normalizedSearch);
    return matchesCategory && matchesSearch;
  });
  const featuredVideo = filteredVideos.find(video => video.id === activeVideoId) ?? filteredVideos[0];
  const remainingVideos = filteredVideos.filter(video => video.id !== featuredVideo?.id);

  return (
    <div className="flex flex-col min-h-screen" style={{ background: "#F4F5FA" }}>
      <header className="relative px-4 pt-12 pb-5 overflow-hidden" style={{ background: "linear-gradient(145deg, #332B78 0%, #463D9A 52%, #5C51BC 100%)" }}>
        <div className="absolute -top-20 -right-14 w-52 h-52 rounded-full" style={{ border: "1px solid rgba(255,255,255,0.09)" }} />
        <div className="relative flex items-center gap-3 mb-4">
          <button onClick={goBack} aria-label="Voltar" className="w-10 h-10 rounded-xl flex items-center justify-center text-white shrink-0 transition-all active:scale-90" style={{ background: "rgba(255,255,255,0.14)", border: "1px solid rgba(255,255,255,0.12)" }}>
            <ArrowLeft className="h-5 w-5" />
          </button>
          <div>
            <p className="text-[9px] font-extrabold uppercase tracking-[0.14em]" style={{ color: "#C8C3FF" }}>Aprenda assistindo</p>
            <h1 className="text-[20px] font-extrabold text-white leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>Vídeos educativos</h1>
          </div>
        </div>

        <div className="relative h-11 rounded-xl overflow-hidden" style={{ background: "#FFFFFF", boxShadow: "0 7px 20px rgba(30,23,78,0.22)" }}>
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4" style={{ color: "#817E9B" }} />
          <input value={search} onChange={event => setSearch(event.target.value)} placeholder="Buscar vídeos" className="w-full h-full pl-10 pr-10 text-[12px] outline-none" style={{ color: "#292641", background: "transparent" }} />
          {search && <button onClick={() => setSearch("")} aria-label="Limpar busca" className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: "#F1F0F8" }}><X className="h-3.5 w-3.5" style={{ color: "#716D8E" }} /></button>}
        </div>
      </header>

      <main className="flex-1 px-4 pt-4 pb-9">
        <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none mb-5">
          {filters.map(filter => {
            const selected = activeFilter === filter.id;
            return (
              <button key={filter.id} onClick={() => setActiveFilter(filter.id)} className="shrink-0 h-9 px-3 rounded-xl text-[10px] font-extrabold transition-all active:scale-95" style={{ background: selected ? "#5C51BC" : "#FFFFFF", color: selected ? "#FFFFFF" : "#696581", border: selected ? "1px solid transparent" : "1px solid #E0E1EA", boxShadow: selected ? "0 4px 12px rgba(92,81,188,0.22)" : "none" }}>{filter.label}</button>
            );
          })}
        </div>

        {featuredVideo ? (
          <>
            <section className="mb-6">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-[16px] font-extrabold" style={{ color: "#242138", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>Agora em destaque</h2>
                <span className="text-[10px] font-bold" style={{ color: "#918EA4" }}>{filteredVideos.length} vídeos</span>
              </div>

              <button className="w-full bg-white rounded-xl overflow-hidden text-left transition-all active:scale-[0.985]" style={{ border: "1px solid #E0E1EA", boxShadow: "0 7px 22px rgba(52,43,120,0.10)" }}>
                <div className="relative h-[178px] flex items-center justify-center overflow-hidden" style={{ background: `linear-gradient(145deg, ${featuredVideo.catColor}22, ${featuredVideo.catColor}08)` }}>
                  <div className="absolute w-44 h-44 rounded-full" style={{ border: `1px solid ${featuredVideo.catColor}18` }} />
                  <span className="text-7xl opacity-80">{featuredVideo.emoji}</span>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="w-14 h-14 rounded-xl flex items-center justify-center" style={{ background: featuredVideo.catColor, boxShadow: `0 8px 24px ${featuredVideo.catColor}55` }}>
                      <span className="w-0 h-0 border-t-[8px] border-b-[8px] border-l-[13px] border-transparent ml-1" style={{ borderLeftColor: "#FFFFFF" }} />
                    </span>
                  </div>
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[9px] font-extrabold text-white" style={{ background: featuredVideo.catColor }}>{featuredVideo.category}</span>
                  <span className="absolute bottom-3 right-3 px-2 py-1 rounded-lg text-[9px] font-extrabold text-white" style={{ background: "rgba(20,20,35,0.72)" }}>{featuredVideo.duration}</span>
                </div>
                <div className="p-4">
                  <h3 className="text-[15px] font-extrabold leading-snug" style={{ color: "#292641", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>{featuredVideo.title}</h3>
                  <div className="flex items-center justify-between mt-3">
                    <span className="flex items-center gap-1.5 text-[10px] font-semibold" style={{ color: "#8C899D" }}><Eye className="h-3 w-3" />{featuredVideo.views} visualizações</span>
                    <span className="text-[10px] font-extrabold" style={{ color: featuredVideo.catColor }}>Assistir agora</span>
                  </div>
                </div>
              </button>
            </section>

            {remainingVideos.length > 0 && (
              <section>
                <h2 className="text-[16px] font-extrabold mb-3" style={{ color: "#242138", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>Mais vídeos</h2>
                <div className="space-y-2.5">
                  {remainingVideos.map(video => (
                    <button key={video.id} onClick={() => setActiveVideoId(video.id)} className="w-full bg-white rounded-xl p-2.5 flex items-center gap-3 text-left transition-all active:scale-[0.985]" style={{ border: "1px solid #E1E3EC", boxShadow: "0 3px 12px rgba(42,39,78,0.045)" }}>
                      <div className="relative w-[92px] h-[66px] rounded-xl flex items-center justify-center shrink-0 overflow-hidden" style={{ background: `${video.catColor}14` }}>
                        <span className="text-3xl">{video.emoji}</span>
                        <span className="absolute inset-0 flex items-center justify-center"><span className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(30,28,45,0.62)" }}><span className="w-0 h-0 border-t-[5px] border-b-[5px] border-l-[8px] border-transparent ml-0.5" style={{ borderLeftColor: "#FFFFFF" }} /></span></span>
                        <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded text-[7px] font-bold text-white" style={{ background: "rgba(20,20,35,0.7)" }}>{video.duration}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[8px] font-extrabold uppercase tracking-wide" style={{ color: video.catColor }}>{video.category}</span>
                        <h3 className="text-[11px] font-extrabold leading-snug mt-1 line-clamp-2" style={{ color: "#292641" }}>{video.title}</h3>
                        <span className="flex items-center gap-1 text-[8px] font-semibold mt-1.5" style={{ color: "#9996A7" }}><Eye className="h-2.5 w-2.5" />{video.views}</span>
                      </div>
                      <ChevronRight className="h-4 w-4 shrink-0" style={{ color: "#BBB9C7" }} />
                    </button>
                  ))}
                </div>
              </section>
            )}
          </>
        ) : (
          <div className="bg-white rounded-xl py-14 px-6 text-center" style={{ border: "1px solid #E1E3EC" }}>
            <div className="w-14 h-14 rounded-xl flex items-center justify-center mx-auto mb-4" style={{ background: "#F0EFF7", color: "#817BAA" }}><BookOpen className="h-6 w-6" /></div>
            <p className="text-[14px] font-extrabold" style={{ color: "#292641" }}>Nenhum vídeo encontrado</p>
            <p className="text-[10px] mt-1.5" style={{ color: "#8C899D" }}>Tente outro filtro ou termo de busca.</p>
          </div>
        )}
      </main>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// CALENDÁRIO DE EVENTOS
// ═══════════════════════════════════════════════════════════════════════════

export function EduEventsScreen({ navigate, goBack }: NavProps) {
  const [filter, setFilter] = useState("all");

  const filters = [
    { id: "all", label: "Próximos" },
    { id: "SSP/TO", label: "SSP" },
    { id: "ONG", label: "ONGs" },
    { id: "Prefeitura", label: "Municipal" },
  ];

  const filtered = filter === "all" ? EDU_EVENTS : EDU_EVENTS.filter(e => e.org === filter);

  return (
    <div className="flex flex-col min-h-screen" style={{ background: "#F0F4F8" }}>

      <div
        className="px-4 pt-12 pb-4 bg-white border-b border-gray-100"
        style={{ boxShadow: "0 1px 8px rgba(0,0,0,0.06)" }}
      >
        <div className="flex items-center gap-3 mb-4">
          <button onClick={goBack} className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-gray-100">
            <ArrowLeft className="h-5 w-5 text-gray-700" />
          </button>
          <div>
            <h1 className="text-lg font-bold text-gray-900">📅 Eventos e Campanhas</h1>
            <p className="text-xs text-gray-500">{EDU_EVENTS.length} eventos próximos</p>
          </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: "none" }}>
          {filters.map(f => (
            <Chip key={f.id} selected={filter === f.id} onClick={() => setFilter(f.id)}>
              {f.label}
            </Chip>
          ))}
        </div>
      </div>

      {/* Month header */}
      <div className="px-4 py-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-gray-700">Junho — Julho 2026</h2>
          <div className="flex items-center gap-1 text-xs font-medium" style={{ color: "#0066CC" }}>
            <Check className="h-3 w-3" />
            {filtered.length} eventos
          </div>
        </div>
      </div>

      <div className="flex-1 px-4 pb-8 space-y-3 overflow-y-auto">
        {filtered.map(ev => (
          <div
            key={ev.id}
            className="bg-white rounded-xl overflow-hidden"
            style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.07)" }}
          >
            {/* Top color bar */}
            <div className="h-1.5" style={{ background: ev.typeColor }} />

            <div className="p-4">
              <div className="flex items-start gap-4">
                {/* Date badge */}
                <div
                  className="w-14 h-14 rounded-xl flex flex-col items-center justify-center shrink-0"
                  style={{ background: ev.typeBg }}
                >
                  <span className="text-2xl font-bold leading-none" style={{ color: ev.typeColor }}>{ev.day}</span>
                  <span className="text-[10px] font-bold mt-0.5" style={{ color: ev.typeColor }}>{ev.month}</span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start gap-2 mb-1">
                    <div
                      className="px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0"
                      style={{ background: ev.typeBg, color: ev.typeColor }}
                    >
                      {ev.type}
                    </div>
                    {ev.free && (
                      <div className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-green-50 text-green-700 shrink-0">
                        Gratuito
                      </div>
                    )}
                  </div>
                  <h3 className="text-sm font-bold text-gray-900 leading-snug mb-2">{ev.title}</h3>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <MapPin className="h-3 w-3 text-gray-400 shrink-0" />
                      <span className="text-xs text-gray-500">{ev.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-3 w-3 text-gray-400 shrink-0" />
                      <span className="text-xs text-gray-500">{ev.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Shield className="h-3 w-3 text-gray-400 shrink-0" />
                      <span className="text-xs text-gray-500">Organização: {ev.org}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-2 mt-4">
                <button
                  className="flex-1 h-9 rounded-xl text-xs font-semibold transition-all active:scale-95 flex items-center justify-center gap-1.5"
                  style={{ background: ev.typeBg, color: ev.typeColor }}
                >
                  <Check className="h-3.5 w-3.5" />
                  Participar
                </button>
                <button
                  className="flex-1 h-9 rounded-xl text-xs font-semibold border transition-all active:scale-95 flex items-center justify-center gap-1.5"
                  style={{ borderColor: ev.typeColor, color: ev.typeColor }}
                >
                  <Calendar className="h-3.5 w-3.5" />
                  Salvar na agenda
                </button>
                <button className="w-9 h-9 rounded-xl border border-gray-200 flex items-center justify-center transition-all active:scale-95">
                  <Share2 className="h-3.5 w-3.5 text-gray-500" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <div className="text-5xl mb-3">📅</div>
            <p className="font-semibold text-gray-700">Nenhum evento encontrado</p>
            <p className="text-sm text-gray-400 mt-1">Tente outro filtro</p>
          </div>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// QUIZ EDUCATIVO
// ═══════════════════════════════════════════════════════════════════════════

export function EduQuizScreen({ navigate, goBack }: NavProps) {
  const [phase, setPhase] = useState<"intro" | "question" | "result">("intro");
  const [selectedTheme, setSelectedTheme] = useState("Proteção animal");
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);

  const question = QUIZ_DATA[currentQ];
  const total = QUIZ_DATA.length;
  const progress = phase === "result" ? 100 : ((currentQ + (answered ? 1 : 0)) / total) * 100;
  const quizThemes = [
    { title: "Saúde e prevenção", description: "Vacinação, zoonoses e cuidados essenciais", emoji: "💉", color: "#0891B2", bg: "#E0F7FA" },
    { title: "Guarda responsável", description: "Bem-estar, rotina e deveres do tutor", emoji: "🏠", color: "#0066CC", bg: "#E8F0FB" },
    { title: "Legislação e denúncia", description: "Direitos animais e canais de proteção", emoji: "⚖️", color: "#374151", bg: "#F3F4F6" },
    { title: "Adoção consciente", description: "Prepare-se para receber um novo pet", emoji: "❤️", color: "#7C3AED", bg: "#F5F3FF" },
  ];

  const startQuiz = (theme: string) => {
    setSelectedTheme(theme);
    setCurrentQ(0);
    setSelected(null);
    setAnswered(false);
    setScore(0);
    setAnswers([]);
    setPhase("question");
  };

  const handleSelect = (optionIndex: number) => {
    if (answered) return;
    setSelected(optionIndex);
    setAnswered(true);
    const correct = optionIndex === question.correct;
    if (correct) setScore(value => value + 1);
    setAnswers(current => [...current, correct]);
  };

  const handleNext = () => {
    if (currentQ < total - 1) {
      setCurrentQ(value => value + 1);
      setSelected(null);
      setAnswered(false);
    } else {
      setPhase("result");
    }
  };

  const handleRestart = () => {
    setPhase("intro");
    setCurrentQ(0);
    setSelected(null);
    setAnswered(false);
    setScore(0);
    setAnswers([]);
  };

  const Header = ({ title, right }: { title: string; right?: React.ReactNode }) => (
    <header className="relative px-4 pt-12 pb-4 overflow-hidden" style={{ background: "linear-gradient(145deg, #332B78 0%, #463D9A 52%, #5C51BC 100%)" }}>
      <div className="absolute -top-20 -right-14 w-52 h-52 rounded-full" style={{ border: "1px solid rgba(255,255,255,0.09)" }} />
      <div className="relative grid grid-cols-[40px_1fr_40px] items-center gap-3">
        <button onClick={goBack} aria-label="Voltar" className="w-10 h-10 rounded-xl flex items-center justify-center text-white transition-all active:scale-90" style={{ background: "rgba(255,255,255,0.14)", border: "1px solid rgba(255,255,255,0.12)" }}><ArrowLeft className="h-5 w-5" /></button>
        <h1 className="text-[16px] font-extrabold text-white text-center truncate" style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>{title}</h1>
        <div className="w-10 flex justify-end">{right}</div>
      </div>
    </header>
  );

  if (phase === "intro") {
    return (
      <div className="flex flex-col min-h-screen" style={{ background: "#F4F5FA" }}>
        <Header title="Quiz educativo" />
        <main className="flex-1 px-4 py-5 pb-10">
          <section className="bg-white rounded-xl overflow-hidden" style={{ border: "1px solid #E0E1EA", boxShadow: "0 8px 26px rgba(52,43,120,0.10)" }}>
            <div className="relative h-44 flex items-center justify-center overflow-hidden" style={{ background: "linear-gradient(145deg, #F2EFFF, #E7E4FC)" }}>
              <div className="absolute w-48 h-48 rounded-full" style={{ border: "1px solid rgba(92,81,188,0.10)" }} />
              <span className="text-7xl">🧩</span>
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[9px] font-extrabold" style={{ background: "#E1DDFC", color: "#5C51BC" }}>INTERATIVO</span>
            </div>
            <div className="p-5 text-center">
              <h2 className="text-[21px] font-extrabold" style={{ color: "#292641", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>Proteção animal</h2>
              <p className="text-[12px] leading-relaxed mt-2" style={{ color: "#77758A" }}>Teste seus conhecimentos sobre bem-estar, legislação e cuidados responsáveis.</p>

              <div className="grid grid-cols-3 gap-2 mt-5">
                {[
                  { value: total, label: "Perguntas" },
                  { value: "Imediata", label: "Correção" },
                  { value: "100%", label: "Educativo" },
                ].map(item => (
                  <div key={item.label} className="rounded-xl py-3 px-1" style={{ background: "#F5F4FA", border: "1px solid #EBEAF1" }}>
                    <p className="text-[13px] font-extrabold" style={{ color: "#5C51BC" }}>{item.value}</p>
                    <p className="text-[8px] font-bold mt-0.5" style={{ color: "#8D8A9D" }}>{item.label}</p>
                  </div>
                ))}
              </div>

              <button onClick={() => startQuiz("Proteção animal")} className="w-full h-12 rounded-xl mt-5 text-[12px] font-extrabold text-white transition-all active:scale-[0.98]" style={{ background: "#5C51BC", boxShadow: "0 6px 18px rgba(92,81,188,0.28)" }}>Começar quiz</button>
            </div>
          </section>

          <section className="mt-6">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-[16px] font-extrabold" style={{ color: "#292641", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>Outros temas</h2>
              <span className="text-[9px] font-bold" style={{ color: "#918EA4" }}>{quizThemes.length} desafios</span>
            </div>
            <div className="space-y-4">
              {quizThemes.map(theme => (
                <article
                  key={theme.title}
                  className="overflow-hidden rounded-xl bg-white"
                  style={{ border: "1px solid #E0E1EA", boxShadow: "0 8px 26px rgba(52,43,120,0.10)" }}
                >
                  <div className="relative flex h-44 items-center justify-center overflow-hidden" style={{ background: `linear-gradient(145deg, ${theme.bg}, ${theme.color}24)` }}>
                    <div className="absolute h-48 w-48 rounded-full" style={{ border: `1px solid ${theme.color}18` }} />
                    <div className="absolute h-32 w-32 rounded-full" style={{ border: `1px solid ${theme.color}12` }} />
                    <span className="relative text-7xl drop-shadow-sm">{theme.emoji}</span>
                    <span className="absolute left-3 top-3 rounded-lg px-2.5 py-1 text-[9px] font-extrabold" style={{ background: `${theme.color}18`, color: theme.color }}>INTERATIVO</span>
                  </div>
                  <div className="p-5 text-center">
                    <h3 className="text-[21px] font-extrabold" style={{ color: "#292641", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>{theme.title}</h3>
                    <p className="mt-2 text-[12px] leading-relaxed" style={{ color: "#77758A" }}>{theme.description}</p>

                    <div className="mt-5 grid grid-cols-3 gap-2">
                      {[
                        { value: total, label: "Perguntas" },
                        { value: "Imediata", label: "Correção" },
                        { value: "100%", label: "Educativo" },
                      ].map(item => (
                        <div key={item.label} className="rounded-xl px-1 py-3" style={{ background: "#F5F4FA", border: "1px solid #EBEAF1" }}>
                          <p className="text-[13px] font-extrabold" style={{ color: theme.color }}>{item.value}</p>
                          <p className="mt-0.5 text-[8px] font-bold" style={{ color: "#8D8A9D" }}>{item.label}</p>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={() => startQuiz(theme.title)}
                      className="mt-5 h-12 w-full rounded-xl text-[12px] font-extrabold text-white transition-all active:scale-[0.98]"
                      style={{ background: theme.color, boxShadow: `0 6px 18px ${theme.color}3D` }}
                    >
                      Começar quiz
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <div className="mt-4 rounded-xl p-3.5 flex items-start gap-3" style={{ background: "#EEEFFC", border: "1px solid #DADCF4" }}>
            <Sparkles className="h-4 w-4 shrink-0 mt-0.5" style={{ color: "#5C51BC" }} />
            <p className="text-[10px] leading-relaxed" style={{ color: "#655E91" }}>Cada resposta inclui uma explicação para ajudar você a aprender enquanto participa.</p>
          </div>
        </main>
      </div>
    );
  }

  if (phase === "result") {
    const percentage = Math.round((score / total) * 100);
    const resultColor = score >= 4 ? "#00A651" : score >= 3 ? "#F97316" : "#DC2626";
    return (
      <div className="flex flex-col min-h-screen" style={{ background: "#F4F5FA" }}>
        <Header title="Resultado do quiz" />
        <main className="flex-1 px-4 py-5 pb-10">
          <section className="bg-white rounded-xl p-5 text-center" style={{ border: "1px solid #E0E1EA", boxShadow: "0 8px 26px rgba(52,43,120,0.10)" }}>
            <div className="text-6xl mb-3">{score >= 4 ? "🏆" : score >= 3 ? "⭐" : "📚"}</div>
            <h2 className="text-[21px] font-extrabold" style={{ color: "#292641", fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>{score >= 4 ? "Excelente resultado!" : score >= 3 ? "Muito bem!" : "Continue aprendendo"}</h2>
            <p className="text-[11px] mt-1.5" style={{ color: "#817E91" }}>Você acertou {score} de {total} perguntas</p>

            <div className="relative w-28 h-28 mx-auto my-5">
              <svg className="w-28 h-28 -rotate-90" viewBox="0 0 120 120">
                <circle cx="60" cy="60" r="50" fill="none" stroke="#EFEEF4" strokeWidth="10" />
                <circle cx="60" cy="60" r="50" fill="none" stroke={resultColor} strokeWidth="10" strokeDasharray={`${(score / total) * 314} 314`} strokeLinecap="round" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center"><span className="text-[24px] font-extrabold" style={{ color: resultColor }}>{percentage}%</span></div>
            </div>

            <div className="grid grid-cols-5 gap-2 mb-5">
              {answers.map((correct, index) => (
                <div key={index} className="h-2 rounded-full" style={{ background: correct ? "#00A651" : "#DC2626" }} />
              ))}
            </div>

            {score >= 4 && (
              <div className="rounded-xl p-3.5 flex items-center gap-3 text-left mb-5" style={{ background: "#EFF6FF", border: "1px solid #D4E6FA" }}>
                <Award className="h-7 w-7 shrink-0" style={{ color: "#D97706" }} />
                <div><p className="text-[11px] font-extrabold" style={{ color: "#1E4E8C" }}>Certificado conquistado</p><p className="text-[9px] mt-0.5" style={{ color: "#6684AC" }}>{selectedTheme} · SSP/TO</p></div>
              </div>
            )}

            <div className="space-y-2.5">
              <button onClick={handleRestart} className="w-full h-12 rounded-xl text-[12px] font-extrabold text-white transition-all active:scale-[0.98]" style={{ background: "#5C51BC" }}>Tentar novamente</button>
              <button onClick={() => navigate("education")} className="w-full h-12 rounded-xl text-[12px] font-extrabold transition-all active:scale-[0.98]" style={{ background: "#F3F2F8", color: "#5F5A78", border: "1px solid #E2E0EA" }}>Explorar conteúdos</button>
            </div>
          </section>
        </main>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen" style={{ background: "#F4F5FA" }}>
      <Header title={selectedTheme} right={<span className="text-[10px] font-extrabold text-white">{currentQ + 1}/{total}</span>} />
      <div className="h-1" style={{ background: "#E7E5F0" }}><div className="h-full transition-all duration-300" style={{ width: `${progress}%`, background: "#5C51BC" }} /></div>

      <main className="flex-1 px-4 py-5 pb-8 flex flex-col">
        <section className="bg-white rounded-xl p-5 text-center mb-4" style={{ border: "1px solid #E0E1EA", boxShadow: "0 5px 18px rgba(52,43,120,0.07)" }}>
          <div className="w-16 h-16 rounded-xl flex items-center justify-center text-4xl mx-auto mb-4" style={{ background: question.bg }}>{question.emoji}</div>
          <p className="text-[15px] font-extrabold leading-relaxed" style={{ color: "#292641" }}>{question.question}</p>
        </section>

        <div className="space-y-2.5">
          {question.options.map((option, index) => {
            const isSelected = selected === index;
            const isCorrect = index === question.correct;
            let background = "#FFFFFF";
            let border = "#E1E3EA";
            let textColor = "#4E4B60";
            let markerBg = "#F2F1F6";
            let markerColor = "#868296";
            if (answered && isCorrect) { background = "#F0FDF4"; border = "#86D7A8"; textColor = "#15803D"; markerBg = "#00A651"; markerColor = "#FFFFFF"; }
            if (answered && isSelected && !isCorrect) { background = "#FEF2F2"; border = "#F2A4A4"; textColor = "#B91C1C"; markerBg = "#DC2626"; markerColor = "#FFFFFF"; }
            return (
              <button key={index} onClick={() => handleSelect(index)} className="w-full min-h-12 rounded-xl px-3 py-2.5 flex items-center gap-3 text-left transition-all active:scale-[0.99]" style={{ background, border: `1.5px solid ${border}` }}>
                <span className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-[11px] font-extrabold" style={{ background: markerBg, color: markerColor }}>
                  {answered && isCorrect ? <Check className="h-4 w-4" /> : answered && isSelected ? <X className="h-4 w-4" /> : String.fromCharCode(65 + index)}
                </span>
                <span className="text-[11px] font-bold leading-snug" style={{ color: textColor }}>{option}</span>
              </button>
            );
          })}
        </div>

        {answered && (
          <div className="mt-4 rounded-xl p-3.5" style={{ background: selected === question.correct ? "#F0FDF4" : "#FEF2F2", border: `1px solid ${selected === question.correct ? "#BBE5CC" : "#F5C2C2"}` }}>
            <p className="text-[11px] font-extrabold" style={{ color: selected === question.correct ? "#15803D" : "#B91C1C" }}>{selected === question.correct ? "Resposta correta" : "Resposta incorreta"}</p>
            <p className="text-[10px] leading-relaxed mt-1.5" style={{ color: "#667269" }}>{question.explanation}</p>
          </div>
        )}

        {answered && (
          <button onClick={handleNext} className="w-full h-12 rounded-xl mt-4 text-[12px] font-extrabold text-white transition-all active:scale-[0.98]" style={{ background: "#5C51BC", boxShadow: "0 5px 16px rgba(92,81,188,0.24)" }}>{currentQ < total - 1 ? "Próxima pergunta" : "Ver resultado"}</button>
        )}
      </main>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// FAVORITOS
// ═══════════════════════════════════════════════════════════════════════════

export function EduFavoritesScreen({ navigate, goBack }: NavProps) {
  const [tab, setTab] = useState("artigos");

  const tabs = [
    { id: "artigos",  label: "Artigos" },
    { id: "videos",   label: "Vídeos" },
    { id: "historico",label: "Histórico" },
  ];

  const savedArticles  = EDU_ARTICLES.slice(0, 3);
  const readHistory    = EDU_ARTICLES.slice(2, 6);

  return (
    <div className="flex flex-col min-h-screen" style={{ background: "#F0F4F8" }}>

      {/* Header gradiente igual ao da tela principal */}
      <div
        className="relative px-5 pt-12 pb-4 overflow-hidden"
        style={{ background: "linear-gradient(150deg, #002952 0%, #003D7A 45%, #0066CC 100%)" }}
      >
        <div className="absolute w-40 h-40 rounded-full opacity-[0.05]"
          style={{ background: "white", top: "-30px", right: "-20px" }} />

        <div className="flex items-center gap-3 mb-1">
          <button
            onClick={goBack}
            className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 active:scale-90"
            style={{ background: "rgba(255,255,255,0.14)" }}
          >
            <ArrowLeft className="h-5 w-5 text-white" />
          </button>
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <Star className="h-4 w-4 text-yellow-300" />
              <h1
                className="text-[20px] font-extrabold text-white leading-none"
                style={{ fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", letterSpacing: "-0.02em" }}
              >
                Meus Favoritos
              </h1>
            </div>
            <p className="text-[11px] mt-0.5" style={{ color: "rgba(255,255,255,0.55)" }}>
              {savedArticles.length} artigos salvos
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b border-gray-100 px-4">
        <div className="flex">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className="flex-1 py-3.5 text-[12px] font-bold transition-colors"
              style={{
                color: tab === t.id ? "#0066CC" : "#94A3B8",
                borderBottom: tab === t.id ? "2px solid #0066CC" : "2px solid transparent",
              }}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 px-4 pt-4 pb-8 overflow-y-auto space-y-3">
        {tab === "artigos" && savedArticles.length > 0 && savedArticles.map(a => (
          <button
            key={a.id}
            onClick={() => navigate("article", { article: a })}
            className="w-full flex items-start gap-3 bg-white rounded-xl p-4 text-left transition-all active:scale-[0.98]"
            style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}
          >
            <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl shrink-0" style={{ background: a.catBg }}>
              {a.emoji}
            </div>
            <div className="flex-1 min-w-0">
              <div className="inline-flex px-2 py-0.5 rounded-full text-[10px] font-semibold mb-1" style={{ background: a.catBg, color: a.catColor }}>
                {a.category}
              </div>
              <p className="text-sm font-bold text-gray-900 leading-snug mb-1">{a.title}</p>
              <div className="flex items-center gap-2 text-[11px] text-gray-400">
                <span className="flex items-center gap-1"><Clock className="h-2.5 w-2.5" />{a.readTime}</span>
                <span className="flex items-center gap-1"><Heart className="h-2.5 w-2.5" fill="currentColor" style={{ color: "#DC2626" }} />Salvo</span>
              </div>
            </div>
          </button>
        ))}

        {tab === "videos" && (
          <EmptyState
            icon={<Star className="h-8 w-8 text-gray-400" />}
            title="Nenhum vídeo salvo"
            description="Favoritar vídeos para acessá-los aqui facilmente."
            action={<Button onClick={() => navigate("edu-videos")} variant="outline" size="sm">Explorar vídeos</Button>}
          />
        )}

        {tab === "campanhas" && (
          <EmptyState
            icon={<Megaphone className="h-8 w-8 text-gray-400" />}
            title="Nenhuma campanha salva"
            description="Salve campanhas de seu interesse para não perder as datas."
            action={<Button onClick={() => navigate("campaigns")} variant="outline" size="sm">Ver campanhas</Button>}
          />
        )}

        {tab === "historico" && readHistory.map(a => (
          <button
            key={a.id}
            onClick={() => navigate("article", { article: a })}
            className="w-full flex items-start gap-3 bg-white rounded-xl p-4 text-left"
            style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}
          >
            <div className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl shrink-0" style={{ background: a.catBg }}>
              {a.emoji}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-gray-900 leading-snug mb-1">{a.title}</p>
              <div className="flex items-center gap-2 text-[11px] text-gray-400">
                <span className="flex items-center gap-1"><Clock className="h-2.5 w-2.5" />{a.date}</span>
                <span className="flex items-center gap-1"><Eye className="h-2.5 w-2.5" />Lido</span>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 text-gray-300 shrink-0 mt-1" />
          </button>
        ))}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
