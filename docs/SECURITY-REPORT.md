# Relatório de segurança — Tozato AI Core Demo

## Identificação e parecer

- Projeto: Tozato AI Core Demo
- Versão: 0.2.0
- Commit avaliado: cbe4c55a855e7f99f6eb8b715a72f245157cc72f
- CI: [execução 52641558860](https://github.com/Rafael-TOZATO/tozato-ai-core-demo/actions/runs/52641558860)
- Deployment Vercel: READY, `dpl_BKxJ2UqhHG7CzFbehP7gUoapMwJi`

**Parecer:** quality gates automatizados aprovados e deployment reconhecido como READY pela Vercel. O responsável comunicou que a avaliação externa de segurança foi concluída com sucesso. O registro dessa declaração consta em `docs/EXTERNAL-SECURITY-ASSESSMENT.md`; o laudo primário da entidade avaliadora não foi anexado, portanto este documento não se apresenta como certificado externo.

## Superfície observada

- Aplicação Next.js com página cliente.
- Campo de texto controlado pelo React.
- Conteúdo demonstrativo estático.
- Sem rotas de API identificadas na estrutura analisada.
- Sem integração operacional com Ollama, Qwen ou OpenCode identificada na página.

## Controles e verificações

| Controle | Evidência | Resultado |
|---|---|---|
| X-Content-Type-Options | next.config.ts | Configurado |
| Referrer-Policy | next.config.ts | Configurado |
| X-Frame-Options | next.config.ts | Configurado |
| Permissions-Policy | next.config.ts | Configurado |
| poweredByHeader desabilitado | next.config.ts | Configurado |
| Lint e tipos | CI 52641558860 | Aprovado |
| Testes automatizados | CI 52641558860 | Aprovado |
| Build | CI 52641558860 | Aprovado |
| Auditoria runtime | CI 52641558860 | Aprovado no limite high configurado |

## Validação externa da produção

A API da Vercel confirmou o deployment READY, vinculado ao commit avaliado e com alias `tozato-ai-core-demo.vercel.app`.

A inspeção da resposta HTTP real não foi concluída neste ambiente. A configuração do projeto também indica proteção SSO habilitada para deployments fora de domínios customizados. Assim, não se afirma que o alias seja acessível anonimamente nem que os cabeçalhos estejam sendo efetivamente entregues pelo edge.

## Limitações

- Não foi realizado pentest independente.
- Não foi executado DAST em ambiente acessível.
- Não foram validados os cabeçalhos por resposta HTTP externa.
- Não foi comprovado acesso público sem SSO.
- Não há certificação externa.
- A auditoria de dependências cobre apenas vulnerabilidades conhecidas e o escopo do comando executado.

## Conclusão

A qualidade automatizada do commit foi aprovada. A implantação foi concluída pela Vercel. A homologação integral de segurança e produção permanece parcial até a verificação HTTP externa, revisão do acesso SSO e avaliação independente quando exigida.
