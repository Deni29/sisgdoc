import bcrypt from 'bcrypt';

// bcrypt only processes the first 72 UTF-8 bytes. Never silently truncate.
export async function verifyPassword(password: string, storedHash: string): Promise<boolean> {
    if (password.length < 8 || Buffer.byteLength(password, 'utf8') > 72) return false;
    if (!/^\$2[ab]\$\d{2}\$[./A-Za-z0-9]{53}$/.test(storedHash)) return false;
    try {
        return await bcrypt.compare(password, storedHash);
    } catch {
        return false;
    }
}
