import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Moriva | Seu lar, no seu ritmo',
  description: 'Planeje sua casa, organize suas compras e cuide do seu orçamento em um só lugar.'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
