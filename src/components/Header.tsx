import { Link } from 'react-router-dom';
import { Activity, Heart, History, MapPin, Info, LayoutDashboard, AlertTriangle, Languages } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

export function Header() {
  const { i18n, t } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/50 glass">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="relative">
            <div className="h-10 w-10 rounded-xl gradient-primary flex items-center justify-center shadow-glow transition-transform group-hover:scale-105">
              <Activity className="h-5 w-5 text-primary-foreground" />
            </div>
            <Heart className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 text-destructive animate-pulse" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-lg text-foreground leading-tight">MedAI</span>
            <span className="text-[10px] text-muted-foreground -mt-0.5">Health Platform</span>
          </div>
        </Link>

        <nav className="flex items-center gap-1">
          <Link to="/dashboard" className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-muted flex items-center gap-1.5">
            <LayoutDashboard className="h-4 w-4" />
            <span className="hidden sm:inline">Dashboard</span>
          </Link>
          <Link to="/emergency" className="px-3 py-2 text-sm font-medium text-destructive hover:text-destructive transition-colors rounded-lg hover:bg-destructive/10 flex items-center gap-1.5">
            <AlertTriangle className="h-4 w-4" />
            <span className="hidden sm:inline">SOS</span>
          </Link>
          <Link to="/doctors" className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-muted flex items-center gap-1.5">
            <MapPin className="h-4 w-4" />
            <span className="hidden lg:inline">Doctors</span>
          </Link>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-9 w-9">
                <Languages className="h-4 w-4" />
                <span className="sr-only">Switch Language</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => changeLanguage('en')}>
                English
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => changeLanguage('hi')}>
                Hindi (हिंदी)
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          <Link to="/check" className="ml-2 px-4 py-2 text-sm font-medium text-primary-foreground gradient-primary rounded-lg shadow-soft hover:opacity-90 transition-opacity">
            Check Symptoms
          </Link>
        </nav>
      </div>
    </header>
  );
}

