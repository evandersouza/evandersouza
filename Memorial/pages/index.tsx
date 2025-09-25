import Link from 'next/link';
import Layout from '../components/Layout';

export default function Home() {
  return (
    <Layout>
      <section className="text-center py-16">
        <h1 className="text-4xl md:text-5xl font-bold text-primary-800">Memorial Virtual</h1>
        <p className="mt-4 text-lg text-gray-700 max-w-2xl mx-auto">
          Crie homenagens eternas para quem você ama. Compartilhe histórias, fotos e mensagens em um espaço acolhedor e bonito.
        </p>
        <div className="mt-8 space-x-4">
          <Link href="/checkout" className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-md">Assinar Plano</Link>
          <Link href="/login" className="border border-primary-600 text-primary-700 hover:bg-primary-100 px-6 py-3 rounded-md">Comece Agora</Link>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-6 mt-12">
        {[{t:'Escolha o plano',d:'Selecione um plano que caiba no seu momento.'},{t:'Insira informações',d:'Conte a história, faça upload das fotos e vídeos.'},{t:'Compartilhe o memorial',d:'Um link público bonito para família e amigos.'}].map((s,i)=> (
          <div key={i} className="bg-white rounded-lg shadow p-6">
            <div className="text-primary-600 font-semibold">{i+1}. {s.t}</div>
            <p className="text-gray-700 mt-2">{s.d}</p>
          </div>
        ))}
      </section>
    </Layout>
  );
}

