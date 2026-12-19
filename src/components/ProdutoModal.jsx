import React, { useState } from 'react';
import { X, Clock, Scale, Sparkles } from 'lucide-react';
import { formatarMoeda } from '../utils/formatters';

/**
 * COMPONENTE: ProdutoModal (Detalhes Completos + Cartão Dedicatória)
 *
 * Conceitos de React envolvidos:
 * 1. Renderização Condicional: se `produto` for null, o componente retorna `null` e não desenha nada.
 * 2. Controlled Input (Input Controlado): o campo `<textarea>` tem seu `value` ligado ao estado
 *    `dedicatoria` via `onChange`, permitindo ler exatamente o que o cliente digitou.
 *
 * Por que resolve o problema:
 * Mantém os cards do catálogo limpos e, quando o cliente quer saber mais detalhes técnicos
 * ou escrever um recado para presente, abre um modal focado e elegante.
 */
export function ProdutoModal({ produto, aoFechar, aoAdicionar }) {
  const [dedicatoria, setDedicatoria] = useState('');
  const [imgSrc, setImgSrc] = useState(produto?.image || '');

  // Se nenhum produto foi clicado, não renderiza o modal
  if (!produto) return null;

  const handleConfirmar = () => {
    aoAdicionar(produto, 1, dedicatoria.trim());
    setDedicatoria('');
    aoFechar();
  };

  return (
    <div className="overlay-backdrop" onClick={aoFechar} role="dialog" aria-modal="true">
      {/* stopPropagation impede que clicar dentro do modal feche o fundo escuro */}
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '16px',
            marginBottom: '16px',
          }}
        >
          <div>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 500 }}>
              {produto.category}
            </span>
            <h3
              style={{
                margin: '4px 0 0 0',
                fontFamily: 'var(--font-display)',
                fontSize: '26px',
                fontWeight: 500,
              }}
            >
              {produto.name}
            </h3>
          </div>

          <button
            type="button"
            onClick={aoFechar}
            aria-label="Fechar detalhes"
            className="btn-secondary"
            style={{ width: '36px', height: '36px', padding: 0 }}
          >
            <X size={16} strokeWidth={1.5} />
          </button>
        </div>

        <div className="product-image-wrap" style={{ marginBottom: '20px' }}>
          <img
            src={imgSrc || produto.image}
            onError={() => setImgSrc(produto.fallbackImage)}
            alt={produto.name}
          />
        </div>

        <p style={{ margin: '0 0 16px 0', color: 'var(--text-secondary)', fontSize: '15px' }}>
          {produto.description}
        </p>

        {/* Especificações técnicas completas */}
        <div
          style={{
            padding: '16px',
            borderRadius: 'var(--radius-md)',
            backgroundColor: 'var(--surface-elevated)',
            display: 'grid',
            gap: '10px',
            fontSize: '13px',
            marginBottom: '20px',
          }}
        >
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <Scale size={15} strokeWidth={1.5} color="var(--accent)" />
            <span>
              <strong>Peso & Rendimento:</strong> {produto.weight} ({produto.yield})
            </span>
          </div>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <Clock size={15} strokeWidth={1.5} color="var(--accent)" />
            <span>
              <strong>Preparo artesanal:</strong> {produto.prepTime}
            </span>
          </div>
          <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start' }}>
            <Sparkles size={15} strokeWidth={1.5} color="var(--accent)" style={{ marginTop: '2px', flexShrink: 0 }} />
            <span>
              <strong>Ingredientes nobres:</strong> {produto.ingredients}
            </span>
          </div>
          <div style={{ color: 'var(--text-secondary)' }}>
            <strong>Alérgenos:</strong> {produto.allergens}
          </div>
        </div>

        {/* Campo opcional de cartão para presente */}
        <label style={{ display: 'block', marginBottom: '20px' }}>
          <span
            style={{
              display: 'block',
              fontSize: '13px',
              fontWeight: 500,
              marginBottom: '6px',
            }}
          >
            Cartão de mensagem / dedicatória (cortesia em papel algodão)
          </span>
          <textarea
            rows={2}
            value={dedicatoria}
            onChange={(e) => setDedicatoria(e.target.value)}
            placeholder="Escreva uma mensagem opcional para acompanhar o pedido..."
            style={{
              width: '100%',
              padding: '10px 14px',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid var(--border-subtle)',
              backgroundColor: 'var(--surface-elevated)',
              fontFamily: 'var(--font-sans)',
              fontSize: '14px',
              resize: 'vertical',
            }}
          />
        </label>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '16px',
            borderTop: '1px solid var(--border-subtle)',
            paddingTop: '16px',
          }}
        >
          <div>
            <span style={{ display: 'block', fontSize: '12px', color: 'var(--text-muted)' }}>
              Valor unitário
            </span>
            <strong
              className="tabular-nums"
              style={{ fontSize: '22px', color: 'var(--accent)', fontWeight: 500 }}
            >
              {formatarMoeda(produto.price)}
            </strong>
          </div>

          <button type="button" onClick={handleConfirmar} className="btn-primary">
            Adicionar à Sacola
          </button>
        </div>
      </div>
    </div>
  );
}
