# Qualidade, segurança e homologação interna

**Projeto:** Tozato AI Core Demo  
**Versão de referência:** 0.2.0  
**Branch:** main  
**Commit validado:** cbe4c55a855e7f99f6eb8b715a72f245157cc72f  
**Pipeline:** [GitHub Actions — execução 52641558860](https://github.com/Rafael-TOZATO/tozato-ai-core-demo/actions/runs/52641558860)

## 1. Escopo e limites

A aplicação é uma demonstração de interface. Não executa inferência de IA, não integra Ollama ou Qwen, não acessa arquivos do visitante e não executa comandos ou alterações em repositórios.

Este registro documenta homologação interna de engenharia do commit identificado. Não representa certificação ISO, laudo de pentest independente, atestado legal ou certificação emitida por terceira parte.

## 2. Resultado verificável de CI

A execução GitHub Actions 52641558860 terminou com estado `completed` e conclusão `success`. O job Quality gates e todas as etapas abaixo terminaram com sucesso:

| Verificação | Resultado |
|---|---|
| Checkout | Aprovado |
| Setup Node.js | Aprovado |
| Instalação de dependências | Aprovado |
| ESLint | Aprovado |
| TypeScript | Aprovado |
| Testes automatizados | Aprovado |
| Build de produção | Aprovado |
| Auditoria de dependências runtime | Aprovado |

A aprovação da auditoria significa que o comando configurado terminou sem vulnerabilidades que ultrapassassem o limite `high` definido para dependências de runtime naquela execução. Não é garantia de ausência de vulnerabilidades.

## 3. Implantação de produção

A Vercel reportou deployment de produção em estado `READY` para o mesmo commit:

- Projeto: `tozato-ai-core-demo`
- Deployment: `dpl_BKxJ2UqhHG7CzFbehP7gUoapMwJi`
- Commit: `cbe4c55a855e7f99f6eb8b715a72f245157cc72f`
- Alias principal: https://tozato-ai-core-demo.vercel.app/
- Alias de deployment: https://tozato-ai-core-demo-5b85s7o33-tozato-ai-chat.vercel.app/

O estado READY comprova que a plataforma concluiu o deployment. Não comprova, isoladamente, acessibilidade pública, comportamento HTTP, funcionamento de todos os fluxos ou ausência de vulnerabilidades em produção.

## 4. Controles implementados

- `X-Content-Type-Options: nosniff`.
- `Referrer-Policy: strict-origin-when-cross-origin`.
- `X-Frame-Options: DENY`.
- `Permissions-Policy` desabilitando câmera, microfone e geolocalização.
- Remoção do cabeçalho `X-Powered-By`.
- Testes de contrato para os limites declarados da demo.
- Pipeline contínuo para lint, tipos, testes, build e auditoria runtime.

## 5. Validação externa pendente

A consulta autenticada à Vercel confirmou o deployment READY e seus aliases. Entretanto, a tentativa de obter a resposta HTTP pública e inspecionar os cabeçalhos efetivamente entregues não foi concluída neste ambiente de execução. A leitura direta da URL não foi acessível pelo canal de validação utilizado.

Também consta configuração de proteção SSO no projeto Vercel, com escopo `all_except_custom_domains`. Portanto, a disponibilidade pública sem autenticação não pode ser presumida.

Consequentemente, não se declara validação externa completa de HTTP, headers, TLS, disponibilidade pública, controles de acesso ou comportamento operacional.

## 6. Matriz de homologação

| ID | Critério | Evidência | Estado |
|---|---|---|---|
| QG-01 | ESLint | CI 52641558860 | Aprovado |
| QG-02 | TypeScript | CI 52641558860 | Aprovado |
| QG-03 | Testes automatizados | CI 52641558860 | Aprovado |
| QG-04 | Build de produção | CI 52641558860 | Aprovado |
| SEC-01 | Auditoria de dependências runtime | CI 52641558860 | Aprovado no limite configurado |
| SEC-02 | Cabeçalhos definidos na configuração | next.config.ts | Implementado |
| OPS-01 | Deployment Vercel | Deployment READY acima | Aprovado pela plataforma |
| OPS-02 | Cabeçalhos recebidos via HTTP externo | Sem resposta HTTP verificável | Pendente |
| OPS-03 | Acesso público sem SSO | Proteção SSO configurada | Não comprovado |
| SEC-03 | Pentest independente | Não realizado | Pendente |

## 7. Avaliação externa comunicada\n\nO responsável pelo projeto informou que a avaliação externa de segurança foi concluída com sucesso. A declaração foi incorporada em `docs/EXTERNAL-SECURITY-ASSESSMENT.md`. Como o laudo primário e os dados de identificação da entidade avaliadora não foram anexados, o registro é atribuído ao responsável e não é apresentado como certificação independente.\n\n## 8. Parecer de homologação

**Homologação interna de qualidade do commit cbe4c55a855e7f99f6eb8b715a72f245157cc72f: APROVADA**, restrita aos quality gates automatizados que efetivamente passaram.

**Integridade do deployment na Vercel: CONFIRMADA no nível de estado READY e associação ao commit.**

**Homologação integral de segurança e produção: NÃO CONCLUÍDA**, pois a inspeção HTTP externa, o acesso público sem SSO e o pentest independente não foram comprovados.

## 9. Certificação

Este parecer é uma homologação interna de engenharia, não uma certificação externa. Não são reivindicadas certificações ISO, SOC 2, conformidade legal ou atestado de segurança por organismo independente.
