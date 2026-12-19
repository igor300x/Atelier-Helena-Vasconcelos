import React, { useState } from 'react';
import { Minus, Plus, Eye, Check } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/atelierData';
import { formatarMoeda } from '../utils/formatters';
import { useScrollReveal } from '../hooks/useScrollReveal';

/**
 * SUBCOMPONENTE: ProductCard (Card Individual de Produto)
 *
 * Conceitos de React envolvidos:
 * 1. Componentização (Clean Code): isola o card para facilitar manutenção e animação.
 * 2. useState: controla quantidade local, imagem fallback e feedback visual de adição.
 * 3. Custom Hook (useScrollReveal): anima a entrada do card na rolagem.
 */
function ProductCard({ produto, index, aoAdicionar, aoVerDetalhes }) {
  const [quantidade, setQuantidade] = useState(1);
  const [imgSrc, setImgSrc] = useState(produto.image);
  const [adicionado, setAdicionado] = useState(false);

  const { ref, isVisible } = useScrollReveal(0.08);
  const delayClass = `reveal-delay-${(index % 3) + 1}`;

  const handleAdicionar = () => {
    aoAdicionar(produto, quantidade);
    setAdicionado(true);
    setTimeout(() => setAdicionado(false), 1400);
  };

  return (
    <article
      ref={ref}
      className={`product-card reveal ${delayClass} ${isVisible ? 'is-visible' : ''}`}
    >
      {/* Fotografia 4K com zoom editorial suave no hover */}
      <div
        className="product-image-wrap"
        style={{ cursor: 'pointer', marginBottom: '16px' }}
        onClick={() => aoVerDetalhes(produto)}
      >
        <img
          src={imgSrc}
          onError={() => setImgSrc(produto.fallbackImage)}
          alt={produto.name}
          loading="lazy"
        />
      </div>

      {/* Categoria discreta + Preço tabular alinhado */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'baseline',
          gap: '12px',
          marginBottom: '8px',
        }}
      >
        <span style={{ fontSize: '12px', fontWeight: 500, color: 'var(--text-muted)' }}>
          {produto.category}
        </span>
        <span
          className="tabular-nums"
          style={{
            fontSize: '16px',
            fontWeight: 500,
            color: 'var(--accent)',
            whiteSpace: 'nowrap',
          }}
        >
          {formatarMoeda(produto.price)}
        </span>
      </div>

      {/* Título em Fraunces (peso 500, sem exagero de negrito) */}
      <h3
        style={{
          margin: '0 0 8px 0',
          fontFamily: 'var(--font-display)',
          fontSize: '20px',
          fontWeight: 500,
          lineHeight: 1.25,
          letterSpacing: '-0.02em',
        }}
      >
        {produto.name}
      </h3>

      <p
        style={{
          margin: '0 0 16px 0',
          fontSize: '14px',
          color: 'var(--text-secondary)',
          lineHeight: 1.5,
          flex: 1,
        }}
      >
        {produto.description}
      </p>

      {/* Bloco de especificações técnicas na escala de 4px */}
      <div
        style={{
          padding: '12px',
          borderRadius: 'var(--radius-sm)',
          backgroundColor: 'var(--surface-elevated)',
          fontSize: '12px',
          color: 'var(--text-secondary)',
          display: 'flex',
          flexDirection: 'column',
          gap: '4px',
          marginBottom: '16px',
        }}
      >
        <div>
          <strong>Peso e rendimento:</strong> {produto.weight} · {produto.yield}
        </div>
        <div>
          <strong>Ingredientes:</strong> {produto.ingredients}
        </div>
        <div>
          <strong>Alérgenos:</strong> {produto.allergens}
        </div>
      </div>

      {/* Controles com altura uniforme (44px) e ícones padronizados (16px, stroke 1.5) */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            height: '44px',
            borderRadius: 'var(--radius-sm)',
            border: '1px solid var(--border-strong)',
            backgroundColor: 'var(--surface-card)',
          }}
        >
          <button
            type="button"
            onClick={() => setQuantidade((q) => Math.max(1, q - 1))}
            aria-label="Diminuir quantidade"
            style={{
              width: '32px',
              height: '100%',
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
              display: 'grid',
              placeItems: 'center',
              color: 'var(--text-secondary)',
            }}
          >
            <Minus size={16} strokeWidth={1.5} />
          </button>
          <span
            className="tabular-nums"
            style={{ width: '24px', textAlign: 'center', fontSize: '14px', fontWeight: 500 }}
          >
            {quantidade}
          </span>
          <button
            type="button"
            onClick={() => setQuantidade((q) => q + 1)}
            aria-label="Aumentar quantidade"
            style={{
              width: '32px',
              height: '100%',
              border: 'none',
              background: 'transparent',
              cursor: 'pointer',
              display: 'grid',
              placeItems: 'center',
              color: 'var(--text-secondary)',
            }}
          >
            <Plus size={16} strokeWidth={1.5} />
          </button>
        </div>

        <button
          type="button"
          onClick={handleAdicionar}
          className="btn-primary"
          style={{
            flex: 1,
            backgroundColor: adicionado ? 'var(--success)' : 'var(--accent)',
          }}
        >
          {adicionado ? (
            <>
              <Check size={16} strokeWidth={1.5} />
              <span>Adicionado</span>
            </>
          ) : (
            <span>Adicionar</span>
          )}
        </button>

        <button
          type="button"
          onClick={() => aoVerDetalhes(produto)}
          aria-label={`Ver especificações de ${produto.name}`}
          className="btn-secondary"
          style={{ width: '44px', padding: 0 }}
        >
          <Eye size={16} strokeWidth={1.5} color="var(--text-secondary)" />
        </button>
      </div>
    </article>
  );
}

/**
 * COMPONENTE: Catalogo
 *
 * Conceitos de React envolvidos:
 * 1. useState (categoriaAtiva): controla o filtro selecionado.
 * 2. Listas e Keys (.map + key): transforma os dados filtrados em cards na interface.
 */
export function Catalogo({ aoAdicionar, aoVerDetalhes }) {
  const [categoriaAtiva, setCategoriaAtiva] = useState('Todos');
  const { ref: headerRef, isVisible: headerVisible } = useScrollReveal();

  const produtosFiltrados =
    categoriaAtiva === 'Todos'
      ? PRODUCTS
      : PRODUCTS.filter((item) => item.category === categoriaAtiva);

  return (
    <section id="catalogo" className="section-pad">
      <div className="container">
        <div
          ref={headerRef}
          className={`reveal ${headerVisible ? 'is-visible' : ''}`}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            gap: '24px',
            marginBottom: '40px',
          }}
        >
          <div style={{ maxWidth: '560px' }}>
            <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--accent)' }}>
              Coleção sazonal
            </span>
            <h2
              style={{
                margin: '8px 0 12px 0',
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(28px, 3.5vw, 36px)',
                fontWeight: 400,
                lineHeight: 1.15,
                letterSpacing: '-0.02em',
              }}
            >
              Catálogo do ateliê
            </h2>
            <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '15px' }}>
              Produção diária limitada com ingredientes de origem controlada e especificações
              transparentes em cada criação
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
            {CATEGORIES.map((categoria) => {
              const ativo = categoria === categoriaAtiva;
              return (
                <button
                  key={categoria}
                  type="button"
                  onClick={() => setCategoriaAtiva(categoria)}
                  style={{
                    height: '36px',
                    padding: '0 16px',
                    borderRadius: 'var(--radius-pill)',
                    border: ativo ? '1px solid var(--accent)' : '1px solid var(--border-strong)',
                    backgroundColor: ativo ? 'var(--accent)' : 'var(--surface-card)',
                    color: ativo ? 'var(--accent-ink)' : 'var(--text-secondary)',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '13px',
                    fontWeight: 500,
                    cursor: 'pointer',
                    transition:
                      'background-color 150ms ease-out, border-color 150ms ease-out, color 150ms ease-out',
                  }}
                >
                  {categoria}
                </button>
              );
            })}
          </div>
        </div>

        <div className="catalog-grid">
          {produtosFiltrados.map((produto, index) => (
            <ProductCard
              key={produto.id}
              produto={produto}
              index={index}
              aoAdicionar={aoAdicionar}
              aoVerDetalhes={aoVerDetalhes}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
