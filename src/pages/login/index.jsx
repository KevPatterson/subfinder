import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import Icon from "components/AppIcon";
import BrandHeader from "./components/BrandHeader";
import AuthTabs from "./components/AuthTabs";
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm";
import SuccessToast from "./components/SuccessToast";

const Login = () => {
  const [activeTab, setActiveTab] = useState("login");
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();

  const handleTabChange = (tab) => {
    setActiveTab(tab);
  };

  const handleAuthSuccess = ({ email, name }) => {
    const message =
      activeTab === "login"
        ? `¡Bienvenido de nuevo, ${name || email}!`
        : `¡Cuenta creada con éxito! Bienvenido, ${name || email}.`;
    setToast(message);
    setTimeout(() => {
      navigate("/home");
    }, 1800);
  };

  const handleDismissToast = () => {
    setToast(null);
  };

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center px-4 py-10 md:py-16 relative overflow-hidden"
      style={{ backgroundColor: "var(--color-background)" }}
    >
      {/* Background decorative elements */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(233,69,96,0.08) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(108,92,231,0.06) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
        aria-hidden="true"
      />
      {/* Toast notification */}
      {toast && <SuccessToast message={toast} onDismiss={handleDismissToast} />}
      {/* Main card */}
      <div
        className="relative w-full max-w-md rounded-2xl border p-6 md:p-8 shadow-xl"
        style={{
          backgroundColor: "var(--color-card)",
          borderColor: "rgba(240,240,255,0.1)",
          boxShadow: "0 24px 48px rgba(0,0,0,0.4), 0 0 0 1px rgba(240,240,255,0.05)",
        }}
      >
        {/* Brand header */}
        <BrandHeader />

        {/* Tabs */}
        <AuthTabs activeTab={activeTab} onTabChange={handleTabChange} />

        {/* Form content */}
        <div>
          {activeTab === "login" ? (
            <LoginForm onSuccess={handleAuthSuccess} />
          ) : (
            <RegisterForm onSuccess={handleAuthSuccess} />
          )}
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 my-5">
          <div className="flex-1 h-px" style={{ backgroundColor: "rgba(240,240,255,0.08)" }} />
          <span className="text-xs" style={{ color: "var(--color-muted-foreground)", fontFamily: "var(--font-mono)" }}>
            o continúa con
          </span>
          <div className="flex-1 h-px" style={{ backgroundColor: "rgba(240,240,255,0.08)" }} />
        </div>

        <div className="grid grid-cols-2 gap-3">
          {[
            { icon: "Chrome", label: "Google" },
            { icon: "Github", label: "GitHub" },
          ]?.map((provider) => (
            <button
              key={provider?.label}
              className="flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg border text-sm font-medium transition-all duration-250 hover:border-[rgba(240,240,255,0.3)] hover:bg-[rgba(240,240,255,0.04)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E94560]"
              style={{
                borderColor: "rgba(240,240,255,0.1)",
                color: "var(--color-muted-foreground)",
                fontFamily: "var(--font-body)",
              }}
              onClick={() => {}}
              type="button"
            >
              <Icon name={provider?.icon} size={16} color="currentColor" />
              <span>{provider?.label}</span>
            </button>
          ))}
        </div>

        {/* Footer note */}
        <p
          className="text-xs text-center mt-6"
          style={{ color: "var(--color-muted-foreground)", fontFamily: "var(--font-body)" }}
        >
          Al continuar, aceptas nuestros{" "}
          <span className="underline cursor-pointer hover:text-[#E94560] transition-colors duration-200">
            Términos de servicio
          </span>{" "}
          y{" "}
          <span className="underline cursor-pointer hover:text-[#E94560] transition-colors duration-200">
            Política de privacidad
          </span>
          .
        </p>
      </div>
      {/* Back to home link */}
      <button
        onClick={() => navigate("/home")}
        className="flex items-center gap-2 mt-6 text-sm transition-colors duration-200 hover:text-[#E94560] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E94560] rounded px-2 py-1"
        style={{ color: "var(--color-muted-foreground)", fontFamily: "var(--font-body)" }}
        type="button"
      >
        <Icon name="ArrowLeft" size={15} color="currentColor" />
        Volver al inicio
      </button>
      {/* Footer */}
      <p
        className="mt-8 text-xs"
        style={{ color: "rgba(136,136,170,0.5)", fontFamily: "var(--font-mono)" }}
      >
        SubFinder &copy; {new Date()?.getFullYear()} · Todos los derechos reservados
      </p>
    </div>
  );
};

export default Login;