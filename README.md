# 🐾 Pet Seguro

<div align="center">

## Proteção animal e participação cidadã

**Aplicativo oficial da Secretaria da Segurança Pública do Estado do Tocantins — SSP/TO**

Um canal digital para registrar animais desaparecidos ou encontrados, encaminhar denúncias à Delegacia Virtual, localizar serviços de apoio e acessar conteúdos de educação e proteção animal.

</div>

---

## O aplicativo entre os serviços do cidadão

O Pet Seguro foi pensado para ocupar um espaço reconhecível na tela do celular: institucional, acessível e fácil de localizar em situações importantes.

| 📷<br>Fotos | 💬<br>Mensagens | 🗺️<br>Mapas |
|:---:|:---:|:---:|
| 🏦<br>Serviços | **🐾<br>Pet Seguro** | ⚙️<br>Ajustes |
| 📅<br>Agenda | ☎️<br>Contatos | 🌤️<br>Clima |

> A patinha usada no login representa cuidado, identificação e proteção. O azul institucional conecta o aplicativo à segurança pública do Tocantins.

---

## Prévia da experiência

```text
╭──────────────────────────────────╮
│  Pet Seguro                 🔔   │
│  Olá, cidadão 👋                  │
│                                  │
│  ┌────────────────────────────┐  │
│  │ Proteção animal no TO      │  │
│  │ Informação, apoio e ação   │  │
│  └────────────────────────────┘  │
│                                  │
│  🚨 Nova        🔎 Animal        │
│     denúncia       desaparecido  │
│                                  │
│  ✓ Animal       🩺 Rede de       │
│    encontrado     apoio          │
│                                  │
│  Animais recentes                │
│  ┌───────────┐  ┌───────────┐   │
│  │   FOTO    │  │   FOTO    │   │
│  │ Perdido   │  │ Encontrado│   │
│  └───────────┘  └───────────┘   │
│                                  │
│  Mapa   Registro   Início        │
│          Pets      Perfil        │
╰──────────────────────────────────╯
```

---

## Principais recursos

### 🚨 Denúncias

- Registro guiado de ocorrências.
- Envio de localização, descrição e evidências.
- Fluxo identificado dentro do aplicativo.
- Fluxo anônimo disponível sem login.
- Encaminhamento para a **Delegacia Virtual**.
- Avisos de emergência antes da seleção do tipo de ocorrência.

### 🔎 Animais desaparecidos e encontrados

- Perfis completos com foto, espécie, raça, sexo, porte e cor.
- Local e data do desaparecimento ou encontro.
- Informações de contato protegidas.
- Comparação de possíveis correspondências.
- Fixação de perfis importantes no topo das listas.
- Ordenação por data de registro, do mais recente para o mais antigo.
- Edição e remoção de registros pelo responsável.

### 🐾 Meus Pets

- Cadastro de animais vinculados ao usuário.
- Fotos, identificação, saúde e informações de proteção.
- Controle de vacinação, castração e microchip.
- Integração entre o cadastro pessoal e o alerta de desaparecimento.

### 🩺 Rede de Apoio

- Clínicas, hospitais veterinários, ONGs, abrigos e serviços especializados.
- Busca por nome, categoria ou bairro.
- Horários, endereço, mapa, contatos e serviços oferecidos.
- Cadastro de novos pontos sujeito à aprovação.

### 📣 Campanhas

- Ações de saúde, proteção, cidadania e educação.
- Data, local, descrição e informações importantes.
- Links externos para sites oficiais e artigos.
- Criação de campanhas sujeita à análise administrativa.

### 📚 Educação e utilidade pública

- Conteúdos de saúde, segurança e guarda responsável.
- Telefones úteis e contatos de emergência.
- Mapa de serviços e ocorrências.
- Notificações sobre registros e ações públicas.

---

## Navegação principal

| Aba | Finalidade |
|---|---|
| **Mapa** | Visualizar animais, serviços e pontos relevantes |
| **Registro** | Consultar e editar perfis de animais registrados |
| **Início** | Acessar ações rápidas, carrossel informativo e animais recentes |
| **Pets** | Gerenciar os animais vinculados ao usuário |
| **Perfil** | Conta, preferências, notificações, ajuda e informações do aplicativo |

---

## Identidade visual

| Uso | Cor |
|---|---|
| Azul institucional | `#0066CC` |
| Verde de apoio e sucesso | `#00A651` |
| Vermelho para denúncias | `#DC2626` |
| Laranja para emergência e desaparecimento | `#F97316` |

O projeto segue princípios do **Material Design 3** e busca atender aos critérios de contraste e legibilidade da **WCAG AA**.

---

## Estrutura do projeto

```text
src/
├── app/
│   ├── App.tsx
│   ├── shared.tsx
│   ├── components/
│   └── screens/
│       ├── AddNetworkScreen.tsx
│       ├── AnimalScreens.tsx
│       ├── CampaignFlowScreens.tsx
│       ├── ComplaintScreens.tsx
│       ├── EducationScreens.tsx
│       └── PreAuthScreens.tsx
├── imports/
│   └── imagens utilizadas pelo aplicativo
└── styles/
    ├── fonts.css
    ├── index.css
    └── theme.css
```

---

## Tecnologias

- React 18
- TypeScript
- Tailwind CSS
- Lucide React
- Radix UI
- Motion
- Vite

---

## Ambiente de desenvolvimento

O projeto foi desenvolvido para execução e visualização no **Figma Make**. As imagens são importadas como módulos ES para que sejam processadas corretamente durante a compilação.

Para validar o componente principal:

```bash
pnpm exec vite build --ssr src/app/App.tsx --outDir /tmp/pet-build --emptyOutDir
```

---

<div align="center">

### 🐾 Pet Seguro

**Segurança pública, cuidado animal e cidadania no mesmo aplicativo.**

Secretaria da Segurança Pública do Estado do Tocantins

</div>
