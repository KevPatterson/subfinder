import React, { useState } from "react";
import Input from "components/ui/Input";
import Button from "components/ui/Button";
import Icon from "components/AppIcon";
import { useAuth } from "../../../contexts/AuthContext";

const RegisterForm = ({ onSuccess }) => {
  const { signUp, isConfigured } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState("");

  const getPasswordStrength = (password) => {
    if (!password) return { level: 0, label: "", color: "" };
    let score = 0;
    if (password?.length >= 8) score++;
    if (/[A-Z]/?.test(password)) score++;
    if (/[0-9]/?.test(password)) score++;
    if (/[^A-Za-z0-9]/?.test(password)) score++;
    if (score <= 1) return { level: 1, label: "Débil", color: "#FF6B6B" };
    if (score === 2) return { level: 2, label: "Regular", color: "#FFB020" };
    if (score === 3) return { level: 3, label: "Buena", color: "#F5A623" };
    return { level: 4, label: "Fuerte", color: "#00D4AA" };
  };

  const strength = getPasswordStrength(formData?.password);

  const validate = () => {
    const newErrors = {};
    if (!formData?.name?.trim()) newErrors.name = "El nombre es obligatorio.";
    if (!formData?.email) {
      newErrors.email = "El correo electrónico es obligatorio.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(formData?.email)) {
      newErrors.email = "Ingresa un correo electrónico válido.";
    }
    if (!formData?.password) {
      newErrors.password = "La contraseña es obligatoria.";
    } else if (formData?.password?.length < 8) {
      newErrors.password = "La contraseña debe tener al menos 8 caracteres.";
    }
    if (!formData?.confirmPassword) {
      newErrors.confirmPassword = "Confirma tu contraseña.";
    } else if (formData?.password !== formData?.confirmPassword) {
      newErrors.confirmPassword = "Las contraseñas no coinciden.";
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
      await signUp(formData?.email, formData?.password, formData?.name);
      onSuccess({ email: formData?.email, name: formData?.name });
    } catch (error) {
      setAuthError(
        error?.message === 'User already registered' ?'Este correo ya está registrado. Intenta iniciar sesión.' : error?.message ||'Error al crear la cuenta. Inténtalo de nuevo.'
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
        label="Nombre completo"
        type="text"
        id="register-name"
        name="name"
        placeholder="Tu nombre"
        value={formData?.name}
        onChange={handleChange}
        error={errors?.name}
        required
        disabled={loading}
      />
      <Input
        label="Correo electrónico"
        type="email"
        id="register-email"
        name="email"
        placeholder="tu@correo.com"
        value={formData?.email}
        onChange={handleChange}
        error={errors?.email}
        required
        disabled={loading}
      />
      <div>
        <Input
          label="Contraseña"
          type="password"
          id="register-password"
          name="password"
          placeholder="Mínimo 8 caracteres"
          value={formData?.password}
          onChange={handleChange}
          error={errors?.password}
          required
          disabled={loading}
        />
        {formData?.password && (
          <div className="mt-2 px-1">
            <div className="flex gap-1 mb-1">
              {[1, 2, 3, 4]?.map((i) => (
                <div
                  key={i}
                  className="h-1 flex-1 rounded-full transition-all duration-300"
                  style={{
                    backgroundColor:
                      i <= strength?.level ? strength?.color : "rgba(240,240,255,0.1)",
                  }}
                />
              ))}
            </div>
            <p className="text-xs" style={{ color: strength?.color }}>
              Contraseña {strength?.label}
            </p>
          </div>
        )}
      </div>
      <Input
        label="Confirmar contraseña"
        type="password"
        id="register-confirm"
        name="confirmPassword"
        placeholder="Repite tu contraseña"
        value={formData?.confirmPassword}
        onChange={handleChange}
        error={errors?.confirmPassword}
        required
        disabled={loading}
      />
      <Button
        variant="default"
        size="lg"
        fullWidth
        loading={loading}
        iconName={loading ? undefined : "UserPlus"}
        iconPosition="left"
        className="mt-2"
      >
        {loading ? "Creando cuenta..." : "Crear cuenta"}
      </Button>
    </form>
  );
};

export default RegisterForm;