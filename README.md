# 🧠 SEI — Seu Espaço Inteligente

> **IES — Inovando, Evoluindo Sempre**

Organize suas notas, estudos, PDFs, imagens, áudios, vídeos e links em um só lugar — com **busca inteligente**, **mapa visual de ideias**, **cores personalizáveis**, **plugins opcionais** e **assistente de IA**. Funciona direto no celular ou computador, **sem criar conta** e **100% offline**.

---

## 🚀 Começar a usar agora

👉 **[Abrir o SEI (v4.2.2.0)](https://ies-soluc.github.io/sei/)**

### 📲 Instalar na tela inicial do celular (funciona sem internet)
Depois de abrir o link acima pela primeira vez:

- **Android (Chrome):** toque no menu **⋮** (canto superior direito) → **Adicionar à tela inicial** ou **Instalar aplicativo**.
- **iPhone / iPad (Safari):** toque no botão **Compartilhar** → **Adicionar à Tela de Início**.

> 💡 **Prefere guardar o arquivo no aparelho?** Abra [`sei-offline.html`](./sei-offline.html) e toque no botão de download para ter a versão em arquivo único.

---

## ✨ O que você pode fazer no SEI

- **🏠 Espaços separados (Workspaces):** separe seus assuntos (*Estudos*, *Trabalho*, *Projetos*), cada um com suas próprias notas, arquivos e mapa de conexões.
- **📝 Notas conectadas:** escreva com formatação simples, checklists, tabelas, cartões visuais e ligue uma nota à outra digitando `[[Nome da nota]]`.
- **📂 Acervo de arquivos:** importe **PDFs**, **imagens**, **áudios**, **vídeos**, textos e **links (inclusive YouTube)** para ler, assistir ou ouvir mesmo sem internet.
- **🕸 Mapa visual (Grafo):** visualize como suas ideias e documentos se conectam e navegue com gestos de pinça no celular.
- **🎨 Aparência do seu jeito:** alterne entre modo claro/escuro e escolha a cor do sistema e das bordas em **⚙ Config** (cores prontas ou cor personalizada).
- **🧩 Plugins opcionais:** adicione ferramentas extras somente quando quiser, direto da pasta [`plugins/`](./plugins), todas organizadas sob o botão **🧩** no topo do aplicativo.
- **✨ Assistente de IA (opcional):** use o modo unificado **Seleção** (combinando Workspaces, Notas e Arquivos em seletor recolhível), o modo **Livre** ou o atalho **✨ IA** direto em cada nota.
- **🛡️ Privacidade total:** tudo fica salvo **apenas no seu aparelho**. Nenhum servidor nosso recebe suas notas, arquivos ou chaves.

---

## 🧩 Plugins (Extensões Opcionais)

Por padrão, o SEI vem leve e **não instala nenhum plugin automaticamente** — você escolhe o que quer ativar no seu espaço.

### Como instalar um plugin oficial
1. No SEI, toque em **⚙ Config → 🧩 Plugins**.
2. Em **🛒 Catálogo Oficial de Plugins**, toque em **🔄 Buscar plugins**.
3. O SEI consulta a pasta [`plugins/`](./plugins) deste repositório e exibe os plugins disponíveis.
4. Confira os selos de acesso exibidos em cada card, toque em **⬇ Instalar** e confirme as permissões no modal **🔒 Permissões do Plugin** (6 controles: *Notas, Acervo, Workspace, IA, Busca & Rerank e Armazenamento*).

Depois de instalado, o plugin fica salvo no seu dispositivo, funciona **100% offline** e fica acessível pelo menu **🧩** na barra superior.

### Plugins disponíveis
- **👾 AIPIM (`aipim.js`):** Mascote pixel art vivo com inteligência artificial
- **🔗 Auditor do Grafo & Auto-Links (`auditor-grafo.js`):** Audita a saúde do workspace (links quebrados, notas órfãs e vazias/curtas) e oferece Auto-Conectador [[Wikilinks]] na nota aberta (detecção offline de menções soltas + sugestões relacionadas via SEI.searchHybrid).
- **🧮 Calculadora & Conversor Pro (`calculadora-pro.js`):** Suíte completa offline em 6 abas: Científica (Ans/Memória/Histórico), Financeira (Juros, Price vs. SAC, Markup/Margem, VPL/TIR), Conversor (Urbano, Rural/Agro, Temp, Pressão, Dados, Potência), Datas/Prazos, Estatística e Proporções/Dosagem.
- **📅 Agenda, Hábitos & Editorial (`calendario-habitos.js`):** Hub temporal completo em 3 abas: Calendário mensal integrado às notas diárias e compromissos, Rastreador de Hábitos com streaks/resumo mensal e Estúdio Editorial multi-canal com pipeline de produção e roteiros via SEI.askAI.
- **🎓 Central de Estudos Pro (`central-estudos.js`):** Suíte completa de aprendizagem em 4 abas: Revisão Espaçada (1/3/7/15/30d), Flashcards (extração local + IA), Simulado/Quiz com envio de erros para revisão e Tutor Feynman (banca socrática multi-turno com SEI.askAI) sobre notas e PDFs do Acervo.
- **🔐 Cofre & Senhas (AES-256) (`cofre-cripto.js`):** Criptografe e descriptografe trechos sensíveis com AES-GCM 256-bit (Web Crypto nativo 100% offline), detecte blocos trancados na nota e gere senhas fortes ou frases-chave com cálculo de entropia no mesmo lugar.
- **📊 Planilhas & Gráficos (`editor-planilha.js`):** Suíte de dados offline em 2 abas: Planilha com fórmulas (=SOMA, =MEDIA, =MIN, =MAX, =CONT e operações entre células), importação de tabelas Markdown da nota ou CSV do Acervo, e Gerador de Gráficos Canvas (Barras, Linha, Pizza e Rosca) em PNG ou direto na nota.
- **🛠️ Ferramentas da Nota (`ferramentas-texto.js`):** Suíte unificada de edição em 5 abas: Localizar e Substituir, Limpador de Texto/PDF, Comparador Diff linha a linha, Sumário clicável da nota e Biblioteca de Modelos/Templates personalizados em SEI.storage.
- **📌 Central de Tarefas & Decisão (`kanban-tarefas.js`):** Suíte completa de execução em 5 abas: Inbox Global de checklists das notas (sincronização bidirecional), Quadro Kanban, Matriz de Eisenhower, Sprints com barra de progresso e Múltiplas Matrizes de Decisão ponderadas.
- **🧠 Estúdio de Diagramas (`mapa-mental.js`):** Suíte visual em 3 abas: Mapa Mental & Fluxograma interativo (pinça/zoom, setas, PNG e exportação em tópicos), Canvas Livre de Notas (cartões ligados a notas reais com abertura direta via SEI.openNote) e Linha do Tempo de marcos em HTML ou Markdown.
- **🔌 Mini-API Tester (`mini-api-tester.js`):** Cliente HTTP/REST local com coleções salvas em SEI.storage, variáveis de ambiente ({{BASE_URL}}, {{TOKEN}}), prévia da URL resolvida, headers, body JSON, visualizador formatado com status/latência, gerador de cURL e documentação automática em nota.
- **🤝 Mini-CRM Comercial (`mini-crm.js`):** CRM comercial 100% local em 4 abas: Funil de Vendas (Lead → Qualificado → Proposta → Negociação → Ganho/Perdido), Ficha de Contato com histórico de interações e dossiê em nota, Agenda de Follow-ups (atrasados/hoje), Métricas de conversão, CSV e redação de follow-up com SEI.askAI.
- **🏢 Mini-ERP Completo (`mini-erp.js`):** ERP local 100% offline em 6 abas integradas no mesmo banco: Cadastros (clientes/fornecedores/itens), Estoque com alertas de mínimo, Pedidos/OS com baixa automática e emissão de orçamento/recibo em nota, Controle de Horas/Serviços, Contratos & Recorrências (MRR) e Financeiro (Pagar/Receber + DRE mensal + Copiloto IA).
- **📽️ Modo Apresentação (Slides) (`modo-apresentacao.js`):** Transforma qualquer nota Markdown (separada por --- ou títulos ##) em apresentação de slides em tela cheia 100% offline, com navegação por teclado/toque, cronômetro de fala, visão geral em grade e ajuste de fonte.
- **🍅 Estúdio de Foco (`pomodoro.js`):** Suíte de concentração em 3 abas: Timer Pomodoro configurável, Estatísticas/Meta da nota e Modo Zen com Mixer Estéreo 100% offline de 12 sons realistas (Chuva, Trovões, Ondas, Lareira, Vento/Folhas, Noite/Grilos, Riacho, Trem Noturno, Cafeteria, Ruído Marrom, Binaural Alfa e Pad Generativo) + 6 Cenas Prontas.
- **📑 Sintetizador IA (Dossiês & Atas) (`sintetizador-ia.js`):** Suíte de síntese com IA em 2 abas: Pesquisador de Dossiês (cruza notas e PDFs/transcrições do Acervo via SEI.searchHybrid gerando nota com citações clicáveis) e Extrator de Atas & Ações (converte notas soltas ou transcrições em Decisões, Pendências - [ ], Responsáveis e Riscos).
- **🎙️ Voz — Ditado e Leitura (`voz-ditado-leitura.js`):** Dite texto direto na nota usando o microfone do navegador (SpeechRecognition) e ouça a nota aberta em voz alta (SpeechSynthesis) com velocidade, tom, seleção de voz e preferências salvas em SEI.storage.

### 🛠️ Quer criar seu próprio plugin (manualmente ou usando IA)?
Qualquer pessoa pode estender o SEI com um único arquivo `.js` sem instalar ferramentas extras:
- 📖 **Leia a especificação completa e templates:** [`plugins/GUIA_CRIAR_PLUGIN.md`](./plugins/GUIA_CRIAR_PLUGIN.md)
- 🤖 **Link direto (texto puro) para enviar a qualquer IA:** [https://raw.githubusercontent.com/IES-soluc/sei/main/plugins/GUIA_CRIAR_PLUGIN.md](https://raw.githubusercontent.com/IES-soluc/sei/main/plugins/GUIA_CRIAR_PLUGIN.md)

---

## 🔑 Como configurar a IA (Exemplos gratuitos: Groq e Jina)

O SEI funciona normalmente **sem nenhuma chave de API** para notas, arquivos, plugins, busca rápida e mapa visual. Se quiser ativar o **Chat com IA** e a **Busca por Significado**, você pode gerar suas chaves gratuitas em poucos minutos:

### 1. Chave da Groq (para Chat com IA e transcrição de áudio)
A **Groq** oferece um plano gratuito rápido para conversar com suas notas e arquivos:

1. Acesse **[console.groq.com/keys](https://console.groq.com/keys)** e entre com sua conta Google ou GitHub.
2. Toque em **Create API Key**, dê um nome (ex.: `SEI`) e confirme.
3. Copie a chave gerada (ela começa com `gsk_...`) — ela só aparece uma vez.
4. No **SEI**, toque em **⚙ Config → 🤖 IA & Perfis**:
   - Em **Provedor**, escolha **Groq**.
   - Cole sua chave em **API Key**.
   - Toque em **Testar** e depois em **💾 Salvar configurações**.

### 2. Chave da Jina AI (opcional — para Busca por Significado e Refinamento)
A **Jina** permite que o SEI encontre trechos pelo *significado* (mesmo sem palavras exatas) e melhore a precisão das respostas em PDFs longos:

1. Acesse **[jina.ai](https://jina.ai/)**, crie sua conta gratuita (ou faça login) e abra a área de **API / API Keys** no painel.
2. Copie a sua chave (ela começa com `jina_...`).
3. No **SEI**, toque em **⚙ Config → 🧠 Memória & Busca**:
   - Em **3. Embeddings (Busca Vetorial)**, marque **Ativar**, escolha **Jina AI** e cole a chave em **API Key Embed**.
   - *(Opcional)* Em **4. Rerank (Reordenação de Precisão)**, basta marcar **Ativar** — deixando o campo de chave vazio, ele usa automaticamente a mesma chave da Jina.
   - Toque em **Testar Embed** / **Testar Rerank** e depois em **💾 Salvar configurações**.

> 🔒 **Segurança & Backup Completo:** suas chaves ficam salvas **somente no seu dispositivo**. Ao usar **⬆ Backup**, você escolhe livremente se deseja incluir **plugins + banco de dados (`plugin_data`)**, **configurações** e **🔑 chaves de API** (opcional — desmarque caso vá compartilhar o arquivo).

---

## 📶 O que funciona offline?

- **Sem internet:** criar e editar notas, organizar workspaces, usar o mapa visual, usar plugins instalados, ler PDFs, ver imagens, ouvir áudios, assistir vídeos salvos, busca rápida e backups.
- **Com internet:** conversar com a IA, transcrever áudios/imagens, buscar novos plugins no catálogo, gerar vetores na Jina e importar textos de links da web.

---

## 💙 Agradecimentos e Contato

Obrigado por usar e apoiar o **SEI — Seu Espaço Inteligente**! Se tiver dúvidas, sugestões de novos plugins ou quiser relatar algum problema, fale direto com a gente:

- **WhatsApp:** [(73) 9 8256-7621](https://wa.me/5573982567621?text=Ol%C3%A1%2C%20vim%20pelo%20SEI%20v4.2.2.0%21)
- **E-mail:** [ies.soluc@gmail.com](mailto:ies.soluc@gmail.com)
- **Desenvolvido por:** **IES** — *Inovando, Evoluindo Sempre*

---

📄 Consulte os termos de uso em [`LICENSE`](./LICENSE).
