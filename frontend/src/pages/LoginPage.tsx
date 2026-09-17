import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, Loader2, AlertCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function LoginPage() {
  const { login, logout } = useApp();
  const navigate = useNavigate();

  // Visiting /login always clears any existing session.
  // This ensures that pressing the browser Back button from the Dashboard
  // logs the user out and forces re-authentication.
  React.useEffect(() => {
    logout();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [shouldShake, setShouldShake] = useState(false);


  const triggerShake = () => {
    setShouldShake(true);
    setTimeout(() => setShouldShake(false), 500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setEmailError('');
    setPasswordError('');
    setShouldShake(false);

    const trimmedEmail = email.trim();
    let hasError = false;

    // Security & structure validation for email
    if (!trimmedEmail) {
      setEmailError('L\'adresse email est requise.');
      hasError = true;
    } else if (trimmedEmail.length > 255) {
      setEmailError('L\'adresse email ne doit pas dépasser 255 caractères.');
      hasError = true;
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(trimmedEmail)) {
        setEmailError('Veuillez saisir une adresse email valide.');
        hasError = true;
      }
    }

    // Security & length validation for password
    if (!password) {
      setPasswordError('Le mot de passe est requis.');
      hasError = true;
    } else if (password.length < 5) {
      setPasswordError('Le mot de passe doit comporter au moins 5 caractères.');
      hasError = true;
    } else if (password.length > 128) {
      setPasswordError('Le mot de passe ne doit pas dépasser 128 caractères.');
      hasError = true;
    }

    if (hasError) {
      triggerShake();
      return;
    }

    setLoading(true);

    try {
      const success = await login(trimmedEmail, password);
      if (success) {
        navigate('/dashboard');
      } else {
        triggerError('Identifiants incorrects.');
      }
    } catch (err: any) {
      console.error(err);
      triggerError(err.response?.data?.error || 'Une erreur est survenue lors de la connexion.');
    } finally {
      setLoading(false);
    }
  };

  const triggerError = (msg: string) => {
    setError(msg);
    triggerShake();
  };

  return (
    <div className="relative min-h-screen bg-slate-950 flex items-center justify-center p-4 overflow-hidden">
      {/* Background radial blurs */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-cyan-500/20 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[350px] h-[350px] bg-indigo-500/20 rounded-full blur-[80px] pointer-events-none" />

      {/* Login Card */}
      <div className={`w-full max-w-md glass-panel rounded-2xl p-8 shadow-2xl relative border border-slate-800/80 transition-all duration-300 ${shouldShake ? 'animate-shake' : ''
        }`}>

        {/* Brand/Header */}
        <div className="text-center mb-8">
          <img
            src="/excel-logo.png"
            alt="Excel Clearance Logo"
            className="w-100 h-14 mx-auto"
          />
          <p className="text-sm text-slate-400 mt-1">Système de gestion et de facturation logistique</p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-xl flex items-start gap-3 text-sm animate-in fade-in slide-in-from-top-2 duration-200">
            <AlertCircle className="w-5 h-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Adresse Email
            </label>
            <div className="relative">
              <Mail className={`absolute left-4 top-3.5 w-5 h-5 transition-colors ${emailError ? 'text-rose-400' : 'text-slate-500'}`} />
              <input
                type="email"
                placeholder="Ex: admin@excelclearance.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (emailError) setEmailError('');
                }}
                className={`w-full bg-slate-900/60 border rounded-xl pl-12 pr-4 py-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 transition text-sm ${emailError
                    ? 'border-rose-500/50 focus:border-rose-500 focus:ring-rose-500'
                    : 'border-slate-800 focus:border-cyan-500 focus:ring-cyan-500'
                  }`}
              />
            </div>
            {emailError && (
              <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1.5 animate-in fade-in slide-in-from-top-1 duration-200">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{emailError}</span>
              </p>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
              Mot de passe
            </label>
            <div className="relative">
              <Lock className={`absolute left-4 top-3.5 w-5 h-5 transition-colors ${passwordError ? 'text-rose-400' : 'text-slate-500'}`} />
              <input
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (passwordError) setPasswordError('');
                }}
                className={`w-full bg-slate-900/60 border rounded-xl pl-12 pr-4 py-3 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-1 transition text-sm ${passwordError
                    ? 'border-rose-500/50 focus:border-rose-500 focus:ring-rose-500'
                    : 'border-slate-800 focus:border-cyan-500 focus:ring-cyan-500'
                  }`}
              />
            </div>
            {passwordError && (
              <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1.5 animate-in fade-in slide-in-from-top-1 duration-200">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{passwordError}</span>
              </p>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-cyan-500 to-indigo-600 hover:from-cyan-400 hover:to-indigo-500 text-white font-bold py-3.5 px-4 rounded-xl shadow-lg shadow-cyan-500/20 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-slate-950 transition duration-200 mt-6 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Identification en cours...</span>
              </>
            ) : (
              <span>Se Connecter</span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
