<p align="center">
  <img src="https://raw.githubusercontent.com/Rafael-TOZATO/tozato-ai-core/main/tozato-ai-core-banner.gif" alt="Tozato AI Core animated banner" width="100%" />
</p>

<h1 align="center">TOZATO AI CORE — DEMO</h1>
<p align="center"><strong>Ambiente demonstrativo independente para apresentação de fluxos de assistência técnica e engenharia de software apoiados por IA.</strong></p>

<p align="center">
  <img src="https://img.shields.io/badge/status-demo%20p%C3%BAblica-0D9488?style=for-the-badge" alt="Status: demo pública" />
  <img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/license-not%20specified-lightgrey?style=for-the-badge" alt="License not specified" />
</p>

> **Escopo e segurança:** este repositório é uma demonstração pública independente. Não é o produto original, não é uma cópia integral do repositório de produção e não se conecta aos ambientes, credenciais, dados ou serviços privados do Tozato AI Core.

## Visão geral

O Tozato AI Core Demo apresenta uma interface web responsiva para demonstrar a experiência de interação com um assistente técnico, a submissão de solicitações de análise e a visualização de atividades de um fluxo de trabalho. A versão inicial utiliza respostas e estados ilustrativos, sem executar inferência ou operações reais.

## Capacidades demonstradas

- Interface de solicitação de análise técnica.
- Área de resposta demonstrativa.
- Painel de atividades com estados ilustrativos.
- Identificação visual persistente do ambiente DEMO.
- Layout responsivo para desktop e dispositivos móveis.
- Base independente para evolução da experiência pública.

## Arquitetura e tecnologias

| Camada | Tecnologia |
|---|---|
| Framework | Next.js 16 |
| Interface | React 19 |
| Linguagem | TypeScript |
| Estilização | CSS |
| Runtime | Node.js |
| Hospedagem planejada | Vercel |

## Executar localmente

**Requisitos:** Node.js 20.9 ou superior e npm.

```bash
npm install
npm run dev
```

Acesse http://localhost:3000.

### Build de produção

```bash
npm run build
npm start
```

## Publicação

O repositório pode ser importado como projeto independente na Vercel, utilizando a configuração padrão de Next.js. Não vincule este projeto ao projeto Vercel de produção e não reutilize variáveis de ambiente, tokens ou credenciais do ambiente original.

## Limites funcionais desta versão

- Não executa Ollama, Qwen, OpenCode ou qualquer modelo de IA.
- Não acessa arquivos, processos ou recursos do computador do visitante.
- Não executa comandos nem modifica projetos ou repositórios.
- Não contém credenciais, tokens, dados pessoais ou histórico de produção.
- As interações e saídas exibidas são simulações estáticas de interface.

Integrações futuras deverão ser implementadas em serviços isolados, com autenticação, autorização, validação de entradas, tratamento de falhas, observabilidade e gestão segura de segredos.

## Estrutura

```text
app/
  globals.css
  layout.tsx
  page.tsx
package.json
next.config.ts
tsconfig.json
eslint.config.mjs
.env.example
.gitignore
README.md
```

## Pacote de distribuição

O arquivo `tozato-ai-core-demo-publicacao.zip` contém a estrutura inicial do projeto para distribuição e instalação local. Consulte o próprio pacote e este README antes de configurar integrações externas.

## Governança da demonstração

Este repositório deve permanecer isolado do produto original. Alterações na demo não devem modificar o repositório `tozato-ai-core`, seu aplicativo publicado ou suas configurações de produção.

---

<p align="center"><strong>TOZATO AI CORE · DEMO INDEPENDENTE</strong><br/>Demonstração pública · Documentação em português (Brasil)</p>
