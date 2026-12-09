import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import Icon from "components/AppIcon";
import Button from "components/ui/Button";
import AuthenticatedHeader from "components/ui/AuthenticatedHeader";
import FavoritesGrid from "./components/FavoritesGrid";
import EmptyFavorites from "./components/EmptyFavorites";
import ConfirmModal from "./components/ConfirmModal";
import ToastNotification from "./components/ToastNotification";
import { useAuth } from "../../contexts/AuthContext";
import {
  getFavorites,
  removeFavorite,
  clearAllFavorites,
} from "../../services/favoritesService";

const FavoritesPage = () => {
  const navigate = useNavigate();
  const { user, signOut } = useAuth();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [confirmModal, setConfirmModal] = useState({ isOpen: false, targetId: null });
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });
  };

  const loadFavorites = useCallback(async () => {
    if (!user) return;
    try {
      setLoading(true);
      const data = await getFavorites(user?.id);
      setFavorites(data);
    } catch (err) {
      showToast("Error al cargar favoritos.", "error");
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }
    loadFavorites();
  }, [user, loadFavorites, navigate]);

  const handleRemoveRequest = (id) => {
    setConfirmModal({ isOpen: true, targetId: id });
  };

  const handleConfirmRemove = async () => {
    const removed = favorites?.find((f) => f?.id === confirmModal?.targetId);
    setConfirmModal({ isOpen: false, targetId: null });
    try {
      await removeFavorite(removed?.id, user?.id);
      setFavorites((prev) => prev?.filter((f) => f?.id !== removed?.id));
      if (removed) {
        showToast(`"${removed?.title}" eliminado de favoritos.`, "success");
      }
    } catch (err) {
      showToast("Error al eliminar el favorito.", "error");
    }
  };

  const handleCancelRemove = () => {
    setConfirmModal({ isOpen: false, targetId: null });
  };

  const handleDownload = (subtitle) => {
    showToast(`Descargando "${subtitle?.title}"...`, "success");
    if (subtitle?.downloadUrl && subtitle?.downloadUrl !== '#') {
      window.open(subtitle?.downloadUrl, "_blank", "noopener,noreferrer");
    }
  };

  const handleClearAll = async () => {
    try {
      await clearAllFavorites(user?.id);
      setFavorites([]);
      showToast("Todos los favoritos han sido eliminados.", "success");
    } catch (err) {
      showToast("Error al limpiar favoritos.", "error");
    }
  };

  const handleLogout = async () => {
    try {
      await signOut();
    } catch (err) {
      // ignore
    }
    navigate("/login");
  };

  const userName = user?.user_metadata?.full_name || user?.email || "Usuario";

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--color-background)" }}>
      
      <AuthenticatedHeader
        isAuthenticated={!!user}
        userName={userName}
        onLogout={handleLogout}
      />
      <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 md:px-6 lg:px-8 py-8 md:py-10">
        {/* Page header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div
              className="flex items-center justify-center w-10 h-10 rounded-lg flex-shrink-0"
              style={{
                background: "linear-gradient(135deg, rgba(233,69,96,0.2), rgba(108,92,231,0.2))",
                border: "1px solid rgba(233,69,96,0.25)"
              }}>
              <Icon name="Heart" size={20} color="var(--color-primary)" />
            </div>
            <div>
              <h1
                className="font-heading font-bold text-2xl md:text-3xl"
                style={{ color: "var(--color-foreground)" }}>
                Mis Favoritos
              </h1>
              {!loading && favorites?.length > 0 &&
                <p
                  className="text-sm mt-0.5"
                  style={{ color: "var(--color-muted-foreground)" }}>
                  {favorites?.length} subtítulo{favorites?.length !== 1 ? "s" : ""} guardado{favorites?.length !== 1 ? "s" : ""}
                </p>
              }
            </div>
          </div>

          {!loading && favorites?.length > 0 &&
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                iconName="Search"
                iconPosition="left"
                onClick={() => navigate("/home")}>
                Buscar más
              </Button>
              <Button
                variant="ghost"
                size="sm"
                iconName="Trash2"
                iconPosition="left"
                onClick={handleClearAll}>
                Limpiar todo
              </Button>
            </div>
          }
        </div>

        {/* Content */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="flex flex-col items-center gap-3">
              <div
                className="w-8 h-8 rounded-full border-2 border-t-transparent animate-spin"
                style={{ borderColor: "var(--color-primary)", borderTopColor: "transparent" }}
              />
              <p className="text-sm" style={{ color: "var(--color-muted-foreground)" }}>
                Cargando favoritos...
              </p>
            </div>
          </div>
        ) : favorites?.length === 0 ? (
          <EmptyFavorites />
        ) : (
          <FavoritesGrid
            favorites={favorites}
            onRemove={handleRemoveRequest}
            onDownload={handleDownload} />
        )}
      </main>

      {/* Footer */}
      <footer
        className="w-full border-t py-6 mt-8"
        style={{
          borderColor: "var(--color-border)",
          backgroundColor: "var(--color-card)"
        }}>
        <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p
            className="text-xs font-mono"
            style={{ color: "var(--color-muted-foreground)" }}>
            &copy; {new Date()?.getFullYear()} SubFinder. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/home")}
              className="text-xs transition-colors duration-250 hover:text-foreground"
              style={{ color: "var(--color-muted-foreground)" }}>
              Buscar
            </button>
            <button
              onClick={() => navigate("/history")}
              className="text-xs transition-colors duration-250 hover:text-foreground"
              style={{ color: "var(--color-muted-foreground)" }}>
              Historial
            </button>
          </div>
        </div>
      </footer>

      {/* Confirm modal */}
      <ConfirmModal
        isOpen={confirmModal?.isOpen}
        title="Eliminar favorito"
        message="¿Estás seguro de que deseas eliminar este subtítulo de tus favoritos? Esta acción no se puede deshacer."
        onConfirm={handleConfirmRemove}
        onCancel={handleCancelRemove} />
      
      {/* Toast */}
      <ToastNotification toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
};

export default FavoritesPage;