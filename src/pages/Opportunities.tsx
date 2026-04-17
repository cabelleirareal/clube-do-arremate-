import { useState, useEffect } from 'react';
import { Search, Filter, MapPin, Calendar, TrendingUp, Shield, Loader2, AlertCircle } from 'lucide-react';
import { formatCurrency, getScoreColor } from '../lib/utils';
import { Link } from 'react-router-dom';
import { getOpportunities } from '../lib/db';
import { Property } from '../types';

export default function Opportunities() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadProperties() {
      try {
        const data = await getOpportunities();
        setProperties(data);
      } catch (err: any) {
        console.error("Error loading properties:", err);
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
    loadProperties();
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
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-serif font-bold text-brand-dark tracking-tight">Radar de Oportunidades</h1>
          <p className="text-gray-500 mt-2 font-medium">Curadoria estratégica dos melhores leilões de imóveis com análise técnica profunda.</p>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <div className="relative flex-1 md:w-80 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-brand-gold transition-colors" />
            <input 
              type="text" 
              placeholder="Buscar por cidade, UF ou tipo..." 
              className="w-full pl-12 pr-4 py-3 bg-white border border-gray-100 shadow-sm focus:border-brand-gold outline-none transition-all text-sm font-medium"
            />
          </div>
          <button className="flex items-center gap-3 px-6 py-3 bg-brand-dark text-brand-off-white hover:bg-brand-graphite transition-all text-[10px] font-bold uppercase tracking-[0.2em] shadow-lg">
            <Filter className="w-4 h-4 text-brand-gold" /> Filtros
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {properties.length > 0 ? (
          properties.map((property) => (
            <Link 
              key={property.id} 
              to={`/dossier/${property.id}`}
              className="group bg-white border border-gray-100 shadow-sm hover:shadow-2xl transition-all duration-500 flex flex-col overflow-hidden"
            >
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={property.imageUrl} 
                  alt={property.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="absolute top-5 left-5 flex flex-col gap-2">
                  <span className="bg-brand-dark text-brand-gold text-[9px] font-bold px-3 py-1.5 uppercase tracking-[0.2em] shadow-lg">
                    {property.type}
                  </span>
                  <span className="bg-white/90 backdrop-blur-sm text-brand-dark text-[9px] font-bold px-3 py-1.5 uppercase tracking-[0.2em] flex items-center gap-2 shadow-lg">
                    <Shield className="w-3.5 h-3.5 text-brand-gold" /> Analisado
                  </span>
                </div>
                <div className="absolute bottom-5 right-5 bg-white p-3 text-center min-w-[70px] shadow-2xl border border-brand-gold/20">
                  <p className="text-[9px] text-gray-400 uppercase font-bold tracking-tighter mb-1">Score</p>
                  <p className={`text-2xl font-serif font-bold leading-none ${getScoreColor(property.strategicScore)}`}>{property.strategicScore}</p>
                </div>
              </div>
              
              <div className="p-8 flex-1 flex flex-col">
                <div className="flex-1">
                  <h3 className="text-xl font-serif font-bold text-brand-dark group-hover:text-brand-gold transition-colors line-clamp-1 mb-2">
                    {property.title}
                  </h3>
                  <p className="text-gray-400 text-xs font-medium flex items-center gap-2 mb-8">
                    <MapPin className="w-3.5 h-3.5 text-brand-gold" /> {property.city}, {property.state}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-8 mb-8">
                    <div>
                      <p className="text-[9px] text-gray-400 uppercase font-bold tracking-widest mb-2">Lance Mínimo</p>
                      <p className="text-base font-bold text-brand-dark">{formatCurrency(property.startingBid)}</p>
                    </div>
                    <div>
                      <p className="text-[9px] text-gray-400 uppercase font-bold tracking-widest mb-2">Avaliação</p>
                      <p className="text-base font-bold text-brand-dark">{formatCurrency(property.marketValue)}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-50 flex justify-between items-center">
                  <div className="flex items-center gap-2.5 text-brand-dark/60">
                    <Calendar className="w-4 h-4 text-brand-gold" />
                    <span className="text-[10px] font-bold uppercase tracking-[0.15em]">
                      {new Date(property.auctionEndDate).toLocaleDateString('pt-BR')}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-green-600 bg-green-50 px-3 py-1.5 rounded-sm">
                    <TrendingUp className="w-4 h-4" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">
                      {Math.round((1 - property.startingBid / property.marketValue) * 100)}% Desc.
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))
        ) : (
          <div className="col-span-full bg-white border border-dashed border-gray-200 p-20 text-center">
            <AlertCircle className="w-12 h-12 text-gray-200 mx-auto mb-4" />
            <h3 className="text-lg font-serif font-bold text-brand-dark mb-2">Nenhuma oportunidade disponível</h3>
            <p className="text-gray-500 max-w-xs mx-auto text-sm">
              Estamos analisando novos leilões. Volte em breve para conferir as novidades.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
