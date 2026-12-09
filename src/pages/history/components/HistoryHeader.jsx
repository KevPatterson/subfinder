import React from 'react';

import Button from 'components/ui/Button';

const HistoryHeader = ({ count, onClearAll }) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6 md:mb-8">
      <div>
        <h1
          className="text-2xl md:text-3xl font-bold"
          style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-foreground)' }}
        >
          Historial
        </h1>
        {count > 0 && (
          <p
            className="text-sm mt-1"
            style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-body)' }}
          >
            {count} {count === 1 ? 'búsqueda guardada' : 'búsquedas guardadas'}
          </p>
        )}
      </div>
      {count > 0 && (
        <Button
          variant="outline"
          size="sm"
          iconName="Trash2"
          iconPosition="left"
          onClick={onClearAll}
        >
          Borrar historial
        </Button>
      )}
    </div>
  );
};

export default HistoryHeader;