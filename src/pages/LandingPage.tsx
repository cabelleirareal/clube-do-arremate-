import { Shield, TrendingUp, Scale, CheckCircle2, ChevronRight, ArrowRight, Building2, Gavel, FileSearch } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-brand-off-white">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-100 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-dark flex items-center justify-center">
            <Shield className="w-5 h-5 text-brand-gold" />
          </div>
          <span className="text-xl font-serif font-bold text-brand-dark tracking-tight">CLUBE DO <span className="text-brand-gold">ARREMATE</span></span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-brand-dark">
          <a href="#features" className="hover:text-brand-gold transition-colors">Metodologia</a>
          <a href="#solutions" className="hover:text-brand-gold transition-colors">Soluções</a>
          <a href="#plans" className="hover:text-brand-gold transition-colors">Planos</a>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/login" className="text-xs font-bold uppercase tracking-widest text-brand-dark hover:text-brand-gold transition-colors">Entrar</Link>
          <Link to="/register" className="bg-brand-dark text-white px-6 py-3 text-xs font-bold uppercase tracking-widest hover:bg-brand-graphite transition-all">Começar Agora</Link>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative py-24 md:py-32 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-brand-gold/10 text-brand-gold px-4 py-2 text-[10px] font-bold uppercase tracking-widest mb-8 border border-brand-gold/20">
              <Shield className="w-3 h-3" /> Inteligência em Leilões de Imóveis
            </div>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-brand-dark leading-[1.1] mb-8">
              Arremate com a <span className="text-brand-gold italic">Segurança</span> de quem domina o mercado.
            </h1>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed max-w-2xl">
              Acesse oportunidades exclusivas, análises jurídicas profundas e estratégias de lance validadas por especialistas. Transformamos leilões em investimentos previsíveis.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/register" className="bg-brand-dark text-white px-10 py-5 font-bold flex items-center justify-center gap-2 hover:bg-brand-graphite transition-all shadow-xl shadow-brand-dark/10">
                EXPLORAR OPORTUNIDADES <ArrowRight className="w-5 h-5" />
              </Link>
              <a href="#features" className="border border-brand-dark text-brand-dark px-10 py-5 font-bold flex items-center justify-center gap-2 hover:bg-brand-dark hover:text-white transition-all">
                NOSSA METODOLOGIA
              </a>
            </div>
          </div>
        </div>
        {/* Abstract Background Element */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-brand-gold/5 to-transparent -z-0"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-brand-gold/10 rounded-full blur-3xl -z-0"></div>
      </header>

      {/* Trust Bar */}
      <section className="bg-white border-y border-gray-100 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-8 opacity-50 grayscale">
          <div className="flex items-center gap-2 font-serif font-bold text-xl">TRF-3</div>
          <div className="flex items-center gap-2 font-serif font-bold text-xl">TJSP</div>
          <div className="flex items-center gap-2 font-serif font-bold text-xl">JUSTIÇA FEDERAL</div>
          <div className="flex items-center gap-2 font-serif font-bold text-xl">LEILÃO OFICIAL</div>
          <div className="flex items-center gap-2 font-serif font-bold text-xl">OAB/SP</div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-xs font-bold text-brand-gold uppercase tracking-[0.3em] mb-4">Metodologia Exclusiva</h2>
            <p className="text-4xl font-serif font-bold text-brand-dark">A ciência por trás de cada arrematação bem-sucedida.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                icon: FileSearch,
                title: 'Dossiê Técnico',
                desc: 'Análise completa do imóvel, histórico processual e levantamento de débitos sub-rogados.'
              },
              {
                icon: Scale,
                title: 'Segurança Jurídica',
                desc: 'Parecer jurídico detalhado sobre a viabilidade da arrematação e riscos de nulidade.'
              },
              {
                icon: TrendingUp,
                title: 'Estratégia de Lance',
                desc: 'Cálculo de lance máximo e ROI estimado para garantir a lucratividade do seu investimento.'
              }
            ].map((feature, i) => (
              <div key={i} className="space-y-6 group">
                <div className="w-16 h-16 bg-brand-off-white flex items-center justify-center group-hover:bg-brand-dark transition-all duration-500">
                  <feature.icon className="w-8 h-8 text-brand-gold" />
                </div>
                <h3 className="text-xl font-serif font-bold text-brand-dark">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 bg-brand-dark text-brand-off-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8">Pronto para elevar seu patamar de investimento?</h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Junte-se ao clube seleto de investidores que utilizam inteligência de dados para dominar o mercado de leilões.
          </p>
          <Link to="/register" className="inline-flex items-center gap-2 bg-brand-gold text-brand-dark px-12 py-6 font-bold hover:bg-brand-gold-light transition-all shadow-2xl shadow-brand-gold/20">
            CRIAR MINHA CONTA GRATUITA <ChevronRight className="w-5 h-5" />
          </Link>
        </div>
        <Building2 className="absolute -bottom-12 -left-12 w-64 h-64 text-white/5" />
        <Gavel className="absolute -top-12 -right-12 w-64 h-64 text-white/5" />
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-brand-dark flex items-center justify-center">
              <Shield className="w-4 h-4 text-brand-gold" />
            </div>
            <span className="text-lg font-serif font-bold text-brand-dark tracking-tight">CLUBE DO ARREMATE</span>
          </div>
          <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">© 2024 Clube do Arremate. Todos os direitos reservados.</p>
          <div className="flex gap-6 text-xs font-bold uppercase tracking-widest text-brand-dark">
            <a href="#" className="hover:text-brand-gold transition-colors">Termos</a>
            <a href="#" className="hover:text-brand-gold transition-colors">Privacidade</a>
            <a href="#" className="hover:text-brand-gold transition-colors">Contato</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
