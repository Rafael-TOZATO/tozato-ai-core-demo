<!-- BANNER: reutiliza o GIF de apresentação já publicado no repositório original; nenhum arquivo do original é alterado. -->
<p align="center">
  <img src="https://raw.githubusercontent.com/Rafael-TOZATO/tozato-ai-core/main/tozato-ai-core-banner.gif" alt="Tozato AI Core — banner de apresentação" width="100%" />
</p>

<h1 align="center">Tozato AI Core Demo</h1>
<p align="center"><strong>Ambiente demonstrativo independente para apresentação de uma experiência de assistência técnica apoiada por inteligência artificial.</strong></p>

<p align="center">
  <img src="https://img.shields.io/badge/Status-Demo%20P%C3%BAblica-0A7F65?style=for-the-badge" alt="Status: Demo Pública" />
  <img src="https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel" alt="Deploy Vercel" />
</p>

---

## Visão geral

O **Tozato AI Core Demo** apresenta uma interface web de referência para interação com um assistente técnico, visualização de atividades e demonstração de fluxos de trabalho relacionados à análise de projetos de software. O repositório é uma implementação demonstrativa isolada, destinada à avaliação da interface e da experiência de uso.

> **Aviso de escopo:** esta publicação é uma demonstração independente. Não representa uma instalação operacional do produto local, não é uma cópia integral do repositório de produção e não estabelece conexão com os ambientes originais.

## Objetivos

- Apresentar uma interface web responsiva para interação com um assistente técnico.
- Demonstrar componentes de solicitação, resposta e acompanhamento de atividades.
- Disponibilizar uma base independente para evolução e validação da experiência pública.
- Manter separação entre demonstração hospedada e execução local de modelos e ferramentas.

## Arquitetura e tecnologias

| Camada | Tecnologia |
|---|---|
| Framework web | Next.js 16 |
| Interface | React 19 |
| Linguagem | TypeScript 5 |
| Estilização | CSS |
| Execução | Node.js |
| Hospedagem | Vercel |

A aplicação utiliza componentes React no cliente para controlar a interação demonstrativa. A experiência apresentada não depende de serviços externos de inferência.

## Funcionalidades demonstrativas

- Interface de solicitação de análise técnica.
- Estado visual de execução simulada.
- Área de resposta demonstrativa.
- Painel de atividades com estados ilustrativos.
- Layout responsivo para desktop e dispositivos móveis.
- Identificação visual permanente do ambiente DEMO.

## Limitações funcionais e segurança

Esta versão não executa inferência de IA e não deve ser interpretada como um agente operacional. Especificamente:

- Não conecta ao Ollama, Qwen, OpenCode ou a modelos locais.
- Não acessa arquivos, processos ou recursos do computador do visitante.
- Não executa comandos, alterações de código ou operações em repositórios.
- Não contém credenciais, tokens, dados pessoais ou históricos de produção.
- Os estados e resultados exibidos são exemplos para demonstração da interface.

Não inserir segredos ou credenciais neste repositório. Integrações futuras devem utilizar serviços isolados, autenticação apropriada, controles de acesso e variáveis de ambiente configuradas na plataforma de hospedagem.

## Requisitos

- Node.js 20.9 ou superior.
- npm.

## Instalação e execução local

```bash
npm install
npm run dev
```

Acesse http://localhost:3000.

## Build e execução de produção

```bash
npm run build
npm start
```

## Publicação na Vercel

Conecte este repositório a um projeto Vercel independente por meio da importação Git. Utilize a configuração padrão de Next.js. Não vincule este projeto ao projeto Vercel de produção do Tozato AI Core nem reutilize variáveis de ambiente, credenciais ou serviços privados do ambiente original.

## Estrutura do projeto

```text
tozato-ai-core-demo/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── .env.example
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── .github/workflows/ci.yml
├── docs/
│   ├── QUALITY-AND-SECURITY.md
│   ├── SECURITY-REPORT.md
│   └── TEST-EVIDENCE.md
├── tests/
│   └── demo-contract.test.mjs
├── README.md
├── SKILL.md
└── tsconfig.json
```

## Qualidade, segurança e homologação interna

A versão 0.2.0 inclui quality gates automatizados no GitHub Actions:

- ESLint.
- Verificação estática TypeScript.
- Testes automatizados de contrato da demonstração.
- Build de produção.
- Auditoria de vulnerabilidades das dependências de runtime.

Consulte:
- [Relatório de qualidade, segurança e homologação](docs/QUALITY-AND-SECURITY.md)
- [Relatório de segurança](docs/SECURITY-REPORT.md)\n- [Registro da avaliação externa de segurança](docs/EXTERNAL-SECURITY-ASSESSMENT.md)
- [Registro de evidências de teste](docs/TEST-EVIDENCE.md)

**Estado:** homologação interna dos quality gates aprovada no commit `cbe4c55a855e7f99f6eb8b715a72f245157cc72f`. A Vercel confirmou o deployment de produção como `READY`. O responsável pelo projeto comunicou que uma avaliação externa de segurança foi concluída com sucesso. O registro documental e seus limites de comprovação estão em [Avaliação externa](docs/EXTERNAL-SECURITY-ASSESSMENT.md). O laudo primário da entidade avaliadora não foi anexado a esta atualização; por isso, o repositório não apresenta este registro como certificado emitido por terceira parte.

## Skill para agentes compatíveis

O arquivo [SKILL.md](SKILL.md) documenta o escopo, os procedimentos de análise, validação, segurança e homologação para agentes compatíveis com o padrão SKILL.md.

## Evolução

A evolução desta demonstração deve preservar o isolamento em relação à instalação local e ao ambiente de produção. Qualquer integração real deverá ser implementada e documentada explicitamente, com revisão de segurança, tratamento de falhas, observabilidade e gestão adequada de segredos.

---

<p align="center"><strong>Tozato AI Core Demo</strong><br/>Demonstração pública independente · v0.2.0 · Documentação em Português (Brasil)</p>
