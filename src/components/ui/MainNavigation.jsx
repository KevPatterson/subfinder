import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import Icon from 'components/AppIcon';
import { useAuth } from '../../contexts/AuthContext';

const publicNavItems = [
  { label: 'Buscar', path: '/home', icon: 'Search' },
  { label: 'Cuenta', path: '/login', icon: 'User' },
];

const authNavItems = [
  { label: 'Buscar', path: '/home', icon: 'Search' },
  { label: 'Favoritos', path: '/favorites', icon: 'Heart' },
  { label: 'Historial', path: '/history', icon: 'Clock' },
];

const MainNavigation = ({ onMobileMenuToggle, isMobileMenuOpen }) => {
  const location = useLocation();
  const { user } = useAuth();
  const navItems = user ? authNavItems : publicNavItems;

  return (
    <nav className="hidden lg:flex items-center gap-1">
      {navItems?.map((item) => {
        const isActive =
          location?.pathname === item?.path ||
          (item?.path === '/home' && location?.pathname === '/');

        return (
          <NavLink
            key={item?.path}
            to={item?.path}
            className={`nav-link flex items-center gap-2 ${isActive ? 'active' : ''}`}
            aria-current={isActive ? 'page' : undefined}
          >
            <Icon
              name={item?.icon}
              size={16}
              color={isActive ? 'var(--color-primary)' : 'currentColor'}
            />
            <span>{item?.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
};

export default MainNavigation;