import Head from 'next/head';
import { GetServerSideProps } from 'next';
import Layout from '../components/Layout';
import { db, Memorial } from '../lib/db';

export const getServerSideProps: GetServerSideProps = async ({ params }) => {
  const slug = params?.slug as string;
  const memorial = db.getMemorials().find(m => m.slug === slug) || null;
  if (!memorial) return { notFound: true };
  return { props: { memorial } };
};

export default function MemorialPage({ memorial }: { memorial: Memorial }) {
  const title = `${memorial.name} (${memorial.birthDate || ''} – ${memorial.deathDate || ''})`;
  const shareDesc = memorial.bio?.slice(0, 140) || `Memorial de ${memorial.name}`;
  const banner = memorial.photos[1] || 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=1600&q=60';
  const avatar = memorial.photos[0];

  return (
    <Layout title={memorial.name}>
      <Head>
        <meta property="og:title" content={title} />
        <meta property="og:description" content={shareDesc} />
      </Head>

      {/* Hero banner com avatar sobreposto */}
      <div className="relative rounded-2xl overflow-hidden shadow">
        <div className="h-48 md:h-60 w-full bg-center bg-cover" style={{ backgroundImage: `url(${banner})` }} />
        {avatar && (
          <img
            src={avatar}
            alt={memorial.name}
            className="absolute left-1/2 -bottom-12 -translate-x-1/2 h-32 w-32 md:h-40 md:w-40 rounded-full object-cover ring-8 ring-white shadow-xl"
          />
        )}
      </div>
      <div className="h-12" />

      {/* Cabeçalho central com tipografia elegante */}
      <section className="text-center">
        <h1 className="text-4xl md:text-5xl font-serif-display text-gray-900">{memorial.name}</h1>
        <div className="text-gray-600 mt-2">
          {memorial.birthDate} {memorial.birthDate || memorial.deathDate ? '—' : ''} {memorial.deathDate}
        </div>
        {memorial.location && (
          <div className="text-gray-600">{memorial.location}</div>
        )}
        <div className="mt-4 flex items-center justify-center gap-3">
          <button className="px-4 py-2 rounded-full border text-gray-700 bg-white shadow-sm hover:bg-gray-50">
            🌸 Enviar flores
          </button>
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(typeof window === 'undefined' ? '' : window.location.href)}`}
            target="_blank" rel="noreferrer"
            className="px-4 py-2 rounded-full border text-gray-700 bg-white shadow-sm hover:bg-gray-50"
          >
            Compartilhar no Facebook
          </a>
        </div>
      </section>

      {/* Tabs de navegação âncora */}
      <nav className="mt-8 flex flex-wrap items-center justify-center gap-3">
        {[
          { id: 'obituario', label: '📖 Obituário' },
          { id: 'fotos', label: '🖼️ Fotos' },
          { id: 'videos', label: '🎥 Vídeos' },
          { id: 'mural', label: '📝 Memory Wall' },
        ].map(t => (
          <a key={t.id} href={`#${t.id}`} className="px-5 py-3 rounded-xl border bg-white shadow hover:shadow-md text-gray-700">
            {t.label}
          </a>
        ))}
      </nav>

      {/* Conteúdo */}
      <article className="mt-10 bg-white rounded-2xl shadow p-6 md:p-10">
        {memorial.bio && (
          <section id="obituario">
            <h2 className="text-2xl font-semibold mb-4">Obituário</h2>
            <p className="text-lg leading-8 text-gray-800 whitespace-pre-line first-letter:text-5xl first-letter:font-serif first-letter:float-left first-letter:mr-2 first-letter:leading-[0.9]">
              {memorial.bio}
            </p>
          </section>
        )}

        {memorial.photos.length > 0 && (
          <section id="fotos" className="mt-10">
            <h2 className="text-2xl font-semibold mb-4">Fotos</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {memorial.photos.map((p, i) => (
                <img key={i} src={p} className="rounded-xl object-cover w-full h-36 md:h-40" alt="galeria" />
              ))}
            </div>
          </section>
        )}

        {memorial.videos.length > 0 && (
          <section id="videos" className="mt-10">
            <h2 className="text-2xl font-semibold mb-4">Vídeos</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {memorial.videos.map((v, i) => (
                <div key={i} className="aspect-video">
                  <iframe src={v.includes('embed') ? v : v.replace('watch?v=', 'embed/')} className="w-full h-full rounded-xl" allowFullScreen></iframe>
                </div>
              ))}
            </div>
          </section>
        )}

        <section id="mural" className="mt-10">
          <h2 className="text-2xl font-semibold mb-4">Mural de mensagens</h2>
          <MessageForm slug={memorial.slug} />
          <ul className="mt-4 space-y-3">
            {memorial.messages.map((m, i) => (
              <li key={i} className="bg-primary-50 rounded-xl p-4">
                <div className="text-sm text-gray-600">{new Date(m.createdAt).toLocaleString()} • {m.author}</div>
                <div className="mt-1">{m.text}</div>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </Layout>
  );
}

function MessageForm({ slug }: { slug: string }) {
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const body = Object.fromEntries(fd.entries());
    const res = await fetch('/api/memorial/message', { method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({ slug, author: body.author, text: body.text }) });
    if (res.ok) location.reload();
  };
  return (
    <form onSubmit={submit} className="flex flex-col md:flex-row gap-2">
      <input name="author" placeholder="Seu nome" className="border rounded px-3 py-2 flex-1" required />
      <input name="text" placeholder="Sua mensagem" className="border rounded px-3 py-2 flex-[2]" required />
      <button className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded">Enviar</button>
    </form>
  );
}
