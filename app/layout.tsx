import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ConectaTrampo — oportunidades em Joinville',
  description: 'Encontre oportunidades de trabalho, freelances e profissionais em Joinville, SC.',
  appleWebApp: { title: 'ConectaTrampo' },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}<script src="/ptr.js" data-cor="#6544d8" data-fundo="#ffffff" defer /></body></html>;
}
