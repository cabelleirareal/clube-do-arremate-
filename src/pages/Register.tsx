import { useState } from 'react';
import { registerUser } from '../lib/auth';
import { Link } from 'react-router-dom';

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await registerUser(email, password, name);
    } catch (err: any) {
      console.error(err);
      if (err.code === 'auth/operation-not-allowed') {
        setError('O provedor de login (E-mail/Senha) não está habilitado no Console do Firebase. Por favor, habilite-o em Authentication > Sign-in method.');
      } else if (err.code === 'auth/email-already-in-use') {
        setError('Este e-mail já está em uso. Tente fazer login ou use outro e-mail.');
      } else {
        setError('Erro ao criar conta. Tente novamente.');
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-brand-dark p-6">
      <div className="bg-white p-12 rounded-sm shadow-2xl w-full max-w-md">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-serif font-bold text-brand-dark">CLUBE DO ARREMATE</h1>
          <p className="text-brand-gold font-medium tracking-widest mt-2 uppercase text-xs">Nova Conta</p>
        </div>
        
        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-sm text-sm mb-6 border-l-4 border-red-600">
            {error}
            {error.includes('Authentication') && (
              <div className="mt-2 pt-2 border-t border-red-100 text-xs">
                <strong>Como resolver:</strong> Acesse o Console do Firebase, vá em <strong>Authentication</strong> &gt; <strong>Sign-in method</strong> e habilite o provedor <strong>E-mail/Senha</strong>.
              </div>
            )}
          </div>
        )}
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Nome Completo</label>
            <input 
              type="text" 
              required 
              className="w-full border-gray-200 focus:border-brand-gold focus:ring-0 p-3 bg-gray-50"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">E-mail</label>
            <input 
              type="email" 
              required 
              className="w-full border-gray-200 focus:border-brand-gold focus:ring-0 p-3 bg-gray-50"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Senha</label>
            <input 
              type="password" 
              required 
              className="w-full border-gray-200 focus:border-brand-gold focus:ring-0 p-3 bg-gray-50"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          
          <button className="w-full bg-brand-dark text-brand-off-white py-4 font-bold hover:bg-brand-graphite transition-all">
            CRIAR CONTA
          </button>
        </form>
        
        <div className="mt-8 text-center">
          <p className="text-sm text-gray-500">
            Já possui conta? <Link to="/login" className="text-brand-gold font-bold hover:underline">Fazer login</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
