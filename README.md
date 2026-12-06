# 🧠 SEI — Seu Espaço Inteligente

> **IES — Inovando, Evoluindo Sempre**

Organize suas notas, estudos, PDFs, imagens, áudios, vídeos e links em um só lugar — com **busca inteligente**, **mapa visual de ideias**, **cores personalizáveis**, **plugins opcionais** e **assistente de IA**. Funciona direto no celular ou computador, **sem criar conta** e **100% offline**.

---

## 🚀 Começar a usar agora

👉 **[Abrir o SEI (v4.2.0.9)](https://ies-soluc.github.io/sei/)**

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
4. Toque em **⬇ Instalar** no plugin desejado.

Depois de instalado, o plugin fica salvo no seu dispositivo, funciona **100% offline** e fica acessível pelo menu **🧩** na barra superior.

### Plugins disponíveis
- **👾 AIPIM (`aipim.js`):** Mascote pixel art vivo com inteligência artificial
- **⏱️ Controle de Horas (`apontamento-horas.js`):** Cronômetro por projeto ou cliente com cálculo automático por valor/hora, histórico persistido em SEI.storage e exportação em tabela pronta para faturamento/orçamento.
- **🔗 Auditor do Grafo (`auditor-grafo.js`):** Varre o workspace para encontrar links quebrados ([[fantasmas]]), notas órfãs e vazias, abrindo qualquer nota em 1 toque (SEI.openNote) ou criando notas faltantes.
- **🧮 Calculadora Científica (`calculadora-cientifica.js`):** Calculadora científica completa (DEG/RAD, trigonometria, log, potências, fatorial, histórico e botão para inserir o resultado direto na nota).
- **💰 Financeira e Conversor (`calculadora-financeira.js`):** Juros compostos, parcelamento (Tabela Price), regra de três/porcentagem e conversor de medidas (incluindo hectares, alqueires e arrobas) com layout responsivo mobile e inserção na nota.
- **📅 Calendário e Hábitos (`calendario-habitos.js`):** Calendário mensal integrado às notas diárias (abre ou cria YYYY-MM-DD via SEI.openNote), rastreador de hábitos com streak salvo em SEI.storage e resumo mensal.
- **🔐 Cofre Cripto (AES-256) (`cofre-cripto.js`):** Criptografe e descriptografe trechos sensíveis com senha usando AES-GCM 256-bit (Web Crypto nativo 100% offline) e detecte blocos trancados direto da nota aberta.
- **🔀 Comparador de Textos (`comparador-diff.js`):** Compara duas notas do SEI (ou nota atual vs. texto colado) linha por linha, destacando adições e remoções e exportando o relatório em Markdown.
- **🎨 Editor de Imagem (Paint) (`editor-imagem.js`):** Desenho livre offline com pincel, borracha, formas, texto, abrir imagem do aparelho, desfazer, baixar PNG e inserir leve (WebP/JPEG) na nota.
- **📊 Editor de Planilha (`editor-planilha.js`):** Planilha offline com fórmulas (=SOMA, =MEDIA, =MIN, =MAX, =CONT, operações entre células), importar/exportar CSV e inserir como tabela Markdown na nota.
- **⏱️ Estatísticas e Foco (`estatisticas-foco.js`):** Painel com tempo estimado de leitura, palavras, caracteres, tarefas pendentes/concluídas, top palavras, meta de palavras e modo foco sem distrações.
- **🖨️ Exportar PDF e Impressão (`exportar-pdf.js`):** Formata a nota atual em layout de documento limpo (fonte, margens, cabeçalho e tabelas bem ajustadas) para salvar como PDF, imprimir ou baixar em HTML.
- **🃏 Flashcards Automáticos (`flashcards.js`):** Extrai flashcards (P:/R: ou Pergunta :: Resposta) da nota aberta e gera novos cartões via SEI.askAI salvando em uma nova nota com SEI.createNote.
- **💳 Fluxo de Caixa (`fluxo-caixa.js`):** Controle pessoal de entradas e saídas por mês e categoria salvo em SEI.storage, com resumo por categoria e exportação em tabela Markdown pronta para o Gerador de Gráficos.
- **📊 Gerador de Gráficos (`gerador-graficos.js`):** Cria gráficos de Barras, Linha ou Pizza/Rosca 100% offline em Canvas (importando tabelas Markdown da nota aberta ou digitando dados) para baixar PNG ou inserir na nota.
- **🔑 Gerador de Senhas (`gerador-senhas.js`):** Gera senhas fortes e frases-chave memoráveis 100% offline usando crypto.getRandomValues, com cálculo real de entropia (bits) e cópia rápida.
- **📌 Quadro Kanban (`kanban-tarefas.js`):** Quadro Kanban visual (A Fazer / Fazendo / Feito) com sincronização bidirecional de checklists nas notas (SEI.updateNote), abertura direta (SEI.openNote) e persistência em SEI.storage.
- **🧹 Limpador de Texto (`limpador-texto.js`):** Corrige quebras de linha de PDFs, remove espaços/linhas duplicadas, converte maiúsculas/minúsculas, extrai links/e-mails/telefones e aplica direto na nota aberta.
- **⏳ Linha do Tempo (Timeline) (`linha-do-tempo.js`):** Monte cronologias visuais com datas, marcos editáveis e status (concluído, em andamento, planejado), com prévia limpa e inserção em HTML ou Markdown.
- **🔎 Localizar e Substituir (`localizar-substituir.js`):** Busca palavras ou frases na nota atual (ignorando maiúsculas/acentos ou palavra exata), navega entre ocorrências e substitui uma a uma ou todas de uma vez.
- **🗺️ Mapa Mental e Fluxograma (`mapa-mental.js`):** Crie mapas mentais e fluxogramas com zoom por pinça (2 dedos), arraste livre do fundo, tela cheia, setas, PNG e exportação em imagem ou tópicos na nota.
- **⚖️ Matriz de Decisão (`matriz-decisao.js`):** Compare opções com critérios ponderados (peso 1 a 5), calcule o ranking automático offline e exporte a tabela de decisão em Markdown para sua nota.
- **🗂️ Matriz de Eisenhower (`matriz-eisenhower.js`):** Priorize tarefas (das notas ou próprias) nos 4 quadrantes, conclua checkboxes direto nas notas (SEI.updateNote), abra a nota original (SEI.openNote) e salve em SEI.storage.
- **📋 Modelos de Notas (`modelos-notas.js`):** Biblioteca de templates prontos (Reunião, Estudo, Projeto, Diário) e modelos personalizados salvos localmente para inserir na nota em 1 toque.
- **🧾 Orçamento e Recibo (`orcamento-recibo.js`):** Monte orçamentos ou recibos de pagamento com itens, quantidades, desconto e dados do emissor salvos localmente, prontos para inserir na nota ou exportar em PDF.
- **🍅 Timer Pomodoro (`pomodoro.js`):** Cronômetro Pomodoro configurável (foco e pausa) com alerta sonoro offline, zerar contador de ciclos e timestamp completo (data e hora) na nota.
- **📱 QR Code Offline (`qrcode-offline.js`):** Gera QR Codes 100% offline (sem internet) para links, textos, redes Wi-Fi ou WhatsApp, com download em PNG e inserção direta na nota.
- **📚 Referências ABNT (`referencias-abnt.js`):** Gera referências bibliográficas (ABNT NBR 6023) e citações no texto (NBR 10520) para livros, artigos, sites e TCCs, mantendo biblioteca ordenada em A–Z.
- **🧠 Revisão Espaçada (`revisao-espacada.js`):** Agenda revisões de notas nos ciclos 1, 3, 7, 15 e 30 dias em SEI.storage, lista o que vence hoje e abre cada nota em 1 toque (SEI.openNote).
- **👾 AIPIM — Assistente Inteligente Pixelado Mascote (`sei-pet-ia.js`):** AIPIM (Assistente Inteligente Pixelado Mascote): seu companheiro vivo em pixel art no SEI, com humor dinâmico, personalidade, habilidades, reações táteis e sonoras, loja completa, 34 jogos (procedurais, banco IA 5 dias e 9 jogos de IA com setup) e mente cognitiva integrada às suas notas.
- **📝 Simulado e Quiz (`simulado-quiz.js`):** Cria simulados de múltipla escolha a partir da nota aberta (formato manual ou gerado via SEI.askAI), corrige na hora e registra desempenho.
- **📑 Sumário da Nota (`sumario-nota.js`):** Lista todos os títulos (#, ##, ###) da nota aberta para navegar com 1 toque (em leitura ou edição) e inserir um índice estruturado na nota.
- **🎙️ Voz — Ditado e Leitura (`voz-ditado-leitura.js`):** Dite texto direto na nota usando o microfone do navegador e ouça a nota atual em voz alta com controle de velocidade e seleção de voz.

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

> 🔒 **Segurança:** suas chaves ficam salvas **somente no seu dispositivo** e nunca são incluídas nos arquivos de backup `.json`.

---

## 📶 O que funciona offline?

- **Sem internet:** criar e editar notas, organizar workspaces, usar o mapa visual, usar plugins instalados, ler PDFs, ver imagens, ouvir áudios, assistir vídeos salvos, busca rápida e backups.
- **Com internet:** conversar com a IA, transcrever áudios/imagens, buscar novos plugins no catálogo, gerar vetores na Jina e importar textos de links da web.

---

## 💙 Agradecimentos e Contato

Obrigado por usar e apoiar o **SEI — Seu Espaço Inteligente**! Se tiver dúvidas, sugestões de novos plugins ou quiser relatar algum problema, fale direto com a gente:

- **WhatsApp:** [(73) 9 8256-7621](https://wa.me/5573982567621?text=Ol%C3%A1%2C%20vim%20pelo%20SEI%20v4.2.0.9%21)
- **E-mail:** [ies.soluc@gmail.com](mailto:ies.soluc@gmail.com)
- **Desenvolvido por:** **IES** — *Inovando, Evoluindo Sempre*

---

📄 Consulte os termos de uso em [`LICENSE`](./LICENSE).
