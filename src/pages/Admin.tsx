import { useState } from 'react';
import { seedInitialData } from '../lib/seed';
import { Database, Plus, Users, LayoutGrid, Settings, CheckCircle2 } from 'lucide-react';

export default function Admin() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSeed = async () => {
    setLoading(true);
    try {
      await seedInitialData();
      setSuccess(true);
      setTimeout(() => setSuccess(false), 5000);
    } catch (error) {
      console.error("Error seeding data:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-serif font-bold text-brand-dark">Painel Administrativo</h1>
          <p className="text-gray-500 mt-1">Gestão de oportunidades, análises e usuários.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-8 border border-gray-100 shadow-sm space-y-6">
          <div className="flex items-center gap-3 text-brand-gold">
            <Database className="w-6 h-6" />
            <h2 className="text-xl font-serif font-bold text-brand-dark">Dados Iniciais</h2>
          </div>
          <p className="text-sm text-gray-500 leading-relaxed">
            Popule o banco de dados com exemplos de imóveis e dossiês para demonstração.
          </p>
          <button 
            onClick={handleSeed}
            disabled={loading}
            className="w-full bg-brand-dark text-white py-3 font-bold hover:bg-brand-graphite transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? 'Semeando...' : success ? <><CheckCircle2 className="w-4 h-4" /> Dados Semeados</> : 'Semear Dados Iniciais'}
          </button>
        </div>

        <div className="bg-white p-8 border border-gray-100 shadow-sm space-y-6">
          <div className="flex items-center gap-3 text-brand-gold">
            <Plus className="w-6 h-6" />
            <h2 className="text-xl font-serif font-bold text-brand-dark">Nova Oportunidade</h2>
          </div>
          <p className="text-sm text-gray-500 leading-relaxed">
            Cadastre um novo imóvel em leilão e inicie o processo de análise técnica.
          </p>
          <button className="w-full border border-brand-dark text-brand-dark py-3 font-bold hover:bg-brand-dark hover:text-white transition-all">
            CADASTRAR IMÓVEL
          </button>
        </div>

        <div className="bg-white p-8 border border-gray-100 shadow-sm space-y-6">
          <div className="flex items-center gap-3 text-brand-gold">
            <Users className="w-6 h-6" />
            <h2 className="text-xl font-serif font-bold text-brand-dark">Usuários e Planos</h2>
          </div>
          <p className="text-sm text-gray-500 leading-relaxed">
            Gerencie permissões, assinaturas e métricas de consumo da plataforma.
          </p>
          <button className="w-full border border-brand-dark text-brand-dark py-3 font-bold hover:bg-brand-dark hover:text-white transition-all">
            GERENCIAR USUÁRIOS
          </button>
        </div>
      </div>

      <div className="bg-white border border-gray-200">
        <div className="p-6 border-b border-gray-200 flex justify-between items-center">
          <h3 className="text-lg font-serif font-bold text-brand-dark">Últimas Oportunidades Cadastradas</h3>
          <div className="flex gap-2">
            <button className="p-2 hover:bg-gray-100 rounded-sm"><LayoutGrid className="w-4 h-4" /></button>
            <button className="p-2 hover:bg-gray-100 rounded-sm"><Settings className="w-4 h-4" /></button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                <th className="px-6 py-4">Imóvel</th>
                <th className="px-6 py-4">Cidade/UF</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Score</th>
                <th className="px-6 py-4">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              <tr className="text-sm">
                <td className="px-6 py-4 font-medium">Apartamento Jardins</td>
                <td className="px-6 py-4 text-gray-500">São Paulo/SP</td>
                <td className="px-6 py-4"><span className="text-green-600 font-bold">ANALISADO</span></td>
                <td className="px-6 py-4 font-bold">82</td>
                <td className="px-6 py-4 text-brand-gold font-bold cursor-pointer hover:underline">Editar</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
