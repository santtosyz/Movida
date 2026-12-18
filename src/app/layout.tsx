import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'MOVIDA | Gestão inteligente da casa',
  description: 'Inventário, compras, preços, orçamento e manutenção da sua casa em um só lugar.'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
