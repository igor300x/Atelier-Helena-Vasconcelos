import React from 'react';
import { CheckCircle2 } from 'lucide-react';

/**
 * COMPONENTE: ToastNotificacao (Estilo Sonner — aiforui.dev/skills)
 *
 * Conceitos de React envolvidos:
 * 1. Renderização Condicional: só aparece quando há uma notificação ativa no estado do App.
 * 2. Feedback Não-Bloqueante: avisa o cliente que o doce foi adicionado sem interromper a navegação.
 */
export function ToastNotificacao({ mensagem, aoVerSacola }) {
  if (!mensagem) return null;

  return (
    <div className="toast-sonner no-print" role="status" aria-live="polite">
      <CheckCircle2 size={16} strokeWidth={1.5} color="#8CE0A8" />
      <span>{mensagem}</span>
      <button
        type="button"
        onClick={aoVerSacola}
        style={{
          marginLeft: '4px',
          padding: '4px 10px',
          borderRadius: 'var(--radius-sm)',
          border: '1px solid rgba(253, 251, 247, 0.24)',
          backgroundColor: 'rgba(253, 251, 247, 0.1)',
          color: '#FDFBF7',
          fontSize: '12px',
          fontWeight: 500,
          cursor: 'pointer',
          fontFamily: 'var(--font-sans)',
        }}
      >
        Ver sacola
      </button>
    </div>
  );
}
