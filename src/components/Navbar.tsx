import { User } from 'firebase/auth';
import { Bell, Search } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { cn } from '../lib/utils';

interface NavbarProps {
  user: User;
}

export default function Navbar({ user }: NavbarProps) {
  const { profile } = useAuth();
  
  return (
    <header className="h-20 bg-white/80 backdrop-blur-md border-b border-gray-100 flex items-center justify-between px-10 sticky top-0 z-10">
      <div className="flex items-center bg-gray-50 border border-gray-100 px-4 py-2.5 rounded-sm w-full max-w-md transition-all focus-within:border-brand-gold/50 focus-within:bg-white">
        <Search className="w-4 h-4 text-gray-400 mr-3" />
        <input 
          type="text" 
          placeholder="Buscar leilões, processos ou cidades..." 
          className="bg-transparent border-none focus:ring-0 text-sm w-full placeholder:text-gray-400"
        />
      </div>
      
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-4 border-r border-gray-100 pr-8">
          <button className="relative text-gray-400 hover:text-brand-dark transition-colors p-2 hover:bg-gray-50 rounded-full">
            <Bell className="w-5 h-5" />
            <span className="absolute top-2 right-2 bg-brand-gold w-2 h-2 rounded-full border-2 border-white"></span>
          </button>
        </div>
        
        <div className="flex items-center gap-4 group cursor-pointer">
          <div className="text-right">
            <p className="text-sm font-bold text-brand-dark leading-none group-hover:text-brand-gold transition-colors">{user.displayName || 'Usuário'}</p>
            <div className="flex items-center justify-end gap-1.5 mt-1.5">
              <div className={cn(
                "w-1.5 h-1.5 rounded-full",
                profile?.role === 'ADMIN' ? "bg-red-500" : "bg-brand-gold"
              )}></div>
              <p className="text-[9px] text-gray-400 font-bold uppercase tracking-[0.15em]">
                {profile?.role || 'FREE'}
              </p>
            </div>
          </div>
          <div className="w-11 h-11 rounded-sm bg-brand-dark flex items-center justify-center text-brand-gold font-serif text-lg font-bold border border-brand-gold/20 shadow-inner group-hover:border-brand-gold transition-all">
            {user.displayName?.[0] || user.email?.[0].toUpperCase()}
          </div>
        </div>
      </div>
    </header>
  );
}
