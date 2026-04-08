# Design — Dicionário Bíblico Hebraico

## Visão Geral

Aplicativo de referência bíblica com foco em palavras hebraicas do Antigo Testamento, suas transliterações, traduções para o português e conteúdo explicativo contextual. O design segue as diretrizes Apple HIG com uma identidade visual que remete à antiguidade e espiritualidade, combinando tons de pergaminho, dourado e azul profundo.

---

## Paleta de Cores

| Token | Light | Dark | Uso |
|-------|-------|------|-----|
| `primary` | `#8B6914` | `#C9A84C` | Dourado — botões, destaques, ícones ativos |
| `background` | `#FAF6EE` | `#1A1610` | Fundo principal (tom pergaminho / preto quente) |
| `surface` | `#F0E8D5` | `#2A2218` | Cards e superfícies elevadas |
| `foreground` | `#2C1E0F` | `#EDE0C4` | Texto principal |
| `muted` | `#7A6A52` | `#9A8A6A` | Texto secundário / subtítulos |
| `border` | `#D4C4A0` | `#3A3020` | Bordas e divisores |
| `accent` | `#1A4A7A` | `#4A8AC4` | Azul profundo — categorias, tags |

---

## Telas

### 1. Home — Tela Principal (Dicionário)
- **Conteúdo:** Cabeçalho com título do app, barra de busca, lista de palavras hebraicas em cards
- **Funcionalidade:** Busca por palavra hebraica, transliteração ou tradução; filtro por categoria; listagem em FlatList com scroll suave
- **Layout:** Header fixo com logo + título, SearchBar abaixo, FlatList de cards com letra hebraica, transliteração, tradução e categoria

### 2. Detalhe da Palavra
- **Conteúdo:** Palavra hebraica em destaque (fonte grande), transliteração, tradução, número Strong, categoria, conteúdo explicativo completo, referências bíblicas
- **Funcionalidade:** Botão de favoritar, compartilhar, voltar
- **Layout:** ScrollView com hero section (palavra + transliteração), seções de informação, conteúdo explicativo em parágrafos

### 3. Favoritos
- **Conteúdo:** Lista de palavras marcadas como favoritas pelo usuário
- **Funcionalidade:** Remover favoritos, navegar para detalhe
- **Layout:** FlatList similar à Home, com estado vazio ilustrado

### 4. Busca Avançada / Explorar
- **Conteúdo:** Filtros por categoria (Nomes de Deus, Adoração, Salvação, etc.), lista filtrada
- **Funcionalidade:** Filtros por categoria com chips selecionáveis
- **Layout:** Row de chips de categoria + FlatList filtrada

---

## Fluxos Principais

**Buscar uma palavra:**
Home → digita na SearchBar → lista filtra em tempo real → toca no card → Tela de Detalhe

**Favoritar uma palavra:**
Tela de Detalhe → toca no ícone de coração → palavra salva nos favoritos → aba Favoritos exibe a palavra

**Explorar por categoria:**
Aba Explorar → seleciona chip de categoria → lista filtra → toca no card → Tela de Detalhe

---

## Tipografia

- **Palavra hebraica:** Fonte serif grande (32–40pt), direção RTL, cor `primary`
- **Transliteração:** Fonte monospace ou italic (18pt), cor `muted`
- **Tradução:** Fonte sans-serif bold (20pt), cor `foreground`
- **Conteúdo:** Fonte sans-serif regular (15pt), cor `foreground`, line-height 1.6

---

## Navegação

Tab Bar com 3 abas:
1. **Dicionário** (ícone: book.fill)
2. **Explorar** (ícone: magnifyingglass)
3. **Favoritos** (ícone: heart.fill)
