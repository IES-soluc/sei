# 🧩 Guia Oficial de Criação de Plugins — SEI (v4.2.0.7)

> **Para desenvolvedores e IAs:** este documento contém toda a especificação técnica necessária para criar um plugin 100% funcional, offline e visualmente integrado ao **SEI — Seu Espaço Inteligente** (*IES — Inovando, Evoluindo Sempre*).

---

## 🤖 Uso rápido com qualquer IA (Gemini, ChatGPT, Claude, etc.)

Se você quer que uma IA crie um plugin para você:
1. Copie **todo o conteúdo deste arquivo** (ou envie o link direto: `https://raw.githubusercontent.com/IES-soluc/sei/main/plugins/GUIA_CRIAR_PLUGIN.md`).
2. Cole no chat da IA junto com o comando abaixo:

```text
Leia esta especificação oficial de plugins do SEI e crie um plugin completo em um único arquivo .js pronto para instalar.
Plugin desejado: [DESCREVA AQUI O QUE VOCÊ QUER — ex.: Gerador de resumo em nova nota usando SEI.askAI e SEI.createNote]
Regras obrigatórias: respeitar a API window.SEI, usar as variáveis CSS do SEI, funcionar 100% offline sem bibliotecas externas (exceto quando o usuário acionar SEI.askAI), limpar tudo em SEI.onCleanup() e não usar regex lookbehind.
```

3. No **SEI**, abra **⚙ Config → 🧩 Plugins**, cole o código gerado (ou importe o arquivo `.js`) e toque em **＋ Instalar**.

---

## 1. Como um plugin funciona no SEI

- **Formato:** 1 único arquivo JavaScript puro (`.js`), sem `import`/`export`, sem bundler e sem dependências externas.
- **Execução:** o SEI executa o código via `new Function('SEI', codigo)`, passando o objeto `SEI` (também acessível como `window.SEI`).
- **Isolamento:** erros de execução são capturados pelo motor do SEI sem derrubar o aplicativo.
- **Offline:** depois de instalado, o código fica salvo no banco local (*IndexedDB*) e funciona 100% sem internet (recursos que chamam API externa de IA requerem conexão e chave configurada em **⚙ Config → 🤖 IA & Perfis**).
- **Menu único no topo:** todo plugin que registra uma ferramenta via `SEI.addToolButton()` aparece automaticamente agrupado dentro do botão **🧩** na barra superior do app — nunca polui a barra de título.

### Cabeçalho de metadados (opcional localmente, obrigatório para o catálogo oficial)

```javascript
// @nome: Nome Visível do Plugin
// @versao: 1.0
// @icone: 🛠️
// @categoria: Produtividade
// @descricao: Resumo curto (1 frase) do que o plugin faz.
```

---

## 2. Contrato Completo da API `SEI` (`window.SEI`)

| Método / Propriedade | Assinatura | O que faz |
| :--- | :--- | :--- |
| `SEI.version` | `string` | Retorna a versão atual do aplicativo (ex.: `"v4.2.0.7"`). |
| `SEI.createNote(opts)` | `async ({ title, content, tags, workspace, workspaceId, favorite, open }) => Note` | Cria e salva uma nova nota no banco local. Se `open: true`, já abre a nota no editor. |
| `SEI.openNote(id, opts?)` | `async (id: string, opts?: { edit, checkDirty, closeMenu }) => Note \| null` | Abre uma nota ativa existente pelo `id` (trocando de workspace se necessário). |
| `SEI.updateNote(id, patch)` | `async (id: string, patch: { title?, content?, append?, favorite?, indexarEmbed?, silent? }) => Note \| null` | Atualiza uma nota existente no IndexedDB, reindexa chunks/links e sincroniza o editor se ela estiver aberta. |
| `SEI.storage` | `{ get, set, del, list, clear, scope(prefix) }` | Armazenamento assíncrono dedicado no IndexedDB (`plugin_data`), ideal para dados estruturados ou grandes sem limite de `localStorage`. |
| `SEI.askAI(prompt, opts?)` | `async (prompt: string, opts?: { system, model, provider, temperature }) => string` | Envia um prompt para a IA usando o perfil configurado em **⚙ Config → 🤖 IA & Perfis** e retorna o texto da resposta. |
| `SEI.listNotes(opts?)` | `({ workspace, workspaceId }?) => Note[]` | Lista as notas ativas (não enviadas para a lixeira) do workspace indicado ou de todos os workspaces. |
| `SEI.searchNotes(termo, opts?)` | `(termo: string, opts?: { workspace, workspaceId }) => Note[]` | Filtra notas ativas por correspondência em título, conteúdo ou `#tags`. |
| `SEI.listWorkspaces()` | `() => Workspace[]` | Retorna a lista de workspaces existentes (`{ id, name, createdAt }`). |
| `SEI.addToolButton(opts)` | `{ id, icon, label, title, onClick }` | Adiciona um item clicável ao menu **🧩** da barra superior. Use `id` único (ex.: `'meu-timer'`), `icon` (emoji) e `label` curto. |
| `SEI.insertInNote(texto)` | `(texto: string) => boolean` | Abre a nota atual em modo edição e insere `texto` na posição do cursor, marcando a nota como pendente de salvamento. |
| `SEI.on(evento, fn)` | `(evento: string, fn: Function) => void` | Escuta eventos do ciclo de vida do SEI (lista abaixo). |
| `SEI.registerQuickAction(label, promptText)` | `(label: string, promptText: string) => void` | Adiciona um botão de ação rápida (`🧩 label`) na barra do **Chat IA** que envia `promptText` automaticamente. |
| `SEI.registerPreviewTransform(fn)` | `((html: string) => string) => void` | Transforma o HTML gerado na visualização (*Preview*) da nota. Deve sempre retornar uma `string` HTML válida. |
| `SEI.getCurrentNote()` | `() => Note \| undefined` | Retorna a nota atualmente aberta (`{ id, title, content, workspaceId, tags, favorite, updatedAt }`). |
| `SEI.getWorkspace()` | `() => Workspace \| undefined` | Retorna o workspace ativo (`{ id, name, createdAt }`). |
| `SEI.notify(msg)` | `(msg: string) => void` | Exibe uma mensagem curta na barra de status do SEI. |
| `SEI.onCleanup(fn)` | `(fn: Function) => void` | **Obrigatório para plugins com UI/eventos:** executa `fn()` ao desativar, remover ou recarregar plugins. |

### Eventos disponíveis em `SEI.on(evento, fn)`

- `'onNoteSave'`: disparado após salvar uma nota. Recebe `nota`.
- `'onNoteOpen'`: disparado ao abrir uma nota. Recebe `nota`.
- `'onWorkspaceChange'`: disparado ao trocar de workspace. Recebe `workspace`.

---

## 3. Regras de Ouro (Ciclo de Vida, Segurança e Mobile)

1. **Envolva todo o código em uma IIFE estrita:** `(function () { 'use strict'; ... })();` para não vazar variáveis globais.
2. **Limpeza obrigatória (`SEI.onCleanup`):**
   - Adicione a classe `sei-plg-ui` em qualquer modal ou elemento raiz inserido no `document.body`.
   - Dentro de `SEI.onCleanup(...)`, remova listeners (`document.removeEventListener`), intervalos (`clearInterval`), modais e tags `<style>` criadas pelo plugin.
   - Antes de criar um modal ou `<style>`, verifique pelo `id` e remova versões anteriores (evita duplicação em recargas).
3. **Respeite o uso de `SEI.askAI` e `SEI.createNote`:**
   - Chame `SEI.askAI()` apenas em resposta a uma ação explícita do usuário (nunca em loops ou automaticamente ao abrir notas), e trate erros com `try/catch` exibindo `SEI.notify(...)`.
   - Evite criar notas em loops automáticos sem confirmação do usuário para não poluir o banco local.
4. **Compatibilidade com WebViews móveis:**
   - **Nunca** use regex *lookbehind* (`(?<=` ou `(?<!`), pois falha em navegadores móveis antigos.
   - Prefira modais centralizados com `max-width: 380px` e botões com área de toque confortável (`padding: 8px+`).
5. **Persistência de dados do plugin:** prefira `SEI.storage.scope('meu-plugin:')` (assíncrono, salvo no IndexedDB sem o teto de 5 MB do `localStorage`). Para preferências mínimas síncronas, use `localStorage` com prefixo `sei:plg:meu-plugin:`. **Nunca** altere `sei:tema`, `sei:cor`, `sei:bordas` ou `sei:sidebarColapsada`.
6. **Segurança ao montar DOM:** prefira `textContent` para textos do usuário. Se usar `innerHTML`, escape dados dinâmicos ou construa nós com `document.createElement`.

---

## 4. Design System (Herança Automática de Tema e Cores)

O SEI possui modo **Claro/Escuro** e **Cor do Sistema personalizável** (incluindo bordas dinâmicas). Usando as variáveis e classes abaixo, seu plugin se adapta automaticamente sem código extra:

### Variáveis CSS nativas

| Variável | Uso recomendado |
| :--- | :--- |
| `--bg` | Fundo principal de inputs, displays e cartões internos |
| `--bg-soft` | Fundo secundário sutil (botões auxiliares, cabeçalhos) |
| `--panel` | Fundo de modais e painéis elevados |
| `--text` | Texto principal |
| `--muted` | Textos secundários, rótulos e legendas |
| `--border` | Bordas e divisores (muda dinamicamente com a cor do tema) |
| `--accent` | Cor principal escolhida pelo usuário |
| `--accent-contrast` | Cor de texto com contraste garantido sobre `--accent` |
| `--hover` | Realce suave translúcido na cor do tema |
| `--ok` / `--warn` / `--danger` | Cores semânticas de sucesso, aviso e erro |

### Classes CSS prontas para reutilizar

- **Modal padrão:** `<div class="modal-bg sei-plg-ui" hidden><div class="modal-card">...</div></div>`
- **Botões:** `.btn-primary` (ação principal), `.btn-sec` (ação secundária), `.btn-ui` (botão compacto de ícone/fechar), `.chip` e `.chip.ativo` (alternadores).
- **Agrupamento:** `.cfg-group`, `.field`, `.check-row`.

---

## 5. Templates Prontos para Copiar

### Template A — Gerar Resumo com IA e Criar Nova Nota (`SEI.askAI` + `SEI.createNote`)

```javascript
// @nome: Resumo em Nova Nota
// @versao: 1.0
// @icone: ✨
// @categoria: Estudos
// @descricao: Usa a IA configurada no SEI para resumir a nota atual e salvar o resultado em uma nova nota.

(function () {
  'use strict';

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: 'resumo-nova-nota',
      icon: '✨',
      label: 'Resumir em Nova Nota',
      onClick: async () => {
        const nota = typeof SEI.getCurrentNote === 'function' ? SEI.getCurrentNote() : null;
        if (!nota || !String(nota.content || '').trim()) {
          SEI.notify('⚠️ Abra uma nota com conteúdo primeiro.');
          return;
        }
        SEI.notify('⏳ Gerando resumo com a IA...');
        try {
          const resumo = await SEI.askAI(
            'Resuma de forma clara e estruturada em tópicos em português:

' + String(nota.content).slice(0, 12000),
            { system: 'Você cria resumos objetivos em Markdown para o SEI.' }
          );
          await SEI.createNote({
            title: 'Resumo: ' + (nota.title || 'Nota'),
            content: resumo + '

---
Fonte: [[' + (nota.title || '') + ']]',
            tags: ['resumo', 'ia'],
            open: true,
          });
          SEI.notify('✓ Nova nota de resumo criada!');
        } catch (e) {
          SEI.notify('⚠️ ' + ((e && e.message) || 'Falha ao chamar a IA'));
        }
      },
    });
  }
})();
```

---

### Template B — Automação de Notas + Ação Rápida no Chat IA

```javascript
// @nome: Assistente de Revisão
// @versao: 1.0
// @icone: ✅
// @categoria: Produtividade
// @descricao: Avisa o número de palavras ao salvar e adiciona um botão de revisão ortográfica no Chat IA.

(function () {
  'use strict';

  SEI.on('onNoteSave', (nota) => {
    const texto = String((nota && nota.content) || '').trim();
    const palavras = texto ? texto.split(/\s+/).length : 0;
    SEI.notify('📝 ' + palavras + ' palavra(s) salva(s)');
  });

  SEI.registerQuickAction(
    'Revisar texto',
    'Revise ortografia, clareza e fluidez do texto selecionado, devolvendo a versão corrigida e uma lista curta de melhorias.'
  );
})();
```

---

## 6. Como instalar e testar no SEI

1. Abra o **SEI** e vá em **⚙ Config → 🧩 Plugins**.
2. Em **Instalar novo plugin**:
   - Digite o nome do plugin e cole o código no campo **Código JavaScript** *(ou toque em **⬆ Arquivo .js** para importar o arquivo)*.
   - Toque em **＋ Instalar**.
3. Se o plugin usar `SEI.addToolButton()`, toque no ícone **🧩** na barra superior para abri-lo.
4. Para testar a limpeza, desative o plugin na lista e confirme que nenhum botão ou modal sobrou na tela.

---

📚 Veja também um exemplo real completo na pasta [`plugins/`](./) (como [`calculadora-cientifica.js`](./calculadora-cientifica.js)) ou visite o repositório principal: [https://github.com/IES-soluc/sei](https://github.com/IES-soluc/sei).
