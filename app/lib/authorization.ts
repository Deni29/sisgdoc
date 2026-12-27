import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import { cache } from 'react';

// Check the actual session at the server-side data/mutation boundary.
export const requireSession = cache(async () => {
    const session = await auth();
    if (!session?.user?.email) redirect('/');
    return session;
});
