# 🧩 Guia Oficial de Criação de Plugins — SEI (v4.2.2.0)

> **Para desenvolvedores e IAs:** este documento contém toda a especificação técnica atualizada para criar um plugin 100% funcional, offline, seguro e integrado ao **SEI — Seu Espaço Inteligente** (*IES — Inovando, Evoluindo Sempre*), incluindo o **Sistema de Permissões (6 controles)** e as novas APIs de **Acervo**, **Busca Híbrida/Rerank** e **IA multi-turno**.

---

## 🤖 Uso rápido com qualquer IA (Gemini, ChatGPT, Claude, etc.)

Se você quer que uma IA crie um plugin para você:
1. Copie **todo o conteúdo deste arquivo** (ou envie o link direto: `https://raw.githubusercontent.com/IES-soluc/sei/main/plugins/GUIA_CRIAR_PLUGIN.md`).
2. Cole no chat da IA junto com o comando abaixo:

```text
Leia esta especificação oficial de plugins do SEI e crie um plugin completo em um único arquivo .js pronto para instalar.
Plugin desejado: [DESCREVA AQUI O QUE VOCÊ QUER — ex.: Assistente de revisão com SEI.searchHybrid e SEI.askAI]
Regras obrigatórias: usar o objeto SEI injetado (nunca window.SEI), declarar // @permissoes: no cabeçalho, tratar erros SEI_PERM_DENIED / SEI_QUOTA_LIMIT com degradação graciosa, usar as variáveis CSS do SEI, funcionar offline sem bibliotecas externas (exceto SEI.askAI), limpar tudo em SEI.onCleanup(), não usar MutationObserver e não usar regex lookbehind.
```

3. No **SEI**, abra **⚙ Config → 🧩 Plugins**, cole o código gerado (ou importe o arquivo `.js`), toque em **＋ Instalar** e confirme as permissões no modal.

---

## 1. Como um plugin funciona no SEI (v4.2.2.0)

- **Formato:** 1 único arquivo JavaScript puro (`.js`), sem `import`/`export`, sem bundler e sem dependências externas.
- **Execução isolada por permissão:** o SEI executa o código via `new Function('SEI', codigo)(seiScoped)`, injetando um objeto `SEI` **exclusivo e congelado** filtrado pelas 6 permissões autorizadas pelo usuário.
  - **Importante:** use sempre o parâmetro `SEI` recebido no escopo (nunca `window.SEI`, que não expõe métodos privilegiados).
- **Segurança explícita:** **mesmo plugins oficiais** precisam passar pela tela de permissões (botão **🔒**) antes de acessar notas, acervo, workspaces, IA, busca ou armazenamento.
- **Offline-first:** depois de instalado, o código fica salvo no IndexedDB e roda sem internet. Chamadas de IA (`SEI.askAI`) e busca vetorial/Rerank dependem de rede e chave configurada em **⚙ Config → 🤖 IA & Perfis / 🧠 Memória & Busca**.
- **Menu único no topo:** todo plugin que registra uma ferramenta via `SEI.addToolButton()` aparece agrupado dentro do botão **🧩** na barra superior (com busca rápida automática quando há mais de 6 plugins).

### Cabeçalho de metadados (obrigatório para catálogo e recomendado para todo plugin)

```javascript
// @nome: Nome Visível do Plugin
// @versao: 1.0
// @icone: 🛠️
// @categoria: Produtividade
// @descricao: Resumo curto (1 frase) do que o plugin faz.
// @permissoes: notas=ler, acervo=bloqueado, workspace=atual, ia=15, busca=local, armazenamento=5mb
```

---

## 2. Sistema de Controle de Acesso (`// @permissoes:`)

Ao instalar um plugin (da loja oficial ou manualmente), o SEI abre o modal **🔒 Permissões do Plugin** com **6 dropdowns** usando o **Modelo Híbrido**:
- **Com `// @permissoes:` no cabeçalho:** os valores declarados aparecem pré-selecionados como `solicitado`, e o scanner interno audita se o código chama alguma API extra ou declarou algo sem uso.
- **Sem `// @permissoes:`:** o scanner estático analisa o código automaticamente, pré-seleciona o perfil mínimo (`detectado`) e exibe os selos de acesso na vitrine da loja antes mesmo do download.
- O usuário sempre tem a palavra final (pode reduzir, bloquear tudo ou ajustar depois clicando no cadeado **🔒** ou direto no aviso de bloqueio na barra de status).

| Chave em `@permissoes` | Valores aceitos | Comportamento real na API |
| :--- | :--- | :--- |
| **`notas`** | `bloqueado` · `atual` · `ler` · `editar` | `bloqueado`: sem acesso.<br>`atual`: lê só a nota aberta (`getCurrentNote`) e insere no cursor (`insertInNote`).<br>`ler`: lê notas (`listNotes`, `searchNotes`, `openNote`, hooks `onNoteOpen`/`onNoteSave`).<br>`editar`: libera também `createNote` e `updateNote`. |
| **`acervo`** | `bloqueado` · `nomes` · `ler` | `bloqueado`: `listAcervo()` retorna `[]`.<br>`nomes`: retorna metadados sem `textoExtraido` e sem `blob`.<br>`ler`: inclui `textoExtraido` (PDFs, OCR, transcrições, links) e libera `openAcervo(id)`. Nunca expõe o `blob` bruto. |
| **`workspace`** | `bloqueado` · `atual` · `todos` | `bloqueado`: oculta `workspaceId`, retorna `null`/`[]` em `getWorkspace`/`listWorkspaces` e bloqueia varreduras de lista (atua no máximo na nota aberta).<br>`atual`: trava consultas/criações no workspace ativo.<br>`todos`: libera acesso cruzado entre workspaces. |
| **`ia`** | `off` · `pedir` · `15` · `50` · `livre` | Controla `SEI.askAI()`. `pedir` abre confirmação antes de cada chamada; `15` e `50` aplicam cota diária zerada à meia-noite; `livre` sem teto local. |
| **`busca`** | `bloqueada` · `local` · `hibrida` | Controla `SEI.searchHybrid()`. `local` executa apenas busca local BM25 offline; `hibrida` usa BM25 + Vetores + Jina Rerank (quando configurados e `ia !== 'off'`). Respeita sempre a interseção com `notas`, `acervo` e `workspace`. |
| **`armazenamento`** *(alias: `memoria`)* | `off` · `512kb` · `5mb` · `20mb` · `livre` | Controla `SEI.storage` (`plugin_data` no IndexedDB), **isolado automaticamente ao `id` do plugin** (nenhum plugin enxerga chaves de outro). |

### Códigos de erro padronizados

Sempre envolva chamadas assíncronas em `try/catch` para degradar graciosamente quando o usuário restringir uma permissão ou atingir a cota:

- `err.code === 'SEI_PERM_DENIED'`: permissão bloqueada ou recusada pelo usuário.
- `err.code === 'SEI_QUOTA_LIMIT'`: cota diária de IA ou limite de bytes de `armazenamento` atingido.
- Use `SEI.getPermissions()` para checar os níveis ativos e adaptar botões/textos da sua interface!

---

## 3. Contrato Completo da API `SEI` (v4.2.2.0)

| Método / Propriedade | Assinatura | Permissão exigida |
| :--- | :--- | :--- |
| `SEI.version` | `string` | Nenhuma |
| `SEI.getPermissions()` | `() => { notas, acervo, workspace, ia, busca, armazenamento, iaUsadasHoje, iaLimiteDia }` | Nenhuma |
| `SEI.notify(msg)` | `(msg: string) => void` | Nenhuma |
| `SEI.addToolButton(opts)` | `({ id, icon, label, title, onClick }) => HTMLElement` | Nenhuma |
| `SEI.onCleanup(fn)` | `(fn: () => void) => void` | Nenhuma *(obrigatório)* |
| `SEI.registerQuickAction(label, prompt)` | `(label: string, promptText: string) => void` | Nenhuma |
| `SEI.registerPreviewTransform(fn)` | `((html: string) => string) => void` | `notas ≠ bloqueado` |
| `SEI.on(evento, fn)` | `('onNoteSave' \| 'onNoteOpen' \| 'onWorkspaceChange', fn)` | `notas` / `workspace` |
| `SEI.getCurrentNote()` | `() => Note \| null` | `notas ≥ atual` |
| `SEI.insertInNote(texto)` | `(texto: string) => boolean` | `notas ≥ atual` |
| `SEI.listNotes(opts?)` | `({ workspace?, workspaceId? }?) => Note[]` | `notas ≥ ler` + `workspace ≥ atual` *(ou só nota aberta se `notas=atual`)* |
| `SEI.searchNotes(termo, opts?)` | `(termo: string, opts?) => Note[]` | Igual a `listNotes` |
| `SEI.openNote(id, opts?)` | `async (id, { edit?, checkDirty?, closeMenu? }?) => Note \| null` | `notas ≥ ler` + `workspace ≥ atual` |
| `SEI.createNote(opts)` | `async ({ title, content, tags?, workspace?, workspaceId?, favorite?, open? }) => Note \| null` | `notas = editar` + `workspace ≥ atual` |
| `SEI.updateNote(id, patch)` | `async (id, { title?, content?, append?, favorite?, pinned?, indexarEmbed?, silent? }) => Note \| null` | `notas = editar` *(salva snapshot automático no Histórico)* |
| `SEI.listAcervo(opts?)` | `({ workspace?, workspaceId?, tipo? }?) => AcervoItem[]` | `acervo ≥ nomes` + `workspace ≥ atual` *(nunca retorna `blob`)* |
| `SEI.openAcervo(id)` | `async (id: string) => AcervoItem \| null` | `acervo = ler` + `workspace ≥ atual` |
| `SEI.searchHybrid(query, opts?)` | `async (query, { topK?, includeNotes?, includeAcervo?, sourceType?, workspace?, workspaceId? }?) => { pipeline, resultados }` | `busca ≥ local` + `workspace ≥ atual` + `notas`/`acervo` |
| `SEI.getWorkspace()` | `() => Workspace \| null` | `workspace ≥ atual` |
| `SEI.listWorkspaces()` | `() => Workspace[]` | `workspace ≥ atual` *(`atual` retorna só o ativo)* |
| `SEI.askAI(prompt, opts?)` | `async (prompt, { system?, messages?, temperature?, maxTokens?, provider?, model?, apiKey?, baseUrl? }?) => string` | `ia ≠ off` *(respeita `pedir` / cota diária)* |
| `SEI.storage` | `{ get, set, del, list, clear, scope(prefix) }` *(isolado por plugin)* | `armazenamento ≠ off` *(respeita teto de bytes)* |

### Detalhes importantes sobre `SEI.askAI`
- **Multi-turno real (`opts.messages`):** passe `messages: [{ role: 'user', content: '...' }, { role: 'assistant', content: '...' }]` para conversas com memória ou exemplos *few-shot*. Se passar também `prompt`, ele é adicionado como última mensagem `user`.
- **Criatividade e tamanho:** `temperature` aceita `0.0` a `2.0` (padrão `0.4`); `maxTokens` define o teto de tokens de saída quando desejado.
- **Nunca invente aliases de modelo:** omita `opts.model` para usar automaticamente o modelo configurado pelo usuário em **⚙ Config → 🤖 IA & Perfis**.

---

## 4. Regras de Ouro (Ciclo de Vida, Zero-Debt e Mobile)

1. **IIFE estrita + parâmetro `SEI`:** envolva tudo em `(function () { 'use strict'; ... })();` e use apenas o objeto `SEI` injetado.
2. **Limpeza obrigatória (`SEI.onCleanup`):**
   - Adicione a classe `sei-plg-ui` em todo elemento raiz inserido no `document.body`.
   - Remova listeners (`document.removeEventListener`), timers (`clearInterval`/`clearTimeout`), modais e `<style>` dentro de `SEI.onCleanup(...)`.
   - Antes de criar elementos com `id` fixo, remova instâncias anteriores para evitar duplicação.
3. **Zero-Debt & WebViews móveis:**
   - **Nunca** use `MutationObserver`.
   - **Nunca** use regex *lookbehind* (`(?<=` ou `(?<!`).
   - Dentro de `.modal-card` (que é `flex-direction: column`), aplique `flex-shrink: 0` em cabeçalhos/abas e use `minmax(0, 1fr)` em CSS Grids para não quebrar no celular.
4. **Respeite a hierarquia de `z-index`:** sidebar `30–35`, barra mobile `45`, widgets flutuantes `48`, menus popup `62–64`, Chat `65`, Grafo `70`, Modais `.modal-bg` `80`, Modal de Permissões `84`, Confirmação `88`.
5. **Persistência & Backup automático:** use `SEI.storage.scope('meu-modulo:')` (isolado por `plugin.id` no IndexedDB `plugin_data`). Para preferências mínimas síncronas, use `localStorage` exclusivamente com prefixo `sei:plg:meu-modulo:`. **Ambos (`plugin_data` e `sei:plg:*`) são incluídos automaticamente no Backup Completo `.json` do SEI.** Nunca modifique `sei:tema`, `sei:cor`, `sei:bordas` ou `sei:sidebarColapsada`.

---

## 5. Design System (Herança Automática de Tema e Cores)

### Variáveis CSS nativas
`--bg`, `--bg-soft`, `--panel`, `--text`, `--muted`, `--border`, `--accent`, `--accent-2`, `--accent-contrast`, `--hover`, `--sel`, `--ok`, `--warn`, `--danger`, `--shadow`, `--safe-bottom`.

### Classes prontas
- **Modal:** `<div class="modal-bg sei-plg-ui" hidden><div class="modal-card">...</div></div>`
- **Botões e chips:** `.btn-primary`, `.btn-sec`, `.btn-danger`, `.btn-ui`, `.chip`, `.chip.ativo`, `.cfg-group`, `.field`, `.check-row`.

---

## 6. Template Pronto (v4.2.2.0 — `@permissoes` + `searchHybrid` + `askAI` multi-turno)

```javascript
// @nome: Sintetizador Inteligente
// @versao: 1.0
// @icone: 🔎
// @categoria: Estudos
// @descricao: Busca trechos relevantes em notas e PDFs do Acervo via SEI.searchHybrid e gera uma síntese em nova nota usando SEI.askAI.
// @permissoes: notas=editar, acervo=ler, workspace=atual, ia=15, busca=hibrida, armazenamento=off

(function () {
  'use strict';

  if (typeof SEI.addToolButton === 'function') {
    SEI.addToolButton({
      id: 'sintetizador-inteligente',
      icon: '🔎',
      label: 'Sintetizar Tema',
      onClick: async () => {
        const perms = typeof SEI.getPermissions === 'function' ? SEI.getPermissions() : null;
        if (perms && (perms.busca === 'bloqueada' || perms.ia === 'off')) {
          SEI.notify('🔒 Libere Busca e IA no botão 🔒 deste plugin em Config → Plugins.');
          return;
        }
        const tema = prompt('Qual tema deseja pesquisar nas suas notas e PDFs?');
        if (!tema || !tema.trim()) return;

        SEI.notify('⏳ Pesquisando no espaço atual...');
        try {
          const { resultados, pipeline } = await SEI.searchHybrid(tema.trim(), {
            topK: 5,
            includeNotes: true,
            includeAcervo: true,
          });
          if (!resultados.length) {
            SEI.notify('Nenhum trecho relevante encontrado.');
            return;
          }
          const ctx = resultados.map((r, i) => '[' + (i + 1) + ' - ' + r.title + ']\n' + r.text).join('\n\n');
          const sintese = await SEI.askAI('Crie uma síntese organizada sobre "' + tema.trim() + '" com base nos trechos abaixo:\n\n' + ctx, {
            system: 'Responda em Markdown claro em português citando as fontes.',
            temperature: 0.3,
            maxTokens: 900,
          });
          await SEI.createNote({
            title: 'Síntese: ' + tema.trim().slice(0, 50),
            content: '> Pipeline: ' + pipeline + '\n\n' + sintese,
            tags: ['sintese', 'ia'],
            open: true,
          });
          SEI.notify('✓ Síntese criada em nova nota!');
        } catch (e) {
          if (e && (e.code === 'SEI_PERM_DENIED' || e.code === 'SEI_QUOTA_LIMIT')) {
            SEI.notify('🔒 ' + e.message);
          } else {
            SEI.notify('⚠️ ' + ((e && e.message) || 'Falha na síntese'));
          }
        }
      },
    });
  }
})();
```

---

📚 Veja mais exemplos reais na pasta [`plugins/`](./) ou visite o repositório principal: [https://github.com/IES-soluc/sei](https://github.com/IES-soluc/sei).
