import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Search, 
  Heart, 
  History, 
  BarChart3, 
  CreditCard, 
  User, 
  ShieldCheck,
  LogOut
} from 'lucide-react';
import { auth } from '../lib/firebase';
import { cn } from '../lib/utils';
import { useAuth } from '../hooks/useAuth';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: Search, label: 'Oportunidades', path: '/opportunities' },
  { icon: Heart, label: 'Favoritos', path: '/favorites' },
  { icon: History, label: 'Histórico', path: '/history' },
  { icon: BarChart3, label: 'Relatórios', path: '/reports' },
  { icon: CreditCard, label: 'Assinatura', path: '/billing' },
  { icon: User, label: 'Perfil', path: '/profile' },
  { icon: ShieldCheck, label: 'Admin', path: '/admin', adminOnly: true },
];

export default function Sidebar() {
  const location = useLocation();
  const { profile } = useAuth();
  const isAdmin = profile?.role === 'ADMIN';

  return (
    <aside className="w-64 bg-brand-dark text-brand-off-white flex flex-col h-screen sticky top-0 shadow-2xl z-20">
      <div className="p-8 mb-4">
        <h1 className="text-2xl font-serif text-brand-gold font-bold tracking-tighter leading-none">
          CLUBE DO<br />
          <span className="text-brand-off-white">ARREMATE</span>
        </h1>
        <div className="h-px w-12 bg-brand-gold mt-4 opacity-50"></div>
      </div>
      
      <nav className="flex-1 px-4 space-y-1.5">
        <p className="px-4 text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-4">Menu Principal</p>
        {navItems.map((item) => {
          if (item.adminOnly && !isAdmin) return null;
          
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-sm transition-all duration-300 group relative overflow-hidden",
                isActive 
                  ? "text-brand-gold bg-white/5" 
                  : "text-gray-400 hover:text-brand-off-white hover:bg-white/5"
              )}
            >
              {isActive && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-gold"></div>
              )}
              <item.icon className={cn("w-5 h-5 transition-colors", isActive ? "text-brand-gold" : "text-gray-500 group-hover:text-brand-gold")} />
              <span className="text-sm font-medium tracking-wide">{item.label}</span>
            </Link>
          );
        })}
      </nav>
      
      <div className="p-4 border-t border-white/10">
        <button 
          onClick={() => auth.signOut()}
          className="flex items-center gap-3 px-4 py-3 w-full text-left text-gray-400 hover:text-red-400 transition-colors rounded-lg hover:bg-red-400/10"
        >
          <LogOut className="w-5 h-5" />
          <span>Sair</span>
        </button>
      </div>
    </aside>
  );
}
