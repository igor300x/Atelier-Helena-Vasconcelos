import React from 'react';
import { X, Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import { formatarMoeda } from '../utils/formatters';

/**
 * COMPONENTE: SacolaDrawer (Gaveta Lateral do Carrinho)
 *
 * Conceitos de React envolvidos:
 * 1. Renderização Condicional (`if (!aberta) return null`).
 * 2. Callbacks via Props (`aoAlterarQtd`, `aoRemover`): o filho avisa o pai (App.jsx)
 *    qual item deve ter a quantidade alterada ou ser removido do estado global.
 */
export function SacolaDrawer({
  aberta,
  aoFechar,
  aoIrParaAgendamento,
  sacola,
  subtotal,
  aoAlterarQtd,
  aoRemover,
}) {
  if (!aberta) return null;

  return (
    <div
      className="overlay-backdrop drawer-backdrop"
      onClick={aoFechar}
      role="dialog"
      aria-modal="true"
      aria-label="Sacola de compras"
    >
      <div className="drawer-box" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingBottom: '16px',
            borderBottom: '1px solid var(--border-subtle)',
          }}
        >
          <h3
            style={{
              margin: 0,
              fontFamily: 'var(--font-display)',
              fontSize: '22px',
              fontWeight: 500,
            }}
          >
            Sua Sacola
          </h3>
          <button
            type="button"
            onClick={aoFechar}
            aria-label="Fechar sacola"
            className="btn-secondary"
            style={{ width: '36px', height: '36px', padding: 0 }}
          >
            <X size={16} strokeWidth={1.5} />
          </button>
        </div>

        {/* Lista de itens */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 0', display: 'grid', gap: '14px', alignContent: 'start' }}>
          {sacola.length === 0 ? (
            <p style={{ color: 'var(--text-muted)', fontSize: '14px' }}>
              Sua sacola ainda está vazia. Explore o catálogo para adicionar suas sobremesas.
            </p>
          ) : (
            sacola.map((item) => (
              <div
                key={`${item.id}-${item.note}`}
                style={{
                  padding: '14px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--surface-elevated)',
                  display: 'grid',
                  gap: '10px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
                  <div>
                    <div style={{ fontWeight: 500, fontSize: '14px' }}>{item.name}</div>
                    <div className="tabular-nums" style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                      {formatarMoeda(item.price)} un.
                    </div>
                    {item.note && (
                      <div style={{ fontSize: '12px', color: 'var(--accent)', marginTop: '4px' }}>
                        Cartão: &ldquo;{item.note}&rdquo;
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => aoRemover(item.id, item.note)}
                    aria-label={`Remover ${item.name}`}
                    style={{
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      color: 'var(--text-muted)',
                      padding: '4px',
                      alignSelf: 'flex-start',
                    }}
                  >
                    <Trash2 size={15} strokeWidth={1.5} />
                  </button>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      height: '32px',
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: 'var(--surface-card)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => aoAlterarQtd(item.id, item.note, -1)}
                      style={{
                        width: '28px',
                        height: '100%',
                        border: 'none',
                        background: 'transparent',
                        cursor: 'pointer',
                        display: 'grid',
                        placeItems: 'center',
                      }}
                    >
                      <Minus size={13} strokeWidth={1.5} />
                    </button>
                    <span className="tabular-nums" style={{ width: '24px', textAlign: 'center', fontSize: '13px' }}>
                      {item.qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => aoAlterarQtd(item.id, item.note, 1)}
                      style={{
                        width: '28px',
                        height: '100%',
                        border: 'none',
                        background: 'transparent',
                        cursor: 'pointer',
                        display: 'grid',
                        placeItems: 'center',
                      }}
                    >
                      <Plus size={13} strokeWidth={1.5} />
                    </button>
                  </div>

                  <strong className="tabular-nums" style={{ fontSize: '14px' }}>
                    {formatarMoeda(item.price * item.qty)}
                  </strong>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Rodapé da gaveta */}
        <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: '16px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '14px',
              fontSize: '15px',
            }}
          >
            <span style={{ color: 'var(--text-secondary)' }}>Subtotal dos produtos</span>
            <strong className="tabular-nums">{formatarMoeda(subtotal)}</strong>
          </div>

          <button
            type="button"
            onClick={aoIrParaAgendamento}
            className="btn-primary"
            style={{ width: '100%' }}
          >
            <span>Agendar Entrega & Finalizar</span>
            <ArrowRight size={16} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  );
}
