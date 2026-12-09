import React, { useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import Icon from 'components/AppIcon';
import { useAuth } from '../../contexts/AuthContext';

const publicNavItems = [
  { label: 'Buscar', path: '/home', icon: 'Search', description: 'Buscar subtítulos' },
  { label: 'Cuenta', path: '/login', icon: 'User', description: 'Iniciar sesión' },
];

const authNavItems = [
  { label: 'Buscar', path: '/home', icon: 'Search', description: 'Buscar subtítulos' },
  { label: 'Favoritos', path: '/favorites', icon: 'Heart', description: 'Mis favoritos' },
  { label: 'Historial', path: '/history', icon: 'Clock', description: 'Búsquedas recientes' },
];

const MobileMenu = ({ isOpen, onClose }) => {
  const location = useLocation();
  const { user } = useAuth();
  const navItems = user ? authNavItems : publicNavItems;

  // Close menu on route change
  useEffect(() => {
    onClose();
  }, [location?.pathname]);

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Close on ESC key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e?.key === 'Escape' && isOpen) onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-background z-overlay lg:hidden"
        onClick={onClose}
        aria-hidden="true"
      />
      {/* Menu panel */}
      <div
        className="mobile-menu-overlay mobile-menu-enter lg:hidden flex flex-col"
        role="dialog"
        aria-modal="true"
        aria-label="Menú de navegación"
      >
        {/* Menu header */}
        <div className="flex items-center justify-between px-6 h-nav-mobile border-b border-border">
          <span className="font-heading font-700 text-lg brand-gradient">SubFinder</span>
          <button
            onClick={onClose}
            className="flex items-center justify-center w-10 h-10 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Cerrar menú"
          >
            <Icon name="X" size={20} />
          </button>
        </div>

        {/* Nav items */}
        <nav className="flex flex-col gap-2 p-6 flex-1" aria-label="Navegación principal">
          {navItems?.map((item, index) => {
            const isActive =
              location?.pathname === item?.path ||
              (item?.path === '/home' && location?.pathname === '/');

            return (
              <NavLink
                key={item?.path}
                to={item?.path}
                className={`flex items-center gap-4 px-4 py-4 rounded-md transition-all duration-250 min-h-touch slide-in ${
                  isActive
                    ? 'bg-primary/10 text-primary border border-primary/20' :'text-muted-foreground hover:text-foreground hover:bg-muted border border-transparent'
                }`}
                style={{ animationDelay: `${index * 60}ms` }}
                aria-current={isActive ? 'page' : undefined}
              >
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-md ${
                    isActive ? 'bg-primary/20' : 'bg-surface-2'
                  }`}
                >
                  <Icon
                    name={item?.icon}
                    size={20}
                    color={isActive ? 'var(--color-primary)' : 'currentColor'}
                  />
                </div>
                <div className="flex flex-col">
                  <span className="font-heading font-500 text-base leading-tight">
                    {item?.label}
                  </span>
                  <span className="text-xs text-muted-foreground mt-0.5">
                    {item?.description}
                  </span>
                </div>
                {isActive && (
                  <Icon
                    name="ChevronRight"
                    size={16}
                    color="var(--color-primary)"
                    className="ml-auto"
                  />
                )}
              </NavLink>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="px-6 pb-8 pt-4 border-t border-border">
          <p className="text-xs text-muted-foreground text-center font-mono">
            SubFinder v1.0 · 2026
          </p>
        </div>
      </div>
    </>
  );
};

export default MobileMenu;