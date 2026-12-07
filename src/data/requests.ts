import { AlertTriangle, Check, FileText, Search } from 'lucide-react-native';
import { MOCK_FOUND, MOCK_LOST, AnimalRecord } from './animals';

// Registros do usuário (porta de MOCK_REQUESTS e configs do protótipo).

export interface RequestRecord {
  id: string;
  type: string;
  title: string;
  location: string;
  date: string;
  status: string;
  animal?: AnimalRecord;
}

export const MOCK_REQUESTS: RequestRecord[] = [
  { id: '2298', type: 'Desaparecido', title: 'Rex — Labrador amarelo', location: 'Quadra 304 Sul', date: '18/06/2026', status: 'lost', animal: MOCK_LOST[0] },
  { id: '2295', type: 'Encontrado', title: 'Gata laranja sem coleira', location: 'Jardim Taquari', date: '17/06/2026', status: 'found', animal: MOCK_FOUND[0] },
  { id: '2188', type: 'Desaparecido', title: 'Mia — Gata persa branca', location: 'Plano Diretor N.', date: '14/06/2026', status: 'lost', animal: MOCK_LOST[1] },
  { id: '2180', type: 'Encontrado', title: 'Cachorro caramelo, sem coleira', location: 'Palmas Sul Q406', date: '12/06/2026', status: 'resolved', animal: MOCK_FOUND[1] },
];

export const TYPE_TIMELINES: Record<string, string[]> = {
  'Denúncia': ['Recebida', 'Em Análise', 'Em Atendimento', 'Fiscalização', 'Finalizada'],
  'Desaparecido': ['Registrado', 'Em Busca', 'Localizado'],
  'Encontrado': ['Registrado', 'Em Análise', 'Resolvido'],
};

export const REQUEST_TYPE_CONFIG: Record<string, { Icon: typeof Search; color: string; bg: string; iconBg: string }> = {
  'Denúncia': { Icon: AlertTriangle, color: '#DC2626', bg: '#FEF2F2', iconBg: '#DC2626' },
  'Desaparecido': { Icon: Search, color: '#F97316', bg: '#FFF7ED', iconBg: '#F97316' },
  'Encontrado': { Icon: Check, color: '#00A651', bg: '#DCFCE7', iconBg: '#00A651' },
};

export const DEFAULT_TYPE_CONFIG = { Icon: FileText, color: '#64748B', bg: '#F1F5F9', iconBg: '#94A3B8' };

export const REQUEST_STATUS_CONFIG: Record<string, { label: string; color: string; bg: string; description: string }> = {
  open: { label: 'Recebida', color: '#2563EB', bg: '#EFF6FF', description: 'O registro foi recebido e está disponível para consulta.' },
  analysis: { label: 'Em análise', color: '#B45309', bg: '#FFFBEB', description: 'As informações enviadas estão sendo verificadas pela equipe responsável.' },
  attending: { label: 'Em atendimento', color: '#0369A1', bg: '#F0F9FF', description: 'Uma equipe foi designada para atender este registro.' },
  resolved: { label: 'Resolvido', color: '#15803D', bg: '#F0FDF4', description: 'O registro foi concluído e as providências necessárias foram adotadas.' },
  closed: { label: 'Encerrada', color: '#475569', bg: '#F1F5F9', description: 'O registro foi encerrado após a avaliação da equipe.' },
  lost: { label: 'Em busca', color: '#C2410C', bg: '#FFF7ED', description: 'O alerta permanece ativo e visível para a comunidade.' },
  found: { label: 'Localizado', color: '#15803D', bg: '#F0FDF4', description: 'O animal foi localizado e o reencontro está sendo confirmado.' },
};

export const REQUEST_TYPE_DETAIL: Record<string, { gradient: [string, string]; Icon: typeof Search; summary: string; guidance: string }> = {
  'Denúncia': {
    gradient: ['#7F1D1D', '#DC2626'],
    Icon: AlertTriangle,
    summary: 'Denúncia encaminhada à rede de proteção animal para verificação das informações e adoção das providências cabíveis.',
    guidance: 'Se houver risco imediato para pessoas ou animais, entre em contato com o serviço de emergência.',
  },
  'Desaparecido': {
    gradient: ['#9A3412', '#F97316'],
    Icon: Search,
    summary: 'Alerta de desaparecimento publicado para ampliar o alcance da busca na região informada.',
    guidance: 'Mantenha seus dados de contato atualizados e registre qualquer nova informação sobre o animal.',
  },
  'Encontrado': {
    gradient: ['#14532D', '#00A651'],
    Icon: Check,
    summary: 'Registro de animal encontrado disponível para cruzamento com cadastros de animais desaparecidos.',
    guidance: 'Antes da entrega, confirme características particulares que somente o tutor responsável conheça.',
  },
};
