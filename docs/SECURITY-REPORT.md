# Relatório de segurança — Tozato AI Core Demo

## Resumo executivo

A revisão documental e de código desta versão confirma uma aplicação demonstrativa de interface, sem backend de inferência, autenticação ou acesso aos recursos locais do visitante. Foram adicionados cabeçalhos HTTP de segurança e testes automatizados de contrato.

**Conclusão documental:** controles básicos implementados no código; validação de execução e homologação permanecem condicionadas aos resultados de CI e à inspeção do deployment.

## Superfície observada

- Aplicação Next.js com página cliente.
- Campo de texto controlado pelo React.
- Conteúdo demonstrativo estático.
- Dependências de runtime Next.js, React e React DOM.
- Sem rotas de API identificadas na árvore analisada.
- Sem integração operacional com Ollama, Qwen ou OpenCode identificada na página.

## Controles adicionados

| Controle | Implementação |
|---|---|
| MIME sniffing | X-Content-Type-Options: nosniff |
| Referer | strict-origin-when-cross-origin |
| Clickjacking | X-Frame-Options: DENY |
| APIs do navegador | Permissions-Policy restritiva |
| Fingerprinting básico | poweredByHeader desabilitado |
| Regressão de contrato | Node.js test runner |

## Evidência de teste

A suíte executável está em `tests/demo-contract.test.mjs`. A execução oficial e os resultados devem ser registrados no GitHub Actions. Não se atribuem resultados aprovados antes da execução.

## Limitações da avaliação

Esta revisão não é pentest, não inclui DAST em ambiente publicado, não valida configuração interna da conta Vercel, não inspeciona serviços externos e não oferece garantia de ausência de vulnerabilidades.

## Estado

**IMPLEMENTAÇÃO DE CONTROLES: registrada.**  
**EXECUÇÃO CI: pendente.**  
**HOMOLOGAÇÃO INTERNA: pendente de evidências.**  
**CERTIFICAÇÃO EXTERNA: não reivindicada.**
