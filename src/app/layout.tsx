import type { Metadata, Viewport } from 'next';
import './globals.css';
import PwaRegister from '@/components/pwa-register';

export const metadata: Metadata = {
  title: 'Moriva | Seu lar, no seu ritmo',
  description: 'Seu assistente pessoal para organizar, planejar e cuidar da casa.',
  manifest: '/manifest.webmanifest',
  applicationName: 'Moriva',
  appleWebApp: {
    capable: true,
    title: 'Moriva',
    statusBarStyle: 'default'
  },
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    shortcut: '/icon.svg'
  }
};

export const viewport: Viewport = {
  themeColor: '#24483e',
  colorScheme: 'light dark'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body><PwaRegister/>{children}</body></html>;
}
