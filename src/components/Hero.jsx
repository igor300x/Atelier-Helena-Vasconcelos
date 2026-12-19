import React, { useEffect, useState } from 'react';
import { ArrowDownRight, Calendar, ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react';
import { HERO_SLIDES, PRODUCTS } from '../data/atelierData';
import { useParallax } from '../hooks/useParallax';
import { formatarMoeda } from '../utils/formatters';

/**
 * COMPONENTE: Hero (Capa Cinematográfica com Vitrine 3D Interativa)
 *
 * Conceitos de React envolvidos:
 * 1. useState (slideAtivo): guarda qual das 3 fotos está em destaque na frente da pilha 3D.
 * 2. useState (tilt): guarda a inclinação X e Y quando o mouse passa sobre a foto principal.
 * 3. useEffect (autoPlay): troca automaticamente o slide a cada 6 segundos se o mouse não estiver em cima.
 * 4. Custom Hook (useParallax): aplica profundidade suave ao fundo durante a rolagem da página.
 *
 * Por que resolve o problema:
 * Exibe as 3 fotografias locais em alta qualidade logo na tela inicial (home) com transição 3D
 * moderna e suave (perspective + rotateY + translateZ), permitindo que o cliente explore e
 * adicione o doce direto na sacola.
 */
export function Hero({ aoAdicionar, aoIrParaAgendamento }) {
  const parallaxY = useParallax(0.18);
  const [slideAtivo, setSlideAtivo] = useState(0);
  const [pausado, setPausado] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const totalSlides = HERO_SLIDES.length;
  const slideAtual = HERO_SLIDES[slideAtivo];

  // Troca automática suave a cada 6s (pausa quando o usuário interage com o mouse)
  useEffect(() => {
    if (pausado) return;
    const timer = setInterval(() => {
      setSlideAtivo((prev) => (prev + 1) % totalSlides);
    }, 6000);
    return () => clearInterval(timer);
  }, [pausado, totalSlides]);

  const irAnterior = () => {
    setSlideAtivo((prev) => (prev - 1 + totalSlides) % totalSlides);
  };

  const irProximo = () => {
    setSlideAtivo((prev) => (prev + 1) % totalSlides);
  };

  // Calcula a inclinação 3D suave de acordo com a posição do cursor no card em destaque
  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -relY * 8, y: relX * 8 });
  };

  const handleMouseLeave = () => {
    setPausado(false);
    setTilt({ x: 0, y: 0 });
  };

  // Adiciona o produto do slide atual diretamente na sacola
  const handleComprarDestaque = () => {
    if (!aoAdicionar) return;
    const produto =
      PRODUCTS.find((p) => p.id === slideAtual.productId) || PRODUCTS[0];
    aoAdicionar(produto, 1);
  };

  return (
    <section id="topo" className="hero-section hero-3d-section">
      {/* Fundo ambiente desfocado com parallax que acompanha a foto ativa */}
      <img
        key={slideAtual.image}
        src={slideAtual.image}
        alt=""
        aria-hidden="true"
        className="hero-parallax-img hero-ambient-bg"
        style={{
          transform: `translate3d(0, ${parallaxY}px, 0) scale(1.12)`,
        }}
      />

      <div className="hero-scrim" aria-hidden="true" />

      <div className="container hero-3d-grid">
        {/* Coluna Esquerda: Identidade editorial e ações */}
        <div className="hero-copy-col">
          <span className="hero-eyebrow">
            Confeitaria artesanal · Savassi, Belo Horizonte — MG
          </span>

          <h1 className="hero-title">
            Atelier Helena Vasconcelos
          </h1>

          <p className="hero-subtitle">
            Criações autorais feitas à mão diariamente na Savassi. Ingredientes de origem, precisão
            francesa e entrega refrigerada com hora marcada em Belo Horizonte.
          </p>

          <div className="hero-actions">
            <a href="#catalogo" className="btn-primary" style={{ textDecoration: 'none' }}>
              <span>Explorar catálogo</span>
              <ArrowDownRight size={16} strokeWidth={1.5} />
            </a>

            <button
              type="button"
              onClick={aoIrParaAgendamento}
              className="btn-secondary hero-btn-ghost"
            >
              <Calendar size={16} strokeWidth={1.5} />
              <span>Agendar entrega</span>
            </button>
          </div>

          {/* Linha de fatos concretos */}
          <div className="tabular-nums hero-facts">
            <span>Produção diária limitada</span>
            <span>Transporte refrigerado 4°C a 6°C</span>
            <span>Cortesia acima de R$ 450,00</span>
          </div>
        </div>

        {/* Coluna Direita: Vitrine 3D interativa com as 3 fotos locais */}
        <div
          className="hero-stage-col"
          onMouseEnter={() => setPausado(true)}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
        >
          <div className="hero-3d-stage" aria-label="Vitrine interativa em 3D dos destaques">
            {HERO_SLIDES.map((slide, index) => {
              // Calcula a posição relativa circular: 0 (frente), 1 (direita), -1 (esquerda)
              let offset = index - slideAtivo;
              if (offset > 1) offset -= totalSlides;
              if (offset < -1) offset += totalSlides;

              const isAtivo = offset === 0;
              const transformCard = isAtivo
                ? `translate3d(0, 0, 0) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(1)`
                : offset === 1
                ? 'translate3d(38%, 6%, -120px) rotateY(-22deg) scale(0.84)'
                : 'translate3d(-38%, 6%, -120px) rotateY(22deg) scale(0.84)';

              return (
                <article
                  key={slide.id}
                  onClick={() => !isAtivo && setSlideAtivo(index)}
                  className={`hero-3d-card ${isAtivo ? 'is-active' : ''}`}
                  style={{
                    transform: transformCard,
                    zIndex: isAtivo ? 3 : 1,
                    opacity: isAtivo ? 1 : 0.62,
                    cursor: isAtivo ? 'default' : 'pointer',
                  }}
                >
                  <img
                    src={slide.image}
                    alt={slide.alt}
                    className="hero-3d-card-img"
                  />

                  <div className="hero-3d-card-overlay">
                    <div className="hero-3d-card-meta">
                      <span className="hero-3d-badge">{slide.label}</span>
                      <span className="tabular-nums hero-3d-price">
                        {formatarMoeda(slide.price)}
                      </span>
                    </div>

                    <h2 className="hero-3d-card-title">{slide.title}</h2>
                    <p className="hero-3d-card-subtitle">{slide.subtitle}</p>

                    {isAtivo && aoAdicionar && (
                      <button
                        type="button"
                        onClick={handleComprarDestaque}
                        className="hero-3d-buy-btn"
                      >
                        <ShoppingBag size={14} strokeWidth={1.5} />
                        <span>Adicionar à sacola</span>
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Controles de navegação suave (setas + indicadores das 3 fotos) */}
          <div className="hero-3d-controls">
            <button
              type="button"
              onClick={irAnterior}
              aria-label="Foto anterior"
              className="hero-3d-arrow"
            >
              <ChevronLeft size={16} strokeWidth={1.5} />
            </button>

            <div className="hero-3d-dots" role="tablist" aria-label="Selecionar destaque">
              {HERO_SLIDES.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={index === slideAtivo}
                  aria-label={`Ver ${slide.title}`}
                  onClick={() => setSlideAtivo(index)}
                  className={`hero-3d-dot ${index === slideAtivo ? 'is-active' : ''}`}
                />
              ))}
            </div>

            <button
              type="button"
              onClick={irProximo}
              aria-label="Próxima foto"
              className="hero-3d-arrow"
            >
              <ChevronRight size={16} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
