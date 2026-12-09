import React, { useState } from "react";
import Input from "components/ui/Input";
import Button from "components/ui/Button";
import Icon from "components/AppIcon";
import { useAuth } from "../../../contexts/AuthContext";

const LoginForm = ({ onSuccess }) => {
  const { signIn, isConfigured } = useAuth();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState("");

  const validate = () => {
    const newErrors = {};
    if (!formData?.email) {
      newErrors.email = "El correo electrónico es obligatorio.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(formData?.email)) {
      newErrors.email = "Ingresa un correo electrónico válido.";
    }
    if (!formData?.password) {
      newErrors.password = "La contraseña es obligatoria.";
    }
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e?.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
    setAuthError("");
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    if (!isConfigured) {
      setAuthError('Supabase no está configurado. Añade VITE_SUPABASE_URL y VITE_SUPABASE_ANON_KEY en el archivo .env.');
      return;
    }
    const validationErrors = validate();
    if (Object.keys(validationErrors)?.length > 0) {
      setErrors(validationErrors);
      return;
    }
    setLoading(true);
    try {
      const data = await signIn(formData?.email, formData?.password);
      const name = data?.user?.user_metadata?.full_name || formData?.email;
      onSuccess({ email: formData?.email, name });
    } catch (error) {
      setAuthError(
        error?.message === 'Invalid login credentials' ?'Correo o contraseña incorrectos. Verifica tus datos.' : error?.message ||'Error al iniciar sesión. Inténtalo de nuevo.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
      {authError && (
        <div className="flex items-start gap-3 p-3 rounded-lg bg-[rgba(255,107,107,0.1)] border border-[rgba(255,107,107,0.3)]">
          <Icon name="AlertCircle" size={16} color="var(--color-error)" className="mt-0.5 flex-shrink-0" />
          <p className="text-sm text-[#FF6B6B] leading-snug">{authError}</p>
        </div>
      )}
      <Input
        label="Correo electrónico"
        type="email"
        id="login-email"
        name="email"
        placeholder="tu@correo.com"
        value={formData?.email}
        onChange={handleChange}
        error={errors?.email}
        required
        disabled={loading}
      />
      <Input
        label="Contraseña"
        type="password"
        id="login-password"
        name="password"
        placeholder="Tu contraseña"
        value={formData?.password}
        onChange={handleChange}
        error={errors?.password}
        required
        disabled={loading}
      />
      <Button
        variant="default"
        size="lg"
        fullWidth
        loading={loading}
        iconName={loading ? undefined : "LogIn"}
        iconPosition="left"
        className="mt-2"
      >
        {loading ? "Iniciando sesión..." : "Iniciar sesión"}
      </Button>
    </form>
  );
};

export default LoginForm;