import React from 'react';
import { useNavigate } from 'react-router-dom';
import Icon from 'components/AppIcon';
import Button from 'components/ui/Button';

const HistoryEmptyState = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center py-20 md:py-28 px-4 text-center">
      <div
        className="flex items-center justify-center w-16 h-16 md:w-20 md:h-20 rounded-2xl mb-6"
        style={{
          background: 'linear-gradient(135deg, rgba(233,69,96,0.15), rgba(108,92,231,0.15))',
          border: '1px solid rgba(233,69,96,0.2)',
        }}
      >
        <Icon name="Clock" size={32} color="var(--color-muted-foreground)" />
      </div>
      <h2
        className="text-xl md:text-2xl font-semibold mb-2"
        style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-foreground)' }}
      >
        Sin historial
      </h2>
      <p
        className="text-sm md:text-base max-w-xs mb-8"
        style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-body)' }}
      >
        Tus búsquedas anteriores aparecerán aquí para que puedas repetirlas fácilmente.
      </p>
      <Button
        variant="default"
        iconName="Search"
        iconPosition="left"
        onClick={() => navigate('/home')}
      >
        Buscar subtítulos
      </Button>
    </div>
  );
};

export default HistoryEmptyState;