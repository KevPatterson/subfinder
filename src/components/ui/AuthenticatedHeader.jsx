import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Icon from 'components/AppIcon';
import MainNavigation from 'components/ui/MainNavigation';
import MobileMenu from 'components/ui/MobileMenu';

const AuthenticatedHeader = ({ isAuthenticated = false, userName = '', onLogout }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const handleMobileMenuClose = () => {
    setIsMobileMenuOpen(false);
  };

  const handleUserDropdownToggle = () => {
    setIsUserDropdownOpen((prev) => !prev);
  };

  const handleLogout = () => {
    setIsUserDropdownOpen(false);
    if (onLogout) onLogout();
    navigate('/login');
  };

  const handleLoginClick = () => {
    navigate('/login');
  };

  // Close user dropdown on outside click
  const handleDropdownBlur = (e) => {
    if (!e?.currentTarget?.contains(e?.relatedTarget)) {
      setIsUserDropdownOpen(false);
    }
  };

  return (
    <>
      <header className="nav-header w-full" role="banner">
        <div className="max-w-container mx-auto px-4 h-full flex items-center justify-between gap-4">

          {/* Mobile menu button - hidden on desktop */}
          <button
            onClick={handleMobileMenuToggle}
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-colors duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring flex-shrink-0"
            aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-menu"
          >
            <Icon name={isMobileMenuOpen ? 'X' : 'Menu'} size={22} />
          </button>

          {/* Logo */}
          <Link
            to="/home"
            className="flex items-center gap-2.5 flex-shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md px-1"
            aria-label="SubFinder - Ir al inicio"
          >
            <div
              className="flex items-center justify-center w-8 h-8 rounded-md flex-shrink-0 transition-all duration-250 hover:scale-105"
              style={{
                background: 'linear-gradient(135deg, rgba(233,69,96,0.2), rgba(245,166,35,0.2))',
                border: '1px solid rgba(233,69,96,0.3)',
              }}
            >
              <Icon name="Film" size={18} color="var(--color-primary)" />
            </div>
            <span
              className="font-heading font-700 text-xl brand-gradient hidden sm:block"
              style={{ fontWeight: 700 }}
            >
              SubFinder
            </span>
          </Link>

          {/* Desktop navigation */}
          <div className="flex-1 flex justify-center">
            <MainNavigation
              onMobileMenuToggle={handleMobileMenuToggle}
              isMobileMenuOpen={isMobileMenuOpen}
            />
          </div>

          {/* Right side: user actions */}
          <div className="flex items-center gap-2 flex-shrink-0">
            {isAuthenticated ? (
              <div
                className="relative"
                onBlur={handleDropdownBlur}
              >
                <button
                  onClick={handleUserDropdownToggle}
                  className="flex items-center gap-2 px-3 py-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring min-h-touch"
                  aria-label="Menú de usuario"
                  aria-expanded={isUserDropdownOpen}
                  aria-haspopup="true"
                >
                  <div
                    className="flex items-center justify-center w-7 h-7 rounded-full flex-shrink-0"
                    style={{
                      background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))',
                    }}
                  >
                    <Icon name="User" size={14} color="#FFFFFF" />
                  </div>
                  {userName && (
                    <span className="hidden md:block font-body text-sm font-500 text-foreground max-w-24 truncate">
                      {userName}
                    </span>
                  )}
                  <Icon
                    name="ChevronDown"
                    size={14}
                    className={`hidden md:block transition-transform duration-250 ${isUserDropdownOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {/* User dropdown */}
                {isUserDropdownOpen && (
                  <div
                    className="absolute right-0 top-full mt-2 w-48 rounded-md border border-border shadow-modal overflow-hidden"
                    style={{
                      backgroundColor: 'var(--color-surface-2)',
                      zIndex: 'var(--z-dropdown)',
                      animation: 'fadeSlideIn 200ms ease-out both',
                    }}
                    role="menu"
                  >
                    <div className="px-4 py-3 border-b border-border">
                      <p className="text-xs text-muted-foreground font-mono">Sesión activa</p>
                      {userName && (
                        <p className="text-sm font-500 text-foreground truncate mt-0.5">{userName}</p>
                      )}
                    </div>
                    <div className="py-1">
                      <Link
                        to="/favorites"
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors duration-250"
                        role="menuitem"
                        onClick={() => setIsUserDropdownOpen(false)}
                      >
                        <Icon name="Heart" size={15} />
                        Favoritos
                      </Link>
                      <Link
                        to="/history"
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-muted transition-colors duration-250"
                        role="menuitem"
                        onClick={() => setIsUserDropdownOpen(false)}
                      >
                        <Icon name="Clock" size={15} />
                        Historial
                      </Link>
                    </div>
                    <div className="py-1 border-t border-border">
                      <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 w-full px-4 py-2.5 text-sm text-destructive hover:bg-destructive/10 transition-colors duration-250"
                        role="menuitem"
                      >
                        <Icon name="LogOut" size={15} color="var(--color-destructive)" />
                        Cerrar sesión
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={handleLoginClick}
                className="flex items-center gap-2 px-4 py-2 rounded-md text-sm font-heading font-500 transition-all duration-250 btn-press btn-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring min-h-touch"
                style={{
                  backgroundColor: 'var(--color-primary)',
                  color: 'var(--color-primary-foreground)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#c73350';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--color-primary)';
                }}
              >
                <Icon name="LogIn" size={16} color="#FFFFFF" />
                <span className="hidden sm:block">Iniciar sesión</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={handleMobileMenuClose}
      />
    </>
  );
};

export default AuthenticatedHeader;