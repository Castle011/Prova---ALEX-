import React, { useState } from 'react';
import { Wrench, Lock, User, ArrowRight, ShieldCheck, Loader2 } from 'lucide-react';

interface Props {
  onLogin: () => void;
}

export const LoginScreen: React.FC<Props> = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulated API call / Validation
    setTimeout(() => {
      if (email === 'admin' && password === '123456') {
        onLogin();
      } else {
        setError('Credenciais inválidas. Tente novamente.');
        setIsLoading(false);
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-tech-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-tech-800 rounded-2xl border border-tech-700 shadow-2xl overflow-hidden animate-fade-in">
        
        {/* Header Section */}
        <div className="bg-tech-900/50 p-8 text-center border-b border-tech-700">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-tech-accent/10 mb-4 border border-tech-accent/20">
            <Wrench className="w-8 h-8 text-tech-accent" />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            AutoTech <span className="text-tech-accent">Pro</span>
          </h1>
          <p className="text-slate-400 text-sm mt-2 font-mono">
            Sistema Integrado de Inspeção
          </p>
        </div>

        {/* Form Section */}
        <div className="p-8">
          <form onSubmit={handleLogin} className="space-y-6">
            
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                ID Técnico
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-slate-500" />
                </div>
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-tech-900 border border-tech-700 text-white text-sm rounded-lg focus:ring-tech-accent focus:border-tech-accent block w-full pl-10 p-3 transition-colors outline-none"
                  placeholder="admin"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                Senha de Acesso
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-slate-500" />
                </div>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-tech-900 border border-tech-700 text-white text-sm rounded-lg focus:ring-tech-accent focus:border-tech-accent block w-full pl-10 p-3 transition-colors outline-none"
                  placeholder="••••••"
                  required
                />
              </div>
            </div>

            {error && (
              <div className="p-3 rounded bg-tech-danger/10 border border-tech-danger/20 text-tech-danger text-sm flex items-center gap-2">
                <ShieldCheck className="w-4 h-4" />
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex items-center justify-center gap-2 text-white bg-tech-accent hover:bg-blue-600 focus:ring-4 focus:outline-none focus:ring-blue-300 font-bold rounded-lg text-sm px-5 py-3.5 text-center transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-500/20"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Autenticando...
                </>
              ) : (
                <>
                  Acessar Plataforma
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </button>
          </form>

          {/* Test Credentials Hint */}
          <div className="mt-8 pt-6 border-t border-tech-700 text-center">
             <p className="text-xs text-slate-500 mb-2">Ambiente de Teste • Credenciais:</p>
             <code className="bg-tech-900 px-3 py-1.5 rounded border border-tech-700 text-slate-300 text-xs font-mono">
               User: admin &nbsp;|&nbsp; Pass: 123456
             </code>
          </div>
        </div>
      </div>
    </div>
  );
};