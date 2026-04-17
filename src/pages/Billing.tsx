import { Check, Shield, Zap, Star } from 'lucide-react';

const plans = [
  {
    name: 'Free',
    price: 'R$ 0',
    desc: 'Para quem está começando a explorar o mercado.',
    features: [
      'Acesso ao Dashboard',
      'Visualização de Oportunidades',
      '1 Dossiê Completo Gratuito',
      'Filtros Básicos',
    ],
    cta: 'Plano Atual',
    current: true,
    color: 'border-gray-200'
  },
  {
    name: 'Pro',
    price: 'R$ 297',
    period: '/mês',
    desc: 'Para investidores ativos que buscam escala.',
    features: [
      'Até 30 Dossiês por mês',
      'Filtros Avançados',
      'Análise de Risco Completa',
      'Comparativos de Mercado',
      'Histórico de Análises',
      'Suporte via Chat',
    ],
    cta: 'ASSINAR AGORA',
    current: false,
    color: 'border-brand-gold shadow-xl scale-105 z-10',
    popular: true
  },
  {
    name: 'Advisory',
    price: 'Sob Consulta',
    desc: 'Acompanhamento personalizado de ponta a ponta.',
    features: [
      'Dossiês Ilimitados',
      'Recomendação Estratégica',
      'Suporte Prioritário 24/7',
      'Estruturação de Arrematação',
      'Análise Personalizada',
      'Consultoria Jurídica Direta',
    ],
    cta: 'FALAR COM CONSULTOR',
    current: false,
    color: 'border-brand-dark'
  }
];

export default function Billing() {
  return (
    <div className="space-y-12 py-8">
      <div className="text-center max-w-2xl mx-auto">
        <h1 className="text-4xl font-serif font-bold text-brand-dark mb-4">Escolha seu nível de inteligência</h1>
        <p className="text-gray-500">Planos desenhados para cada etapa da sua jornada como investidor em leilões.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {plans.map((plan, i) => (
          <div key={i} className={`bg-white p-10 border-2 rounded-sm flex flex-col relative ${plan.color}`}>
            {plan.popular && (
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-brand-gold text-brand-dark text-[10px] font-bold px-4 py-1 uppercase tracking-widest">
                Mais Popular
              </div>
            )}
            
            <div className="mb-8">
              <h3 className="text-2xl font-serif font-bold text-brand-dark mb-2">{plan.name}</h3>
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-bold text-brand-dark">{plan.price}</span>
                {plan.period && <span className="text-gray-400 text-sm font-medium">{plan.period}</span>}
              </div>
              <p className="text-sm text-gray-500 mt-4 leading-relaxed">{plan.desc}</p>
            </div>
            
            <div className="flex-1 space-y-4 mb-10">
              {plan.features.map((feature, j) => (
                <div key={j} className="flex items-start gap-3 text-sm text-gray-600">
                  <Check className="w-5 h-5 text-brand-gold shrink-0" />
                  {feature}
                </div>
              ))}
            </div>
            
            <button className={`w-full py-4 font-bold transition-all ${
              plan.current 
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                : plan.popular 
                  ? 'bg-brand-gold text-brand-dark hover:bg-brand-gold-light shadow-lg' 
                  : 'bg-brand-dark text-white hover:bg-brand-graphite'
            }`}>
              {plan.cta}
            </button>
          </div>
        ))}
      </div>

      <div className="max-w-4xl mx-auto bg-brand-dark text-brand-off-white p-12 rounded-sm flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1">
          <h3 className="text-2xl font-serif font-bold mb-4">Segurança em primeiro lugar</h3>
          <p className="text-gray-400 leading-relaxed">
            Todas as nossas assinaturas contam com garantia de satisfação de 7 dias. 
            Nossa plataforma é auditada e segue os mais rigorosos padrões de segurança de dados.
          </p>
        </div>
        <div className="flex gap-8">
          <div className="text-center">
            <Shield className="w-10 h-10 text-brand-gold mx-auto mb-2" />
            <p className="text-[10px] font-bold uppercase tracking-widest">Dados Protegidos</p>
          </div>
          <div className="text-center">
            <Star className="w-10 h-10 text-brand-gold mx-auto mb-2" />
            <p className="text-[10px] font-bold uppercase tracking-widest">Suporte Elite</p>
          </div>
        </div>
      </div>
    </div>
  );
}
