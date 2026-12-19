import React from 'react';
import { X, Printer, ExternalLink, CheckCircle2 } from 'lucide-react';
import { formatarDataBR, formatarMoeda, gerarLinkWhatsApp } from '../utils/formatters';

/**
 * COMPONENTE: NotaFiscalModal (Comprovante Detalhado + Redirecionamento WhatsApp)
 *
 * Conceitos de React envolvidos:
 * 1. Renderização Condicional: só aparece depois que o cliente clica em "Finalizar Pedido".
 * 2. Integração externa declarativa: gera o link `https://wa.me/...` dinamicamente a partir
 *    do objeto `pedido` completo, com todos os itens, valores e agendamento.
 */
export function NotaFiscalModal({ pedido, aoFechar }) {
  if (!pedido) return null;

  const linkWhatsApp = gerarLinkWhatsApp(pedido);

  return (
    <div className="overlay-backdrop" onClick={aoFechar} role="dialog" aria-modal="true">
      <div
        className="modal-box printable-invoice"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '640px' }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '16px',
            paddingBottom: '16px',
            borderBottom: '1px solid var(--border-subtle)',
            marginBottom: '20px',
          }}
        >
          <div>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                color: 'var(--success)',
                fontSize: '13px',
                fontWeight: 500,
                marginBottom: '4px',
              }}
            >
              <CheckCircle2 size={16} strokeWidth={1.5} />
              <span>Pedido registrado com sucesso</span>
            </div>
            <h3
              style={{
                margin: 0,
                fontFamily: 'var(--font-display)',
                fontSize: '24px',
                fontWeight: 500,
              }}
            >
              Nota Fiscal Eletrônica Simplificada
            </h3>
            <span className="tabular-nums" style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
              Nº {pedido.numeroNota} · Emitida em {pedido.dataEmissao}
            </span>
          </div>

          <button
            type="button"
            onClick={aoFechar}
            className="btn-secondary no-print"
            aria-label="Fechar nota fiscal"
            style={{ width: '36px', height: '36px', padding: 0 }}
          >
            <X size={16} strokeWidth={1.5} />
          </button>
        </div>

        {/* Dados do emitente e do cliente */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '16px',
            padding: '14px',
            borderRadius: 'var(--radius-sm)',
            backgroundColor: 'var(--surface-elevated)',
            fontSize: '13px',
            marginBottom: '20px',
          }}
        >
          <div>
            <strong style={{ display: 'block', marginBottom: '4px' }}>Emitente</strong>
            <div>Atelier Helena Vasconcelos Ltda.</div>
            <div style={{ color: 'var(--text-secondary)' }}>Rua Fernandes Tourinho, 735 — Savassi, BH/MG</div>
            <div style={{ color: 'var(--text-secondary)' }}>CNPJ: 48.210.900/0001-34</div>
          </div>
          <div>
            <strong style={{ display: 'block', marginBottom: '4px' }}>Destinatário & Entrega</strong>
            <div>{pedido.nomeCliente}</div>
            <div style={{ color: 'var(--text-secondary)' }}>
              {pedido.endereco} ({pedido.bairro})
            </div>
            <div className="tabular-nums" style={{ color: 'var(--accent)', fontWeight: 500 }}>
              Agendado: {formatarDataBR(pedido.dataEntrega)} · {pedido.horarioEntrega}
            </div>
          </div>
        </div>

        {/* Tabela itemizada */}
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            fontSize: '13px',
            marginBottom: '20px',
          }}
        >
          <thead>
            <tr style={{ borderBottom: '1px solid var(--border-strong)', textAlign: 'left' }}>
              <th style={{ padding: '8px 4px', fontWeight: 500, color: 'var(--text-muted)' }}>Item</th>
              <th style={{ padding: '8px 4px', fontWeight: 500, color: 'var(--text-muted)', textAlign: 'center' }}>Qtd</th>
              <th style={{ padding: '8px 4px', fontWeight: 500, color: 'var(--text-muted)', textAlign: 'right' }}>Unitário</th>
              <th style={{ padding: '8px 4px', fontWeight: 500, color: 'var(--text-muted)', textAlign: 'right' }}>Subtotal</th>
            </tr>
          </thead>
          <tbody>
            {pedido.itens.map((item) => (
              <tr key={`${item.id}-${item.note}`} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                <td style={{ padding: '10px 4px' }}>
                  <div style={{ fontWeight: 500 }}>{item.name}</div>
                  {item.note && (
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                      Cartão: &ldquo;{item.note}&rdquo;
                    </div>
                  )}
                </td>
                <td className="tabular-nums" style={{ padding: '10px 4px', textAlign: 'center' }}>
                  {item.qty}
                </td>
                <td className="tabular-nums" style={{ padding: '10px 4px', textAlign: 'right' }}>
                  {formatarMoeda(item.price)}
                </td>
                <td className="tabular-nums" style={{ padding: '10px 4px', textAlign: 'right', fontWeight: 500 }}>
                  {formatarMoeda(item.price * item.qty)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Totais da Nota Fiscal */}
        <div style={{ display: 'grid', gap: '6px', fontSize: '14px', marginBottom: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Produtos</span>
            <span className="tabular-nums">{formatarMoeda(pedido.subtotal)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Entrega refrigerada</span>
            <span className="tabular-nums">
              {pedido.frete === 0 ? 'Cortesia (R$ 0,00)' : formatarMoeda(pedido.frete)}
            </span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ color: 'var(--text-secondary)' }}>Forma de pagamento</span>
            <span>{pedido.pagamento}</span>
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              paddingTop: '10px',
              borderTop: '1px solid var(--border-strong)',
              fontSize: '17px',
              fontWeight: 600,
            }}
          >
            <span>Valor Total</span>
            <span className="tabular-nums" style={{ color: 'var(--accent)' }}>
              {formatarMoeda(pedido.total)}
            </span>
          </div>
        </div>

        {/* Botões de ação: Imprimir Nota + Redirecionar para WhatsApp */}
        <div className="no-print" style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
          <button
            type="button"
            onClick={() => window.print()}
            className="btn-secondary"
            style={{ flex: '1 1 180px' }}
          >
            <Printer size={16} strokeWidth={1.5} />
            <span>Imprimir / Salvar PDF</span>
          </button>

          <a
            href={linkWhatsApp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
            style={{ flex: '2 1 240px', textDecoration: 'none' }}
          >
            <span>Enviar Pedido no WhatsApp</span>
            <ExternalLink size={16} strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </div>
  );
}
