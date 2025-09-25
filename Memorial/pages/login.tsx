import { useRouter } from 'next/router';
import { useState } from 'react';
import Layout from '../components/Layout';

export default function Login() {
  const [email, setEmail] = useState('demo@memorial.com');
  const [password, setPassword] = useState('demo');
  const [mode, setMode] = useState<'login'|'register'>('login');
  const [error, setError] = useState('');
  const router = useRouter();

  const submit = async () => {
    setError('');
    const url = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
    const res = await fetch(url, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    if (res.ok) router.push('/dashboard');
    else setError((await res.json()).error || 'Erro');
  };

  return (
    <Layout title="Entrar">
      <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow">
        <h1 className="text-xl font-semibold mb-4">{mode==='login'? 'Entrar' : 'Criar conta'}</h1>
        {router.query.paid && <div className="bg-green-50 text-green-700 p-2 mb-3 rounded">Pagamento confirmado. Crie sua conta para continuar.</div>}
        {error && <div className="bg-red-50 text-red-700 p-2 mb-3 rounded">{error}</div>}
        <label className="block mb-3">
          <span className="text-sm">E-mail</span>
          <input className="w-full border rounded px-3 py-2" value={email} onChange={e=>setEmail(e.target.value)} />
        </label>
        <label className="block mb-4">
          <span className="text-sm">Senha</span>
          <input type="password" className="w-full border rounded px-3 py-2" value={password} onChange={e=>setPassword(e.target.value)} />
        </label>
        <button onClick={submit} className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded w-full">Continuar</button>
        <div className="text-sm text-center mt-3">
          {mode==='login' ? (
            <button className="underline" onClick={()=>setMode('register')}>Não tem conta? Criar conta</button>
          ) : (
            <button className="underline" onClick={()=>setMode('login')}>Já tem conta? Entrar</button>
          )}
        </div>
      </div>
    </Layout>
  );
}

