import { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  FileText, 
  Shield, 
  Clock, 
  ChevronRight, 
  MapPin, 
  AlertCircle,
  Loader2,
  ArrowUpRight
} from 'lucide-react';
import { formatCurrency, getScoreColor, cn } from '../lib/utils';
import { Link } from 'react-router-dom';
import { getOpportunities } from '../lib/db';
import { useAuth } from '../hooks/useAuth';
import { adminEmails } from '../lib/auth';
import { doc, updateDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Property } from '../types';

export default function Dashboard() {
  const { profile } = useAuth();
  const [recommendations, setRecommendations] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function checkAdminStatus() {
      if (profile && profile.role !== 'ADMIN' && profile.email) {
        if (adminEmails.includes(profile.email.toLowerCase())) {
          console.log("Self-healing: Upgrading user to ADMIN role...");
          try {
            await updateDoc(doc(db, 'users', profile.uid), {
              role: 'ADMIN'
            });
          } catch (err) {
            console.error("Failed to self-heal admin role:", err);
          }
        }
      }
    }
    checkAdminStatus();
  }, [profile]);

  useEffect(() => {
    async function loadDashboard() {
      try {
        const data = await getOpportunities();
        setRecommendations(data.slice(0, 2));
      } catch (err: any) {
        console.error("Error loading dashboard data:", err);
        try {
          const parsed = JSON.parse(err.message);
          if (parsed.error && parsed.error.includes('client is offline')) {
            setError("CONEXÃO_OFFLINE");
          } else {
            setError("ERRO_GENERICO");
          }
        } catch {
          setError("ERRO_GENERICO");
        }
      } finally {
        setLoading(false);
      }
    }
    loadDashboard();
  }, []);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-brand-gold animate-spin" />
      </div>
    );
  }

  if (error === "CONEXÃO_OFFLINE") {
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-6">
        <div className="bg-white border border-red-100 p-12 text-center max-w-md shadow-sm">
          <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-serif font-bold text-brand-dark mb-2">Erro de Conexão</h2>
          <p className="text-gray-500 text-sm mb-6">
            Não foi possível conectar ao banco de dados Firestore. Certifique-se de que o banco de dados foi criado no Console do Firebase para o projeto <strong>arremateclub-bc973</strong>.
          </p>
          <button 
            onClick={() => window.location.reload()}
            className="bg-brand-dark text-white px-8 py-3 font-bold hover:bg-brand-graphite transition-all"
          >
            TENTAR NOVAMENTE
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end mb-10">
        <div>
          <h1 className="text-4xl font-serif font-bold text-brand-dark tracking-tight">
            Bem-vindo, <span className="text-brand-gold">{profile?.displayName?.split(' ')[0]}</span>
          </h1>
          <p className="text-gray-500 mt-2 font-medium">Sua central de inteligência e decisões estratégicas patrimoniais.</p>
        </div>
        <div className="hidden md:flex items-center gap-3 bg-white px-6 py-3 border border-gray-100 shadow-sm">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-[10px] font-bold text-brand-dark uppercase tracking-[0.2em]">Sistemas Operacionais</span>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        {[
          { label: 'Dossiês Abertos', value: profile?.dossierViewsCount || 0, icon: FileText, color: 'text-brand-gold' },
          { label: 'Oportunidades Ativas', value: '142', icon: TrendingUp, color: 'text-brand-gold' },
          { label: 'Análises Pendentes', value: '0', icon: Clock, color: 'text-brand-gold' },
          { label: 'Alertas Críticos', value: '0', icon: AlertCircle, color: 'text-red-500' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-8 border border-gray-100 shadow-sm group hover:border-brand-gold transition-all duration-500">
            <div className="flex justify-between items-start mb-6">
              <div className="p-3 bg-brand-off-white group-hover:bg-brand-gold/10 transition-colors">
                <stat.icon className={cn("w-5 h-5", stat.color)} />
              </div>
              <span className="text-[9px] font-bold text-gray-300 uppercase tracking-[0.2em]">Real-time</span>
            </div>
            <p className="text-3xl font-bold text-brand-dark tracking-tighter">{stat.value}</p>
            <p className="text-[10px] font-bold text-gray-400 mt-2 uppercase tracking-[0.15em]">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recommended Opportunities */}
        <div className="lg:col-span-2 space-y-8">
          <div className="flex justify-between items-center border-b border-gray-100 pb-4">
            <h2 className="text-2xl font-serif font-bold text-brand-dark">Seleção Estratégica</h2>
            <Link to="/opportunities" className="text-[10px] font-bold text-brand-gold hover:text-brand-dark transition-colors flex items-center gap-2 uppercase tracking-[0.2em]">
              Explorar Radar <ChevronRight className="w-3 h-3" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {recommendations.length > 0 ? (
              recommendations.map((property) => (
                <Link 
                  key={property.id} 
                  to={`/dossier/${property.id}`}
                  className="group bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden"
                >
                  <div className="relative h-52 overflow-hidden">
                    <img 
                      src={property.imageUrl} 
                      alt={property.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    <div className="absolute top-4 left-4 bg-brand-dark text-brand-gold text-[9px] font-bold px-3 py-1.5 uppercase tracking-[0.2em] shadow-lg">
                      {property.type}
                    </div>
                    <div className="absolute bottom-4 right-4 bg-white p-2 text-center min-w-[50px] shadow-xl border border-brand-gold/20">
                      <p className="text-[8px] font-bold text-gray-400 uppercase tracking-tighter mb-0.5">Score</p>
                      <p className={`text-lg font-serif font-bold leading-none ${getScoreColor(property.strategicScore)}`}>{property.strategicScore}</p>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-base font-serif font-bold text-brand-dark line-clamp-1 mb-2 group-hover:text-brand-gold transition-colors">{property.title}</h3>
                    <p className="text-[11px] text-gray-400 font-medium flex items-center gap-1.5 mb-6">
                      <MapPin className="w-3.5 h-3.5 text-brand-gold" /> {property.city}, {property.state}
                    </p>
                    <div className="pt-4 border-t border-gray-50 flex justify-between items-center">
                      <div>
                        <p className="text-[9px] text-gray-400 uppercase font-bold tracking-widest mb-1">Lance Mínimo</p>
                        <p className="text-sm font-bold text-brand-dark">{formatCurrency(property.startingBid)}</p>
                      </div>
                      <div className="w-8 h-8 rounded-full border border-gray-100 flex items-center justify-center group-hover:bg-brand-gold group-hover:border-brand-gold transition-all">
                        <ArrowUpRight className="w-4 h-4 text-brand-gold group-hover:text-brand-dark" />
                      </div>
                    </div>
                  </div>
                </Link>
              ))
            ) : (
              <div className="col-span-2 bg-gray-50 border border-dashed border-gray-200 p-12 text-center">
                <AlertCircle className="w-8 h-8 text-gray-300 mx-auto mb-3" />
                <p className="text-sm text-gray-500">Nenhuma oportunidade encontrada no momento.</p>
                {profile?.role === 'ADMIN' && (
                  <Link to="/admin" className="text-xs font-bold text-brand-gold mt-4 inline-block hover:underline uppercase tracking-widest">
                    Ir para Painel Admin para semear dados
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Plan Info / CTA */}
        <div className="space-y-8">
          <h2 className="text-2xl font-serif font-bold text-brand-dark">Assinatura</h2>
          <div className="bg-brand-dark text-brand-off-white p-10 border border-brand-gold/30 relative overflow-hidden shadow-2xl">
            <div className="relative z-10">
              <div className="inline-block bg-brand-gold text-brand-dark text-[10px] font-bold px-3 py-1 mb-6 uppercase tracking-[0.2em]">
                Membro {profile?.role}
              </div>
              <h3 className="text-3xl font-serif font-bold mb-4 leading-tight">Clube do<br />Arremate <span className="text-brand-gold">Elite</span></h3>
              <p className="text-sm text-gray-400 mb-10 leading-relaxed font-medium">
                {profile?.role === 'FREE' 
                  ? 'Sua conta gratuita possui limitações. Desbloqueie o radar completo e análises jurídicas ilimitadas.'
                  : 'Você possui acesso privilegiado a todas as ferramentas de inteligência e suporte estratégico.'
                }
              </p>
              
              {profile?.role === 'FREE' && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest">
                      <span className="text-gray-500">Consumo de Dossiês</span>
                      <span className="text-brand-gold">{profile?.dossierViewsCount || 0} / 1</span>
                    </div>
                    <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden">
                      <div className="bg-brand-gold h-full transition-all duration-1000" style={{ width: `${(profile?.dossierViewsCount || 0) * 100}%` }}></div>
                    </div>
                  </div>
                  <Link 
                    to="/billing" 
                    className="block w-full bg-brand-gold text-brand-dark text-center py-4 text-xs font-bold hover:bg-brand-gold-light transition-all mt-8 shadow-lg tracking-[0.2em]"
                  >
                    UPGRADE PARA PRO
                  </Link>
                </div>
              )}
            </div>
            <Shield className="absolute -bottom-10 -right-10 w-48 h-48 text-white/5" />
          </div>
        </div>
      </div>
    </div>
  );
}
