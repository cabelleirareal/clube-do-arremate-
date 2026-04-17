import React, { Component, ErrorInfo, ReactNode } from "react";
import { AlertCircle, RefreshCw } from "lucide-react";

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      let errorMessage = "Ocorreu um erro inesperado.";
      
      try {
        // Check if it's a Firestore JSON error
        const parsed = JSON.parse(this.state.error?.message || "");
        if (parsed.error) {
          if (parsed.error.includes('client is offline')) {
            errorMessage = "Erro de conexão com o Firebase. Certifique-se de que o banco de dados Firestore foi criado no Console do Firebase e que as configurações em firebase-applet-config.json estão corretas.";
          } else if (parsed.operationType) {
            errorMessage = `Erro de permissão no Firestore (${parsed.operationType}). Verifique seu plano e as regras de segurança.`;
          }
        }
      } catch (e) {
        // Not a JSON error
      }

      return (
        <div className="min-h-screen flex items-center justify-center bg-brand-off-white p-6">
          <div className="bg-white p-12 rounded-sm shadow-2xl max-w-md text-center border-t-4 border-red-600">
            <AlertCircle className="w-16 h-16 text-red-600 mx-auto mb-6" />
            <h1 className="text-2xl font-serif font-bold text-brand-dark mb-4">Ops! Algo deu errado.</h1>
            <p className="text-gray-600 mb-8 leading-relaxed">
              {errorMessage}
            </p>
            <button 
              onClick={() => window.location.reload()}
              className="flex items-center justify-center gap-2 w-full bg-brand-dark text-white py-4 font-bold hover:bg-brand-graphite transition-all"
            >
              <RefreshCw className="w-4 h-4" /> Tentar Novamente
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
