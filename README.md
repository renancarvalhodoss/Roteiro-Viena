# Nossa viagem a Viena — Guia Interativo

Aplicação web de planeamento de viagem familiar a **Viena e Bratislava** (22–27 de dezembro de 2026).

Design premium, mobile-first, com carrossel de dias, checklist partilhado entre dispositivos e secções de transportes, orçamento, mapa e informações úteis.

---

## 📁 Estrutura do projeto

```
roteiro-viena/
├── index.html          # Página principal (SPA)
├── styles.css          # Design system completo
├── app.js              # Lógica da aplicação + sync
├── checklist.json      # Estado inicial do checklist (referência)
├── Code.gs             # Backend Google Apps Script
└── README.md           # Este ficheiro
```

---

## 🚀 Como publicar (GitHub Pages)

1. Crie um repositório no GitHub (ex: `roteiro-viena` ou `username.github.io`).
2. Faça upload de **todos** os ficheiros desta pasta (exceto `Code.gs` se preferir guardá-lo à parte).
3. Vá a **Settings → Pages**.
4. Em **Source**, escolha a branch `main` (ou `master`) e a pasta `/ (root)`.
5. Guarde. Em 1–2 minutos a app estará disponível em:
   ```
   https://SEU_USERNAME.github.io/roteiro-viena/
   ```
   (ou `https://SEU_USERNAME.github.io/` se for o repositório de utilizador).

6. Partilhe este URL com a sua esposa. Ambos usam o mesmo endereço.

---

## 🔄 Configurar o checklist partilhado (Google Apps Script + Drive)

O checklist sincroniza entre dispositivos através de um backend gratuito do Google.

### Passo 1 — Criar o ficheiro JSON no Google Drive

1. Abra [script.google.com](https://script.google.com) e crie um **novo projeto**.
2. Apague o código de exemplo e cole o conteúdo completo de `Code.gs`.
3. No editor, execute a função `createInitialFile` (selecione-a no menu de funções e clique em ▶).
4. Autorize o acesso ao Drive quando solicitado.
5. Abra o registo de execução (**View → Logs** ou `Ctrl+Enter`). Copie o **ID do ficheiro** gerado.
6. No código, substitua:
   ```js
   const FILE_ID = 'SUBSTITUA_PELO_ID_DO_ARQUIVO_JSON_NO_DRIVE';
   ```
   pelo ID real.

### Passo 2 — (Opcional) Definir senha

Se quiser proteção básica, altere:
```js
const SENHA_SIMPLES = 'viena2026'; // exemplo
```
Depois terá de adaptar o frontend para enviar a senha (parâmetro `password`).

### Passo 3 — Publicar como Web App

1. Clique em **Deploy → New deployment**.
2. Tipo: **Web app**.
3. Descrição: `Viena Checklist API`.
4. **Execute as**: Me (a sua conta).
5. **Who has access**: **Anyone**.
6. Clique em **Deploy**.
7. Copie a **Web App URL** (termina em `/exec`).

### Passo 4 — Ligar o frontend

No ficheiro `app.js`, substitua:
```js
const API_URL = '';
```
pela URL do Web App:
```js
const API_URL = 'https://script.google.com/macros/s/AKfycbXXXXX/exec';
```

Faça commit e push para o GitHub. A sincronização passa a funcionar.

---

## 📱 Como testar a sincronização em dois dispositivos

1. Abra a app no computador e marque uma tarefa (ex: “Reservar estacionamento”).
2. Aguarde 1–2 segundos (ou clique em **↻ Atualizar**).
3. Abra o mesmo URL no telemóvel da sua esposa.
4. A tarefa deve aparecer já marcada.
5. Marque outra tarefa no telemóvel.
6. No computador, clique em **↻ Atualizar** (ou aguarde o polling automático de 30 s).
7. A nova marcação deve aparecer.

**Modo local (sem API configurada):**  
Enquanto `API_URL` estiver vazio, a app usa apenas `localStorage`. Funciona perfeitamente num único dispositivo, mas não partilha entre telemóvel e computador.

---

## ✨ Funcionalidades

| Secção | Descrição |
|--------|-----------|
| **Visão geral** | Hero com foto de mercado de Natal, estatísticas e carrossel de dias |
| **Roteiro** | 6 dias detalhados com timeline, tags e modal de detalhes |
| **Checklist** | Tarefas interativas, progresso, adicionar/eliminar, sync em tempo quase real |
| **Transportes** | Aeroporto ↔ Hotel (ida e volta) e bate-volta a Bratislava |
| **Orçamento** | Tabela editável com totais (persistida localmente) |
| **Mapa** | OpenStreetMap embutido + legenda dos pontos |
| **Info útil** | Hotel, voos, bilhetes infantis, links oficiais |

---

## 🎨 Design

- Paleta: azul-marinho (`#0B1C2C`), branco/creme, detalhes em âmbar/dourado
- Tipografia: Inter
- Mobile-first com navegação inferior no telemóvel e superior no desktop
- Cards com sombras suaves e cantos arredondados
- Imagens reais de mercados de Natal de Viena (Unsplash)

---

## ⚠️ Notas importantes

- Os horários de transporte e preços são **orientativos**. Confirme sempre nos sites oficiais (ÖBB, Wiener Linien, Vienna Airport) perto da data da viagem.
- Em 2026 há obras na linha S-Bahn de Viena — prefira Railjet/REX para o Hauptbahnhof.
- Crianças menores de 6 anos viajam grátis na ÖBB e no transporte urbano de Viena e Bratislava.
- Não são guardadas credenciais privadas no código frontend.

---

## 🛠️ Desenvolvimento local

Basta abrir `index.html` num browser ou servir a pasta com qualquer servidor estático:

```bash
npx serve .
# ou
python -m http.server 8000
```

---

Boa viagem! 🎄🇸🇰🇦🇹
