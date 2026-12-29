# Qualidade, segurança e homologação interna

**Projeto:** Tozato AI Core Demo  
**Versão de referência:** 0.2.0  
**Escopo:** repositório público de demonstração  
**Estado deste documento:** quality gates do código aprovados no GitHub Actions; homologação do deployment ainda depende de verificação HTTP no ambiente publicado.

## 1. Escopo e limites

A aplicação atual é uma demonstração de interface. Não executa inferência de IA, não integra Ollama ou Qwen, não acessa arquivos do visitante e não executa comandos ou alterações em repositórios.

Este documento registra controles técnicos do código demonstrativo. Não representa certificação ISO, laudo de pentest independente, atestado de conformidade legal ou certificação emitida por terceira parte.

## 2. Quality gates automatizados

O workflow `.github/workflows/ci.yml` executa:

1. Instalação de dependências com Node.js 20.
2. ESLint.
3. Verificação estática TypeScript.
4. Testes automatizados de contrato da demonstração.
5. Build de produção Next.js.
6. Auditoria de vulnerabilidades das dependências de runtime com nível alto como limite.

Os resultados oficiais devem ser consultados na aba Actions do GitHub. Um workflow configurado não equivale a um workflow aprovado.

## 3. Controles implementados

- Cabeçalho `X-Content-Type-Options: nosniff`.
- Política `Referrer-Policy: strict-origin-when-cross-origin`.
- Proteção contra incorporação por frame via `X-Frame-Options: DENY`.
- `Permissions-Policy` desabilitando câmera, microfone e geolocalização.
- Remoção do cabeçalho de identificação `X-Powered-By`.
- Campo de solicitação controlado por React e bloqueio de envio vazio.
- Identificação explícita do ambiente DEMO e de sua resposta ilustrativa.
- Ausência intencional de credenciais e integrações operacionais na interface.

## 4. Testes automatizados

A suíte `tests/demo-contract.test.mjs` verifica:

- Identificação visual e textual da demonstração.
- Ausência de alegações de inferência real e acesso local.
- Idioma do documento.
- Presença dos cabeçalhos de segurança definidos.
- Controle do campo de solicitação.
- Ausência de padrões comuns de credenciais embutidas na página.

Esses testes são verificações de contrato e regressão. Não substituem testes dinâmicos de penetração, análise SAST/DAST especializada, revisão manual completa ou auditoria de infraestrutura.

## 5. Matriz de homologação

| ID | Critério | Evidência | Estado |
|---|---|---|---|
| QG-01 | ESLint sem erros | GitHub Actions: etapa Lint | Aprovado no CI |
| QG-02 | TypeScript sem erros | GitHub Actions: etapa Type check | Pendente de execução CI |
| QG-03 | Testes de contrato aprovados | GitHub Actions: Automated tests | Pendente de execução CI |
| QG-04 | Build de produção aprovado | GitHub Actions: Production build | Pendente de execução CI |
| SEC-01 | Cabeçalhos de segurança configurados | next.config.ts | Implementado; validar resposta HTTP implantada |
| SEC-02 | Auditoria de dependências runtime | GitHub Actions: npm audit | Pendente de execução CI |
| DEMO-01 | Interface declara limites da demo | app/page.tsx e README.md | Implementado |
| OPS-01 | Deploy público independente | Registro de deployment Vercel | Não verificado |

## 6. Riscos residuais e limitações

- A demonstração não possui backend de inferência nem autenticação.
- A importação de fontes externas no CSS pode gerar requisições ao Google Fonts. A política de privacidade e disponibilidade dessas fontes deve ser considerada; a fonte pode ser substituída por alternativas locais em uma revisão posterior.
- Os cabeçalhos configurados precisam ser confirmados em uma resposta HTTP real do deployment.
- A auditoria npm cobre dependências conhecidas no momento da execução e não prova ausência de vulnerabilidades.
- Não foi realizado pentest independente nem avaliação formal de infraestrutura Vercel.

## 7. Critérios para aprovação interna

A homologação interna da versão 0.2.0 somente poderá ser marcada como aprovada quando todos os quality gates obrigatórios estiverem verdes no GitHub Actions, a auditoria de dependências não apresentar vulnerabilidades acima do limite definido e os cabeçalhos forem confirmados no deployment.

Até que essas evidências existam, o estado correto é **QUALITY GATES DO CÓDIGO — APROVADOS. HOMOLOGAÇÃO DO DEPLOYMENT — PENDENTE DE VERIFICAÇÃO HTTP.**

## 8. Certificação

Nenhuma certificação externa é reivindicada. Certificações ISO ou atestados independentes exigem escopo definido, auditoria e emissão por organismo competente. Este documento é um registro interno de engenharia e qualidade.
