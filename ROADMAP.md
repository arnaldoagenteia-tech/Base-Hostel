# 🗺️ ROADMAP DE PRODUTO & ENGENHARIA — BASE HOSTEL

> **Visão do Produto:** Construir a entrada digital de alta conversão oficial do **BASE HOSTEL** (Belém - PA), focada em fotografia autêntica, experiência humana, suporte via Concierge IA e encaminhamento seguro para o motor oficial de reservas (HQBeds).

---

## 📊 RESUMO DE FASES & STATUS

| Fase | Escopo Principal | Prioridade | Status |
|---|---|---|---|
| **Fase 1** | Descoberta, Conteúdo Real & Identidade Visual | Alta | 🟢 Concluída |
| **Fase 2** | Design System, UI Components & Mobile First | Alta | 🟢 Concluída |
| **Fase 3** | Frontend SPA & Publicação Netlify com Edge Functions | Alta | 🟢 Concluída |
| **Fase 4** | Ativação do Concierge IA (Gemini) & Canal WhatsApp | P1 | 🟡 Próxima |
| **Fase 5** | SEO Local, Otimização de Imagens (WebP) & Performance | P2 | ⚪ Planejada |
| **Fase 6** | Analytics (GA4/GTM/Pixel) & Rastreamento de Conversão | P2 | ⚪ Planejada |
| **Fase 7** | Prova Social (Avaliações Reais), Parâmetros HQBeds & QA | P3 | ⚪ Planejada |

---

## 🎯 DETALHAMENTO DAS FASES

```mermaid
gantt
    title Cronograma Estratégico — Base Hostel
    dateFormat  YYYY-MM-DD
    section Fundação
    Fase 1 - Conteúdo & Identidade     :done, f1, 2026-09-20, 2026-09-24
    Fase 2 - Design System & UI        :done, f2, 2026-09-24, 2026-09-26
    Fase 3 - Deploy Netlify Edge       :done, f3, 2026-09-26, 2026-09-26
    section Próximos Passos
    Fase 4 - IA Concierge & WhatsApp   :active, f4, 2026-09-27, 2026-09-30
    Fase 5 - SEO & Performance WebP    :f5, 2026-10-01, 2026-10-05
    Fase 6 - Analytics & Conversão     :f6, 2026-10-06, 2026-10-10
    Fase 7 - Prova Social & QA         :f7, 2026-10-11, 2026-10-15
```

---

### 🟢 FASE 1: Conteúdo Oficial & Identidade Visual *(Entregue)*
- [x] Levantamento das informações reais do Base Hostel (Belém - PA).
- [x] Confirmação do casarão restaurado na **Rua Gama Abreu, 138 - Batista Campos**.
- [x] Confirmação de comodidades (Ar-condicionado em todas as suítes/dormitórios, Wi-Fi gratuito, Café da manhã, Cozinha social).
- [x] Categorias reais de acomodação (Dormitório Misto, Feminino, Privativo e Familiar).
- [x] Definição da paleta de design tokens integrada à identidade visual do HQBeds.

---

### 🟢 FASE 2: Design System & UX Mobile First *(Entregue)*
- [x] Header com efeito dinâmico de scroll e navegação mobile responsiva.
- [x] Hero fotográfico em tela cheia com tipografia editorial.
- [x] Booking Bar integrada à hierarquia visual da Landing.
- [x] Grid de acomodações com características reais e botões de verificação de disponibilidade.
- [x] Seção de localização com Google Maps interativo embutido e badges de proximidade (Theatro da Paz, Docas, Ver-o-Peso, Basílica).
- [x] FAQ interativo com accordion.
- [x] Rodapé estruturado com links de contato direto (`tel:` e `mailto:`).

---

### 🟢 FASE 3: Engenharia Frontend & Netlify Serverless *(Entregue)*
- [x] Configuração do Vite 8 + React 19 + TailwindCSS.
- [x] Empacotamento de assets fotográficos no pipeline de build.
- [x] Criação de Netlify Serverless Function para o chat `/api/chat` (`netlify/functions/chat.ts`).
- [x] Configuração de SPA routing e redirects no `netlify.toml` e `public/_redirects`.
- [x] CI/CD automático conectado ao repositório GitHub `arnaldoagenteia-tech/Base-Hostel`.
- [x] Publicação em produção com SSL/TLS ativo em `https://basehostel.netlify.app/`.

---

### 🟡 FASE 4: Ativação da IA & Canal Direto de Conversão *(Prioridade P1)*
> **Objetivo:** Transformar dúvidas em reservas diretas de forma instantânea.

- [ ] **Configuração da `GEMINI_API_KEY` na Netlify:**
  - Cadastrar variável de ambiente no painel de produção da Netlify.
  - Testar respostas dinâmicas em tempo real do modelo Gemini com o `SYSTEM_INSTRUCTION` de Belém.
- [x] **Botão Flutuante de WhatsApp:**
  - Criado componente flutuante responsivo com link oficial `https://wa.me/5591985507873` e mensagem contextualizada.
  - Atualizado link direto de WhatsApp no rodapé.
- [ ] **Políticas de Proteção da IA:**
  - Garantir que o bot sempre encaminhe para o link oficial do HQBeds para orçamentos e disponibilidade.

---

### ⚪ FASE 5: SEO Local, Performance & Acessibilidade *(Prioridade P2)*
> **Objetivo:** Garantir nota máxima no Google PageSpeed e indexação prioritária em Belém.

- [ ] **SEO & Metadata Técnica:**
  - Ajustar `<html lang="pt-BR">` no `index.html`.
  - Criar e publicar `favicon.ico` e `apple-touch-icon.png` na pasta `public/`.
  - Criar `sitemap.xml` e `robots.txt`.
  - Implementar JSON-LD estruturado Schema.org (`LodgingBusiness` / `Hostel`).
- [ ] **Otimização de Mídia:**
  - Converter imagens JPEG (~3.6 MB) para formato WebP/AVIF com compressão visual sem perda (~500 KB total).
  - Implementar atributos `loading="lazy"` e `fetchpriority="high"` no Hero.

---

### ⚪ FASE 6: Analytics & Rastreamento de Conversão *(Prioridade P2)*
> **Objetivo:** Medir a jornada e preparar o site para receber tráfego e campanhas pagas.

- [ ] **Implementação de GA4 / Google Tag Manager:**
  - Configurar contêiner leve de tags.
- [ ] **Eventos de Conversão Personalizados:**
  - `click_reservar_header`
  - `click_reservar_booking_bar`
  - `click_reservar_acomodacao`
  - `click_whatsapp`
  - `open_concierge_chat`
  - `click_abrir_maps`

---

### ⚪ FASE 7: Prova Social, Integração Avançada HQBeds & QA *(Prioridade P3)*
> **Objetivo:** Refinamento final e validação contínua.

- [ ] **Prova Social Real:**
  - Adicionar depoimentos e notas reais importadas de plataformas oficiais (Google Reviews / Booking / Hostelworld).
- [ ] **Pré-preenchimento HQBeds (Opcional/Se Suportado):**
  - Investigar e comprovar se a engine do HQBeds aceita parâmetros na URL (ex: `?checkin=YYYY-MM-DD&checkout=YYYY-MM-DD&adults=N`).
  - Se comprovado, conectar os campos da Booking Bar à URL de saída.
- [ ] **Testes de Acessibilidade (WCAG 2.1 AA):**
  - Validação de contrastes, navegação total por teclado e leitor de tela.

---

## 🛡️ DIRETRIZES TÉCNICAS PERMANENTES

1. **Integridade de Dados:** Nunca exibir preços ou disponibilidades inventadas. A fonte da verdade transacional é sempre o motor oficial HQBeds.
2. **Segurança de Segredos:** A chave `GEMINI_API_KEY` deve residir exclusivamente nas funções serverless e variáveis de ambiente da nuvem, nunca no bundle cliente.
3. **Estética Autêntica:** Preservar a identidade humana, fotográfica e editorial do casarão histórico de Belém.
