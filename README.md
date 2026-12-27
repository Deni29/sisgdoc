# SisGDoc

Sistema de gestão de documentos com Next.js, Prisma (MySQL) e Auth.js.

## Desenvolvimento

Use Node.js 22.22.2 (ficheiro `.nvmrc`) e o npm como único gestor de dependências.

```sh
npm ci
cp .env.example .env
```

Preencha localmente `DATABASE_URL` com a ligação à sua base MySQL de desenvolvimento e `AUTH_SECRET` com um segredo novo, gerado de forma segura (por exemplo, `openssl rand -hex 32`). Nunca adicione os valores reais ao Git. Configure o endereço de autenticação/host de confiança para a sua infraestrutura de implantação de acordo com a documentação do Auth.js.

```sh
npx prisma validate
npx prisma generate
npm run dev
```

Abra http://localhost:3000. As fontes Inter e Lusitana são distribuídas via npm e compiladas localmente, sem pedidos ao Google durante o build.

## Validação

```sh
npm audit
npm ls --all
npm run typecheck
npm run lint
npm test
npm run build
```

Com a versão de produção a correr localmente, execute `npm run test:security`. O teste verifica a página de login e os redireccionamentos sem sessão (não usa uma base real).

## Base de dados e autenticação

Não foram alterados o esquema MySQL nem as migrações Prisma existentes. O seed é apenas para uma base isolada de desenvolvimento e requer uma variável `SEED_PASSWORD` escolhida pelo operador, com pelo menos 12 caracteres e até 72 bytes UTF-8. Não execute o seed sobre dados existentes.

As palavras-passe são verificadas exclusivamente com bcrypt; contas antigas que ainda tenham valores em texto simples requerem redefinição segura por um administrador antes da integração. O cadastro público e a recuperação automática de palavras-passe ainda não estão implementados. Não existe fallback para palavras-passe em texto simples.

Consulte [SECURITY.md](SECURITY.md) para os passos de segurança necessários antes da integração.
