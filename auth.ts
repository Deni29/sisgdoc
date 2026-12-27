import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { authConfig } from './auth.config';
import { z } from 'zod';
import { PrismaClient } from '@prisma/client';
import { verifyPassword } from './app/lib/passwords';

const prisma = new PrismaClient();

async function getUser(email: string) {
    try {
        const user = await prisma.utilizador.findUnique({
            where: { email },
            select: { id: true, nome: true, email: true, palavra_passe: true },
        });
        return user;
    } catch (error) {
        console.error('Failed to fetch user:', error);
        throw new Error('Failed to fetch user.');
    }
}

export const { auth, signIn, signOut, handlers } = NextAuth({
    ...authConfig,
    providers: [
        Credentials({
            async authorize(credentials) {
                const parsedCredentials = z
                    .object({ email: z.string().email(), password: z.string().min(8) })
                    .safeParse(credentials);

                if (parsedCredentials.success) {
                    const { email, password } = parsedCredentials.data;
                    const user = await getUser(email);
                    if (!user) return null;
                    if (await verifyPassword(password, user.palavra_passe)) {
                        return { id: user.id, name: user.nome, email: user.email };
                    }
                }

                return null;
            },
        }),
    ],
});