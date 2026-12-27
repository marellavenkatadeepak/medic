import './base.css';

export const metadata = { title: 'MediChain AI | ICDDS 2026 research preview' };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
