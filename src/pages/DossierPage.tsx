import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  Shield, 
  MapPin, 
  FileText, 
  Scale, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle2,
  Download,
  Share2,
  Heart,
  ArrowLeft,
  Loader2
} from 'lucide-react';
import { formatCurrency, getScoreColor, getScoreLabel } from '../lib/utils';
import { getProperty, getDossier, checkAccess, consumeDossier } from '../lib/db';
import { useAuth } from '../hooks/useAuth';
import Paywall from '../components/Paywall';
import { Property, Dossier } from '../types';

export default function DossierPage() {
  const { id } = useParams<{ id: string }>();
  const { user, profile } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [property, setProperty] = useState<Property | null>(null);
  const [dossier, setDossier] = useState<Dossier | null>(null);
  const [hasAccess, setHasAccess] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      if (!id || !user) return;
      
      const [propData, access] = await Promise.all([
        getProperty(id),
        checkAccess(user.uid, id)
      ]);

      setProperty(propData);
      setHasAccess(access);

      if (access) {
        const dossierData = await getDossier(id);
        setDossier(dossierData);
      }
      
      setLoading(false);
    }
    loadData();
  }, [id, user]);

  const handleAccess = async () => {
    if (!id || !user || !profile) return;
    
    setLoading(true);
    try {
      const isFree = profile.role === 'FREE';
      await consumeDossier(user.uid, id, isFree);
      setHasAccess(true);
      const dossierData = await getDossier(id);
      setDossier(dossierData);
    } catch (error) {
      console.error("Error accessing dossier:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-brand-gold animate-spin" />
      </div>
    );
  }

  if (!property) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-serif font-bold text-brand-dark">Imóvel não encontrado.</h2>
        <Link to="/opportunities" className="text-brand-gold hover:underline mt-4 inline-block">Voltar para Oportunidades</Link>
      </div>
    );
  }

  if (hasAccess === false) {
    return (
      <div className="space-y-8">
        <Link to="/opportunities" className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-brand-dark transition-colors">
          <ArrowLeft className="w-4 h-4" /> Voltar para Oportunidades
        </Link>
        
        <div className="bg-white p-8 border border-gray-200 shadow-sm opacity-50 pointer-events-none grayscale">
          <h1 className="text-3xl font-serif font-bold text-brand-dark">{property.title}</h1>
        </div>

        <Paywall type={profile?.role === 'FREE' ? 'DOSSIER' : 'LIMIT'} />
      </div>
    );
  }

  // If hasAccess is null but not loading, it's an edge case, but we'll show a button to unlock if it's the first one
  if (hasAccess === true && !dossier && !loading) {
     // This means we have access but dossier doesn't exist or hasn't been loaded
  }

  const score = property.strategicScore;

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Breadcrumbs & Actions */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <Link to="/opportunities" className="flex items-center gap-2 text-[10px] font-bold text-gray-400 hover:text-brand-gold transition-colors uppercase tracking-[0.2em]">
          <ArrowLeft className="w-3 h-3" /> Voltar ao Radar
        </Link>
        <div className="flex gap-4 w-full md:w-auto">
          <div className="flex gap-2">
            <button className="p-3 border border-gray-100 bg-white hover:border-brand-gold transition-colors shadow-sm group">
              <Heart className="w-4 h-4 text-gray-400 group-hover:text-brand-gold" />
            </button>
            <button className="p-3 border border-gray-100 bg-white hover:border-brand-gold transition-colors shadow-sm group">
              <Share2 className="w-4 h-4 text-gray-400 group-hover:text-brand-gold" />
            </button>
          </div>
          <button className="flex-1 md:flex-none flex items-center justify-center gap-3 bg-brand-dark text-brand-off-white px-8 py-3 font-bold text-[10px] uppercase tracking-[0.2em] hover:bg-brand-graphite transition-all shadow-xl">
            <Download className="w-4 h-4 text-brand-gold" /> Baixar Dossiê PDF
          </button>
        </div>
      </div>

      {/* Header Info */}
      <div className="bg-white border border-gray-100 shadow-2xl overflow-hidden">
        <div className="flex flex-col lg:flex-row">
          <div className="w-full lg:w-2/5 h-80 lg:h-auto overflow-hidden relative">
            <img 
              src={property.imageUrl} 
              alt={property.title} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/40 to-transparent"></div>
          </div>
          <div className="flex-1 p-10 lg:p-12 space-y-8">
            <div className="flex flex-col md:flex-row justify-between items-start gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="bg-brand-dark text-brand-gold text-[9px] font-bold px-3 py-1.5 uppercase tracking-[0.2em] shadow-lg">Leilão {property.type}</span>
                  <span className="bg-brand-gold/10 text-brand-dark text-[9px] font-bold px-3 py-1.5 uppercase tracking-[0.2em] flex items-center gap-2 border border-brand-gold/20">
                    <Shield className="w-3.5 h-3.5 text-brand-gold" /> Inteligência Ativa
                  </span>
                </div>
                <h1 className="text-4xl font-serif font-bold text-brand-dark leading-tight tracking-tight">{property.title}</h1>
                <p className="text-gray-400 flex items-center gap-2 font-medium">
                  <MapPin className="w-4 h-4 text-brand-gold" /> {property.address} — {property.city}/{property.state}
                </p>
              </div>
              <div className="text-center p-6 bg-brand-dark border border-brand-gold/30 shadow-2xl min-w-[160px] relative overflow-hidden group">
                <div className="relative z-10">
                  <p className="text-[9px] text-gray-500 uppercase font-bold tracking-[0.2em] mb-2">Strategic Score</p>
                  <p className={`text-5xl font-serif font-bold leading-none ${getScoreColor(score)}`}>{score}</p>
                  <p className="text-[9px] font-bold text-brand-gold uppercase mt-3 tracking-[0.15em]">{getScoreLabel(score)}</p>
                </div>
                <Shield className="absolute -bottom-4 -right-4 w-20 h-20 text-white/5 group-hover:text-white/10 transition-colors" />
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-10 pt-10 border-t border-gray-50">
              <div>
                <p className="text-[9px] text-gray-400 uppercase font-bold tracking-widest mb-2">Lance Mínimo</p>
                <p className="text-xl font-bold text-brand-dark tracking-tighter">{formatCurrency(property.startingBid)}</p>
              </div>
              <div>
                <p className="text-[9px] text-gray-400 uppercase font-bold tracking-widest mb-2">Avaliação</p>
                <p className="text-xl font-bold text-brand-dark tracking-tighter">{formatCurrency(property.marketValue)}</p>
              </div>
              <div>
                <p className="text-[9px] text-gray-400 uppercase font-bold tracking-widest mb-2">Oportunidade</p>
                <p className="text-xl font-bold text-green-600 tracking-tighter">{Math.round((1 - property.startingBid / property.marketValue) * 100)}% Desc.</p>
              </div>
              <div>
                <p className="text-[9px] text-gray-400 uppercase font-bold tracking-widest mb-2">Status Atual</p>
                <p className="text-xl font-bold text-brand-gold uppercase tracking-tighter">{property.status}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex gap-10 border-b border-gray-100">
        {[
          { id: 'overview', label: 'Visão Geral', icon: FileText },
          { id: 'legal', label: 'Análise Jurídica', icon: Scale },
          { id: 'risk', label: 'Risco e Viabilidade', icon: AlertTriangle },
          { id: 'strategy', label: 'Estratégia Recomendada', icon: TrendingUp },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-3 py-6 px-2 text-[10px] font-bold uppercase tracking-[0.2em] transition-all relative group ${
              activeTab === tab.id ? 'text-brand-dark' : 'text-gray-400 hover:text-brand-dark'
            }`}
          >
            <tab.icon className={cn("w-4 h-4 transition-colors", activeTab === tab.id ? "text-brand-gold" : "text-gray-400 group-hover:text-brand-gold")} />
            {tab.label}
            {activeTab === tab.id && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-brand-gold shadow-[0_-2px_10px_rgba(198,167,125,0.5)]"></div>}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="bg-white p-12 border border-gray-100 shadow-xl min-h-[500px]">
        {!dossier ? (
          <div className="text-center py-12">
            <h3 className="text-xl font-serif font-bold text-brand-dark mb-4">Dossiê disponível para consulta</h3>
            <p className="text-gray-500 mb-8">Este imóvel possui análise completa realizada por nossa equipe jurídica.</p>
            <button 
              onClick={handleAccess}
              className="bg-brand-gold text-brand-dark px-10 py-4 font-bold hover:bg-brand-gold-light transition-all"
            >
              LIBERAR DOSSIÊ COMPLETO
            </button>
          </div>
        ) : (
          <>
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-16 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <div className="space-y-10">
                  <div>
                    <h3 className="text-2xl font-serif font-bold text-brand-dark mb-6 border-b border-gray-50 pb-4">Resumo Executivo</h3>
                    <p className="text-gray-500 leading-relaxed font-medium">
                      {dossier.summary}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-10">
                    <div className="space-y-1">
                      <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Processo Judicial</p>
                      <p className="text-sm font-bold text-brand-dark tracking-tight">{property.processNumber}</p>
                    </div>
                    <div className="space-y-1">
                      <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Vara / Comarca</p>
                      <p className="text-sm font-bold text-brand-dark tracking-tight">{property.court}</p>
                    </div>
                  </div>
                </div>
                <div className="bg-brand-off-white p-10 border border-brand-gold/20 shadow-inner relative overflow-hidden">
                  <h3 className="text-xl font-serif font-bold text-brand-dark mb-8 relative z-10">Destaques da Inteligência</h3>
                  <ul className="space-y-6 relative z-10">
                    {[
                      'Matrícula atualizada sem ônus impeditivos detectados.',
                      'Débitos de IPTU e Condomínio sub-rogados no preço da arrematação.',
                      'Imóvel ocupado pelo proprietário (desocupação estratégica facilitada).',
                      'Edital analisado sem omissões ou nulidades aparentes.'
                    ].map((item, i) => (
                      <li key={i} className="flex items-start gap-4 text-sm text-gray-600 font-medium leading-relaxed">
                        <CheckCircle2 className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Shield className="absolute -bottom-6 -right-6 w-32 h-32 text-brand-gold/5" />
                </div>
              </div>
            )}
            
            {activeTab === 'legal' && (
              <div className="space-y-8">
                <div className="flex items-center justify-between bg-green-50 p-6 border-l-4 border-green-600">
                  <div>
                    <h3 className="text-lg font-bold text-green-800">Parecer Jurídico: FAVORÁVEL</h3>
                    <p className="text-sm text-green-700 mt-1">Nenhum impedimento legal crítico detectado para a arrematação.</p>
                  </div>
                  <CheckCircle2 className="w-8 h-8 text-green-600" />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div className="space-y-6">
                    <h4 className="text-md font-bold text-brand-dark uppercase tracking-wider border-b pb-2">Análise Processual</h4>
                    <div className="space-y-4">
                      <div>
                        <p className="text-xs font-bold text-gray-400 uppercase">Natureza da Ação</p>
                        <p className="text-sm font-medium">{dossier.legalAnalysis.nature}</p>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-gray-400 uppercase">Autor (Exequente)</p>
                        <p className="text-sm font-medium">{dossier.legalAnalysis.plaintiff}</p>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-gray-400 uppercase">Réu (Executado)</p>
                        <p className="text-sm font-medium">{dossier.legalAnalysis.defendant}</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-6">
                    <h4 className="text-md font-bold text-brand-dark uppercase tracking-wider border-b pb-2">Gravames e Ônus</h4>
                    <div className="space-y-4">
                      {dossier.legalAnalysis.liens.map((lien, i) => (
                        <div key={i} className="flex justify-between items-center p-3 bg-gray-50">
                          <span className="text-sm">{lien}</span>
                          <span className="text-[10px] font-bold bg-yellow-100 text-yellow-700 px-2 py-1 uppercase">Analisado</span>
                        </div>
                      ))}
                      {dossier.legalAnalysis.debts.map((debt, i) => (
                        <div key={i} className="flex justify-between items-center p-3 bg-gray-50">
                          <span className="text-sm">Débito: {debt}</span>
                          <span className="text-[10px] font-bold bg-green-100 text-green-700 px-2 py-1 uppercase">Sub-rogado</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'risk' && (
              <div className="space-y-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[
                    { label: 'Risco Jurídico', value: dossier.riskAnalysis.legal, color: 'bg-green-600' },
                    { label: 'Risco de Ocupação', value: dossier.riskAnalysis.occupancy, color: 'bg-yellow-500' },
                    { label: 'Risco Financeiro', value: dossier.riskAnalysis.financial, color: 'bg-green-600' },
                  ].map((risk, i) => (
                    <div key={i} className="space-y-4">
                      <div className="flex justify-between items-end">
                        <p className="text-sm font-bold text-brand-dark uppercase">{risk.label}</p>
                        <p className="text-lg font-bold text-brand-dark">{risk.value}%</p>
                      </div>
                      <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
                        <div className={cn("h-full rounded-full transition-all duration-1000", risk.color)} style={{ width: `${risk.value}%` }}></div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="bg-brand-dark text-brand-off-white p-10 flex flex-col md:flex-row items-center gap-10">
                  <div className="text-center md:text-left flex-1">
                    <h3 className="text-2xl font-serif font-bold mb-4">Viabilidade de Arrematação</h3>
                    <p className="text-gray-400 leading-relaxed">
                      Com base no score de {score}, este imóvel apresenta um **{getScoreLabel(score)}**. 
                      A margem de segurança é calculada considerando custos de desocupação e regularização documental.
                    </p>
                  </div>
                  <div className="bg-brand-gold text-brand-dark p-8 text-center min-w-[200px]">
                    <p className="text-[10px] font-bold uppercase tracking-widest mb-2">Lance Máximo Recomendado</p>
                    <p className="text-3xl font-bold">{formatCurrency(dossier.recommendedMaxBid)}</p>
                    <p className="text-[10px] font-bold uppercase mt-2">Margem de Segurança Ativa</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'strategy' && (
              <div className="space-y-8">
                <div className="max-w-3xl">
                  <h3 className="text-2xl font-serif font-bold text-brand-dark mb-6">Estratégia de Lance Recomendada</h3>
                  <div className="space-y-6 text-gray-600 leading-relaxed">
                    <p>{dossier.recommendationText}</p>
                    <div className="bg-gray-50 p-6 border-l-4 border-brand-gold">
                      <p className="text-sm font-bold text-brand-dark uppercase mb-2">Sugestão de Lance Inicial</p>
                      <p className="text-3xl font-bold text-brand-dark">{formatCurrency(property.startingBid)}</p>
                      <p className="text-xs text-gray-500 mt-2">Este valor garante a viabilidade financeira do investimento considerando todos os custos.</p>
                    </div>
                  </div>
                </div>
                
                <div className="pt-8 border-t border-gray-100 flex flex-col md:flex-row gap-6">
                  <button className="flex-1 bg-brand-gold text-brand-dark py-4 font-bold hover:bg-brand-gold-light transition-all">
                    SOLICITAR ACOMPANHAMENTO ESPECIALIZADO
                  </button>
                  <button className="flex-1 border border-brand-dark text-brand-dark py-4 font-bold hover:bg-brand-dark hover:text-white transition-all">
                    ESTRUTURAR ARREMATAÇÃO
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

import { cn } from '../lib/utils';
