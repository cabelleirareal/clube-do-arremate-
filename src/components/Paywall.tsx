import { useAuth } from '../hooks/useAuth';
import { ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';

interface PaywallProps {
  type: 'DOSSIER' | 'ANALYSIS' | 'LIMIT';
}

export default function Paywall({ type }: PaywallProps) {
  const { profile } = useAuth();

  const content = {
    DOSSIER: {
      title: 'Dossiê Completo Bloqueado',
      desc: 'Para acessar a análise jurídica detalhada, score estratégico e recomendações de lance, você precisa de um plano ativo.',
      cta: 'ASSINAR PLANO PRO'
    },
    ANALYSIS: {
      title: 'Análise Técnica Exclusiva',
      desc: 'Sua cota de análise gratuita foi utilizada. Evolua para o Plano Pro e tenha acesso a até 30 análises mensais.',
      cta: 'FAZER UPGRADE AGORA'
    },
    LIMIT: {
      title: 'Limite Mensal Atingido',
      desc: 'Você atingiu o limite de análises do seu plano atual. Mude para o Plano Advisory para acesso ilimitado.',
      cta: 'MUDAR PARA ADVISORY'
    }
  }[type];

  return (
    <div className="bg-brand-dark border-2 border-brand-gold p-12 text-center rounded-sm shadow-2xl max-w-2xl mx-auto my-12 relative overflow-hidden">
      <div className="absolute -top-10 -right-10 opacity-10">
        <ShieldAlert className="w-48 h-48 text-brand-gold" />
      </div>
      
      <div className="relative z-10">
        <div className="w-16 h-16 bg-brand-gold/10 flex items-center justify-center rounded-full mx-auto mb-6">
          <ShieldAlert className="w-8 h-8 text-brand-gold" />
        </div>
        
        <h2 className="text-3xl font-serif font-bold text-brand-off-white mb-4">{content.title}</h2>
        <p className="text-gray-400 mb-10 leading-relaxed max-w-md mx-auto">
          {content.desc}
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link 
            to="/billing" 
            className="bg-brand-gold text-brand-dark px-10 py-4 font-bold hover:bg-brand-gold-light transition-all"
          >
            {content.cta}
          </Link>
          <button className="border border-white/20 text-white px-10 py-4 font-bold hover:bg-white/5 transition-all">
            FALAR COM CONSULTOR
          </button>
        </div>
        
        <p className="mt-8 text-xs text-gray-500 uppercase tracking-widest">
          Clube do Arremate • Inteligência Patrimonial
        </p>
      </div>
    </div>
  );
}
