import { useRouter } from 'next/router';
import { useState } from 'react';
import Layout from '../components/Layout';

export default function Checkout() {
  const [plan, setPlan] = useState<'simples'|'premium'>('simples');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const submit = async () => {
    setLoading(true);
    // Simulação de pagamento
    await new Promise(r => setTimeout(r, 1200));
    router.push('/login?paid=1');
  };

  return (
    <Layout title="Planos">
      <h1 className="text-2xl font-semibold mb-6">Escolha seu plano</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <label className={`block bg-white p-6 rounded-lg shadow cursor-pointer border ${plan==='simples'?'border-primary-500':'border-transparent'}`}>
          <input type="radio" className="hidden" name="plan" checked={plan==='simples'} onChange={()=>setPlan('simples')} />
          <div className="text-lg font-semibold">Plano Simples</div>
          <div className="text-gray-600">Memorial com fotos e biografia</div>
          <div className="text-2xl mt-2">R$ 19</div>
        </label>
        <label className={`block bg-white p-6 rounded-lg shadow cursor-pointer border ${plan==='premium'?'border-primary-500':'border-transparent'}`}>
          <input type="radio" className="hidden" name="plan" checked={plan==='premium'} onChange={()=>setPlan('premium')} />
          <div className="text-lg font-semibold">Plano Premium</div>
          <div className="text-gray-600">Fotos ilimitadas, vídeos e mural de mensagens</div>
          <div className="text-2xl mt-2">R$ 39</div>
        </label>
      </div>
      <button onClick={submit} disabled={loading} className="mt-8 bg-primary-600 hover:bg-primary-700 disabled:opacity-60 text-white px-6 py-3 rounded-md">
        {loading? 'Processando...' : 'Pagar e Continuar'}
      </button>
    </Layout>
  );
}

