import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'LicitaRadar | Inteligência e Radar de Editais em Tempo Real',
  description: 'Pesquise licitações em todo o Brasil, acompanhe editais no PNCP e gerencie suas disputas com funil inteligente.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className="bg-slate-950 text-slate-100 min-h-screen antialiased">
        {children}
      </body>
    </html>
  );
}
