const bcrypt = require('bcrypt');
const { PrismaClient } = require('@prisma/client');
const {
  utilizadores,
  perfis,
  gruposUtilizadores,
  permissoes,
  documentos,
  telefones,
  departamentos,
  auditorias,
} = require('../app/lib/placeholder-data'); // Supondo que você tenha salvo os dados fictícios em um arquivo chamado data.js

const prisma = new PrismaClient();

async function seed() {
  try {
    const password = process.env.SEED_PASSWORD;
    if (process.env.NODE_ENV === "production" || !password || password.length < 12 || Buffer.byteLength(password, "utf8") > 72) {
      throw new Error("Seed apenas para desenvolvimento: defina SEED_PASSWORD (12+ caracteres, máximo 72 bytes).");
    }
    // Inserir dados de grupos de utilizadores
    await prisma.grupoUtilizadores.createMany({ data: gruposUtilizadores });

    // Inserir dados de departamentos
    await prisma.departamento.createMany({ data: departamentos });

    // Inserir dados de utilizadores
    await prisma.utilizador.createMany({
      data: await Promise.all(utilizadores.map(async user => ({ ...user, palavra_passe: await bcrypt.hash(password, 12) }))),
    });

    // Inserir dados de perfis
    await prisma.perfil.createMany({ data: perfis });

    // Inserir dados de permissões
    await prisma.permissoes.createMany({ data: permissoes });

    // Inserir dados de documentos
    await prisma.documento.createMany({ data: documentos });

    // Inserir dados de telefones
    await prisma.telefone.createMany({ data: telefones });

    // Inserir dados de auditorias
    await prisma.auditoria.createMany({ data: auditorias });

    console.log('Dados inseridos com sucesso!');
  } catch (error) {
    console.error('Erro ao inserir os dados de demonstração.');
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}

// Executar a função de seed
seed();