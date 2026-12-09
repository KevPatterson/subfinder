import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthenticatedHeader from 'components/ui/AuthenticatedHeader';
import HistoryItem from './components/HistoryItem';
import HistoryEmptyState from './components/HistoryEmptyState';
import ClearHistoryDialog from './components/ClearHistoryDialog';
import HistoryHeader from './components/HistoryHeader';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';

const History = () => {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showClearDialog, setShowClearDialog] = useState(false);

  const loadHistory = useCallback(async () => {
    if (!user) return;
    try {
      setLoading(true);
      const { data, error } = await supabase
        ?.from('search_history')
        ?.select('*')
        ?.eq('user_id', user?.id)
        ?.order('created_at', { ascending: false });
      if (error) throw error;
      setHistory(data || []);
    } catch (err) {
      setHistory([]);
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    loadHistory();
  }, [loadHistory]);

  const handleReplay = (item) => {
    navigate('/results', {
      state: {
        query: item?.query,
        language: item?.language,
      },
    });
  };

  const handleClearAll = () => {
    setShowClearDialog(true);
  };

  const handleConfirmClear = async () => {
    setShowClearDialog(false);
    try {
      await supabase
        ?.from('search_history')
        ?.delete()
        ?.eq('user_id', user?.id);
      setHistory([]);
    } catch (err) {
      // silently fail — user sees empty list anyway
    }
  };

  const handleCancelClear = () => {
    setShowClearDialog(false);
  };

  const handleLogout = async () => {
    try {
      await signOut();
    } catch (err) {
      // ignore
    }
    navigate('/login');
  };

  const userName = user?.user_metadata?.full_name || user?.email || 'Usuario';

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: 'var(--color-background)' }}
    >
      <AuthenticatedHeader
        isAuthenticated={!!user}
        userName={userName}
        onLogout={handleLogout}
      />
      <main className="flex-1 w-full max-w-3xl mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-10">
        <HistoryHeader count={history?.length} onClearAll={handleClearAll} />

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="flex flex-col items-center gap-3">
              <div
                className="w-8 h-8 rounded-full border-2 border-t-transparent animate-spin"
                style={{ borderColor: 'var(--color-primary)', borderTopColor: 'transparent' }}
              />
              <p className="text-sm" style={{ color: 'var(--color-muted-foreground)' }}>
                Cargando historial...
              </p>
            </div>
          </div>
        ) : history?.length === 0 ? (
          <HistoryEmptyState />
        ) : (
          <div className="flex flex-col gap-2 md:gap-3">
            {history?.map((item, index) => (
              <HistoryItem
                key={item?.id}
                item={item}
                onReplay={handleReplay}
                index={index}
              />
            ))}
          </div>
        )}
      </main>
      {showClearDialog && (
        <ClearHistoryDialog
          onConfirm={handleConfirmClear}
          onCancel={handleCancelClear}
        />
      )}
    </div>
  );
};

export default History;