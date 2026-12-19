import React, { useEffect, useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import { formatarMoeda } from '../utils/formatters';

/**
 * COMPONENTE: Header (Cabeçalho Fixo com Barra de Progresso Editorial)
 *
 * Conceitos de React envolvidos:
 * 1. useState + useEffect: calculam a porcentagem de rolagem da página (0% a 100%)
 *    para desenhar uma linha fina de progresso na base do cabeçalho.
 * 2. Props ({ totalItens, subtotal, aoAbrirSacola }): recebe os dados da sacola do App.jsx.
 *
 * Por que resolve o problema:
 * Segue o princípio do `unslop` de manter a navegação silenciosa e exata (sem brilhos,
 * espaçamento na escala de 4px e um detalhe assinatura discreto de progresso de leitura).
 */
export function Header({ abaAtiva, aoNavegar, totalItens, subtotal, aoAbrirSacola }) {
  const [progressoScroll, setProgressoScroll] = useState(0);

  useEffect(() => {
    const atualizarProgresso = () => {
      const alturaTotal = document.documentElement.scrollHeight - window.innerHeight;
      if (alturaTotal <= 0) return;
      const percentual = Math.min(100, Math.max(0, (window.scrollY / alturaTotal) * 100));
      setProgressoScroll(percentual);
    };

    window.addEventListener('scroll', atualizarProgresso, { passive: true });
    return () => window.removeEventListener('scroll', atualizarProgresso);
  }, []);

  return (
    <header className="site-header">
      <div
        className="container"
        style={{
          height: '64px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px',
        }}
      >
        {/* Logo minimalista em SVG plano + Nome com Sobrenome */}
        <a
          href="#topo"
          onClick={(e) => {
            e.preventDefault();
            aoNavegar('home');
          }}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            textDecoration: 'none',
            color: 'var(--text-primary)',
            minWidth: 0,
          }}
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 36 36"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            style={{ color: 'var(--accent)', flexShrink: 0 }}
          >
            <rect
              x="1.5"
              y="1.5"
              width="33"
              height="33"
              rx="8"
              stroke="currentColor"
              strokeWidth="1.5"
            />
            <path
              d="M11 24C11 17.5 14.5 12 18 12C21.5 12 25 17.5 25 24"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M14 24V15.5M22 24V15.5M14 19.5H22"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
          <span
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '17px',
              fontWeight: 500,
              letterSpacing: '-0.02em',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            Atelier Helena Vasconcelos
          </span>
        </a>

        {/* Navegação Central Discreta */}
        <nav
          aria-label="Navegação principal"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '32px',
          }}
          className="nav-desktop"
        >
          <a
            href="#catalogo"
            onClick={(e) => {
              e.preventDefault();
              aoNavegar('home', 'catalogo');
            }}
            className="nav-link"
            style={{ color: abaAtiva === 'home' ? 'var(--text-primary)' : undefined }}
          >
            Catálogo
          </a>
          <a
            href="#agendamento"
            onClick={(e) => {
              e.preventDefault();
              aoNavegar('agendamento');
            }}
            className="nav-link"
            style={{
              color: abaAtiva === 'agendamento' ? 'var(--accent)' : undefined,
              fontWeight: abaAtiva === 'agendamento' ? 600 : 500,
            }}
          >
            Agendar entrega
          </a>
          <a
            href="#sobre"
            onClick={(e) => {
              e.preventDefault();
              aoNavegar('home', 'sobre');
            }}
            className="nav-link"
          >
            Sobre nós
          </a>
        </nav>

        {/* Botão da Sacola com escala de 4px e números tabulares */}
        <button
          type="button"
          onClick={aoAbrirSacola}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            height: '40px',
            padding: '0 16px',
            borderRadius: 'var(--radius-pill)',
            backgroundColor: 'var(--surface-card)',
            border: '1px solid var(--border-strong)',
            color: 'var(--text-primary)',
            cursor: 'pointer',
            fontFamily: 'var(--font-sans)',
            fontSize: '14px',
            fontWeight: 500,
            transition: 'border-color 150ms ease-out, background-color 150ms ease-out',
          }}
          aria-label="Abrir sacola de compras"
        >
          <ShoppingBag size={16} strokeWidth={1.5} color="var(--text-secondary)" />
          <span>Sacola</span>
          <span
            className="tabular-nums"
            style={{
              padding: '2px 8px',
              borderRadius: 'var(--radius-pill)',
              backgroundColor: 'var(--accent)',
              color: 'var(--accent-ink)',
              fontSize: '12px',
            }}
          >
            {totalItens}
          </span>
          <span className="tabular-nums" style={{ color: 'var(--text-secondary)' }}>
            {formatarMoeda(subtotal)}
          </span>
        </button>
      </div>

      {/* Linha fina de progresso de rolagem (1px) — microinteração editorial */}
      <div
        aria-hidden="true"
        style={{
          height: '2px',
          width: `${progressoScroll}%`,
          backgroundColor: 'var(--accent)',
          transition: 'width 80ms linear',
        }}
      />

      <style>{`
        .nav-link {
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
          transition: color 150ms ease-out;
        }
        .nav-link:hover {
          color: var(--text-primary);
        }
        @media (max-width: 767px) {
          .nav-desktop {
            display: none !important;
          }
        }
      `}</style>
    </header>
  );
}
