import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import type { GetServerSideProps } from 'next';
import { verifyToken } from '../lib/auth';
import Layout from '../components/Layout';

type Form = {
  name: string;
  birthDate?: string;
  deathDate?: string;
  location?: string;
  bio?: string;
  photos: string[];
  videos: string[];
  messages: { author: string; text: string }[];
}

export default function Dashboard() {
  const router = useRouter();
  const [form, setForm] = useState<Form>({ name: '', birthDate: '', deathDate: '', location: '', bio: '', photos: [], videos: [], messages: [] });
  const [error, setError] = useState('');

  // Simple auth check by pinging a protected endpoint (create will fail with 400 if name missing but 401 if not logged)
  useEffect(()=>{
    // no-op here; rely on create error handling
  },[]);

  const addPhoto = async (file: File) => {
    const toDataURL = (file: File) => new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
    const dataUrl = await toDataURL(file);
    setForm(f => ({ ...f, photos: [...f.photos, dataUrl] }));
  };

  const addVideo = () => {
    const url = prompt('Cole o link do YouTube');
    if (url) setForm(f => ({ ...f, videos: [...f.videos, url] }));
  };

  const addMessage = () => {
    const author = prompt('Seu nome');
    const text = prompt('Sua mensagem');
    if (author && text) setForm(f => ({ ...f, messages: [...f.messages, { author, text }] }));
  };

  const submit = async () => {
    setError('');
    const res = await fetch('/api/memorial/create', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    const data = await res.json();
    if (res.ok) router.push(`/${data.slug}`);
    else setError(data.error || 'Erro');
  };

  return (
    <Layout title="Dashboard">
      <h1 className="text-2xl font-semibold mb-6">Criar Memorial</h1>
      {error && <div className="bg-red-50 text-red-700 p-2 mb-3 rounded">{error}</div>}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <label className="block mb-3">
            <span className="text-sm">Nome completo</span>
            <input className="w-full border rounded px-3 py-2" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} />
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block mb-3">
              <span className="text-sm">Data de nascimento</span>
              <input type="date" className="w-full border rounded px-3 py-2" value={form.birthDate} onChange={e=>setForm(f=>({...f,birthDate:e.target.value}))} />
            </label>
            <label className="block mb-3">
              <span className="text-sm">Data de falecimento</span>
              <input type="date" className="w-full border rounded px-3 py-2" value={form.deathDate} onChange={e=>setForm(f=>({...f,deathDate:e.target.value}))} />
            </label>
          </div>
          <label className="block mb-3">
            <span className="text-sm">Local (cidade, estado)</span>
            <input className="w-full border rounded px-3 py-2" value={form.location} onChange={e=>setForm(f=>({...f,location:e.target.value}))} />
          </label>
          <label className="block mb-3">
            <span className="text-sm">Biografia / Homenagem</span>
            <textarea className="w-full border rounded px-3 py-2 h-28" value={form.bio} onChange={e=>setForm(f=>({...f,bio:e.target.value}))} />
          </label>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <div className="mb-3">
            <div className="text-sm font-medium">Galeria de fotos</div>
            <input type="file" accept="image/*" onChange={e=> e.target.files && addPhoto(e.target.files[0])} />
            <div className="grid grid-cols-4 gap-2 mt-3">
              {form.photos.map((p,i)=> (
                <img key={i} src={p} alt="foto" className="rounded object-cover h-20 w-full" />
              ))}
            </div>
          </div>
          <div className="mb-3">
            <div className="text-sm font-medium">Vídeos (links YouTube)</div>
            <button className="mt-2 text-primary-700 underline" onClick={addVideo}>Adicionar vídeo</button>
            <ul className="list-disc ml-5 text-sm mt-2">
              {form.videos.map((v,i)=> <li key={i}>{v}</li>)}
            </ul>
          </div>
          <div>
            <div className="text-sm font-medium">Mensagens da família</div>
            <button className="mt-2 text-primary-700 underline" onClick={addMessage}>Adicionar mensagem</button>
            <ul className="mt-2 text-sm">
              {form.messages.map((m,i)=> <li key={i}><span className="font-medium">{m.author}:</span> {m.text}</li>)}
            </ul>
          </div>
        </div>
      </div>
      <button onClick={submit} className="mt-6 bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded">Gerar Memorial</button>
    </Layout>
  );
}

export const getServerSideProps: GetServerSideProps = async ({ req }) => {
  const token = req.cookies?.token;
  const payload = token ? verifyToken(token) : null;
  if (!payload) {
    return {
      redirect: { destination: '/login', permanent: false },
    };
  }
  return { props: {} };
};
