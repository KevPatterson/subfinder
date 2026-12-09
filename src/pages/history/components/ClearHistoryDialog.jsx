import React from 'react';
import Icon from 'components/AppIcon';
import Button from 'components/ui/Button';

const ClearHistoryDialog = ({ onConfirm, onCancel }) => {
  return (
    <div
      className="fixed inset-0 flex items-center justify-center z-50 px-4"
      style={{ backgroundColor: 'rgba(13,13,26,0.85)' }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="clear-dialog-title"
    >
      <div
        className="w-full max-w-sm rounded-2xl p-6 border"
        style={{
          backgroundColor: 'var(--color-surface-3)',
          borderColor: 'rgba(240,240,255,0.12)',
          boxShadow: 'var(--shadow-xl)',
        }}
      >
        <div className="flex items-center gap-3 mb-4">
          <div
            className="flex items-center justify-center w-10 h-10 rounded-xl flex-shrink-0"
            style={{ backgroundColor: 'rgba(255,107,107,0.15)' }}
          >
            <Icon name="Trash2" size={20} color="var(--color-destructive)" />
          </div>
          <h3
            id="clear-dialog-title"
            className="text-lg font-semibold"
            style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-foreground)' }}
          >
            Borrar historial
          </h3>
        </div>
        <p
          className="text-sm mb-6"
          style={{ color: 'var(--color-muted-foreground)', fontFamily: 'var(--font-body)' }}
        >
          ¿Estás seguro de que deseas eliminar todo el historial de búsquedas? Esta acción no se puede deshacer.
        </p>
        <div className="flex gap-3">
          <Button variant="outline" fullWidth onClick={onCancel}>
            Cancelar
          </Button>
          <Button variant="destructive" fullWidth iconName="Trash2" iconPosition="left" onClick={onConfirm}>
            Borrar todo
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ClearHistoryDialog;