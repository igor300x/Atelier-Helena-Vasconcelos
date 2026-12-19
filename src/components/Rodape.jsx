import React from 'react';
import { MapPin, Phone } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/atelierData';

/**
 * COMPONENTE: Rodape (Footer Editorial)
 *
 * Conceitos de React envolvidos:
 * 1. Componente puramente apresentacional: não precisa de `useState`, pois exibe
 *    informações institucionais fixas (Sobre Nós, Endereço e WhatsApp clicável).
 */
export function Rodape() {
  return (
    <footer
      id="sobre"
      style={{
        backgroundColor: 'var(--text-primary)',
        color: '#FDFBF7',
        padding: '64px 0 40px 0',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '40px',
            paddingBottom: '48px',
            borderBottom: '1px solid rgba(253, 251, 247, 0.14)',
          }}
        >
          {/* Coluna 1: Sobre Nós */}
          <div>
            <h3
              style={{
                margin: '0 0 12px 0',
                fontFamily: 'var(--font-display)',
                fontSize: '20px',
                fontWeight: 500,
              }}
            >
              Sobre Nós
            </h3>
            <p
              style={{
                margin: 0,
                fontSize: '14px',
                lineHeight: 1.65,
                color: 'rgba(253, 251, 247, 0.78)',
              }}
            >
              O Atelier Helena Vasconcelos nasceu na Savassi, em Belo Horizonte, com a proposta de unir a precisão da
              pâtisserie francesa à riqueza do cacau de origem sul-baiana e frutas da Mantiqueira.
              Produção artesanal diária, em lotes limitados, sem conservantes.
            </p>
          </div>

          {/* Coluna 2: Endereço */}
          <div>
            <h3
              style={{
                margin: '0 0 12px 0',
                fontFamily: 'var(--font-display)',
                fontSize: '20px',
                fontWeight: 500,
              }}
            >
              Endereço do Ateliê
            </h3>
            <div
              style={{
                display: 'flex',
                gap: '10px',
                alignItems: 'flex-start',
                fontSize: '14px',
                lineHeight: 1.65,
                color: 'rgba(253, 251, 247, 0.78)',
              }}
            >
              <MapPin size={17} strokeWidth={1.5} style={{ marginTop: '3px', flexShrink: 0 }} />
              <div>
                Rua Fernandes Tourinho, 735 — Savassi
                <br />
                Belo Horizonte, MG · CEP 30112-000
                <br />
                Terça a Domingo, das 09h às 20h
              </div>
            </div>
          </div>

          {/* Coluna 3: Contato de WhatsApp */}
          <div>
            <h3
              style={{
                margin: '0 0 12px 0',
                fontFamily: 'var(--font-display)',
                fontSize: '20px',
                fontWeight: 500,
              }}
            >
              Atendimento WhatsApp
            </h3>
            <p
              style={{
                margin: '0 0 16px 0',
                fontSize: '14px',
                color: 'rgba(253, 251, 247, 0.78)',
              }}
            >
              Encomendas personalizadas, eventos corporativos e acompanhamento de entregas.
            </p>
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ textDecoration: 'none' }}
            >
              <Phone size={16} strokeWidth={1.5} />
              <span>(31) 99999-8888 · Falar no WhatsApp</span>
            </a>
          </div>
        </div>

        <div
          style={{
            paddingTop: '24px',
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: '12px',
            fontSize: '12px',
            color: 'rgba(253, 251, 247, 0.56)',
          }}
        >
          <span>© 2026 Atelier Helena Vasconcelos. Todos os direitos reservados.</span>
          <span>Alta Confeitaria Artesanal · Savassi, Belo Horizonte — MG</span>
        </div>
      </div>
    </footer>
  );
}
