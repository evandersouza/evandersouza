import Head from 'next/head';
import Link from 'next/link';
import { ReactNode } from 'react';

export default function Layout({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <>
      <Head>
        <title>{title ? `${title} | Memorial Virtual` : 'Memorial Virtual'}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Crie homenagens eternas para entes queridos com páginas de memorial bonitas e compartilháveis." />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:wght@400;600;700&display=swap" rel="stylesheet" />
      </Head>
      <header className="bg-white shadow">
        <div className="container-narrow py-4 flex items-center justify-between">
          <Link href="/" className="text-xl font-semibold text-primary-700">
            Memorial Virtual
          </Link>
          <nav className="space-x-4 text-sm">
            <Link href="/" className="hover:underline">Início</Link>
            <Link href="/checkout" className="hover:underline">Planos</Link>
            <Link href="/login" className="hover:underline">Entrar</Link>
          </nav>
        </div>
      </header>
      <main className="container-narrow py-8">{children}</main>
      <footer className="border-t mt-8">
        <div className="container-narrow py-6 text-sm text-gray-600">
          © {new Date().getFullYear()} Memorial Virtual. Com carinho e respeito.
        </div>
      </footer>
    </>
  );
}
