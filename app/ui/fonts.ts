import localFont from 'next/font/local';

// Use the same font families bundled from npm rather than downloading during builds.
export const inter = localFont({
    src: '../../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
    weight: '100 900',
    display: 'swap',
});
export const lusitana = localFont({
    src: [
        { path: '../../node_modules/@fontsource/lusitana/files/lusitana-latin-400-normal.woff2', weight: '400' },
        { path: '../../node_modules/@fontsource/lusitana/files/lusitana-latin-700-normal.woff2', weight: '700' },
    ],
    display: 'swap',
});
