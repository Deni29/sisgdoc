# Remediação de segurança — 27/12/2026

## Dependências

O Dependabot identificou 288 alertas abertos: 144 em package-lock.json e 144 em yarn.lock. O npm audit original encontrou 28 pacotes vulneráveis (5 críticos, 15 altos, 7 moderados e 1 baixo). A contagem do npm é diferente da contagem de avisos por manifesto do GitHub.

- Next.js 14 -> 15.5.31, React 19, Auth.js 5 beta.32, Prisma 6.19.3, Zod 4, bcrypt 6 e ferramentas associadas actualizados.
- Dependências não utilizadas removidas; npm tornou-se o único gestor, e o lockfile Yarn duplicado foi removido.
- Overrides limitados para PostCSS de Next.js e as versões corrigidas de deepmerge-ts e effect de @prisma/config. Validados com o CLI Prisma (schema, generate e migrate diff sem conexão à base).
- Migrados parâmetros assíncronos de rotas e formulários React 19; middleware Node suportado pelo Next 15.5. As fontes são empacotadas localmente para builds reproduzíveis.

## Autenticação e segredos

A versão anterior incluía um ficheiro .env versionado. Foi removido da árvore de trabalho e ignorado; somente .env.example com valores vazios permanece. **Trate os segredos anteriores como comprometidos.** A remoção não apaga o histórico Git.
Antes da integração/implantação, revogue ou rode as credenciais da base de dados e o segredo de autenticação no fornecedor, actualize os ambientes e invalide as sessões antigas. Avalie a limpeza coordenada do histórico do Git com os colaboradores; não foi efectuada reescrita de histórico.

A autenticação anterior comparava palavras-passe em texto simples. A verificação passou a usar bcrypt, rejeitando hashes inválidos, texto simples e valores que excedam o limite de 72 bytes. O token recebe apenas os campos públicos necessários do utilizador. As consultas de selecção de utilizadores não enviam palavras-passe para os componentes client-side.

As mutações e consultas protegidas passaram a exigir sessão no servidor; não dependem unicamente do middleware. A rota de handlers Auth.js, anteriormente vazia, agora exporta GET e POST.

## Limites e verificação antes do merge

Não houve acesso à base real, execução de seed, redefinição de palavras-passe nem alteração de credenciais em serviços externos. O esquema e as migrações existentes permanecem inalterados. Testar login com uma conta bcrypt, criação/alteração/remoção de documentos e permissões por grupo numa base isolada antes de integrar. A política existente de acesso de utilizadores autenticados foi mantida; a autorização por grupo/recurso merece uma revisão separada, assim como o fluxo de recuperação de conta e o armazenamento efectivo dos ficheiros carregados.

O encerramento dos alertas Dependabot depende da integração e de uma nova análise da branch principal. Nenhum alerta foi dispensado.
