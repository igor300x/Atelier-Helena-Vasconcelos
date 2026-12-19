import React, { useState } from 'react';
import { ArrowLeft, CalendarDays, ChevronLeft, ChevronRight, Clock, Truck, CreditCard, ShieldCheck } from 'lucide-react';
import {
  FREE_SHIPPING_THRESHOLD,
  NEIGHBORHOODS,
  PAYMENT_METHODS,
  TIME_SLOTS,
} from '../data/atelierData';
import { formatarDataBR, formatarMoeda } from '../utils/formatters';
import { useScrollReveal } from '../hooks/useScrollReveal';

const MESES = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
];

const DIAS_SEMANA = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

/**
 * COMPONENTE: AgendamentoCheckout
 *
 * Conceitos de React envolvidos:
 * 1. Elevação de Estado (Lifting State Up): recebe `agendamento` e `setAgendamento` do App.jsx.
 * 2. Cálculos Derivados: `freteFinal` e `totalPedido` são recalculados automaticamente sempre que
 *    o subtotal ou o bairro mudam.
 */
export function AgendamentoCheckout({
  sacola,
  subtotal,
  agendamento,
  setAgendamento,
  aoFinalizarPedido,
  aoVoltarCatalogo,
}) {
  const agora = new Date();
  const [mesAtual, setMesAtual] = useState(agora.getMonth());
  const [anoAtual, setAnoAtual] = useState(agora.getFullYear());
  const [erroForm, setErroForm] = useState('');

  const { ref, isVisible } = useScrollReveal();

  const primeiroDiaSemana = new Date(anoAtual, mesAtual, 1).getDay();
  const totalDiasMes = new Date(anoAtual, mesAtual + 1, 0).getDate();

  // Data e hora reais do sistema para bloquear dias passados e horários já encerrados
  const hojeIso = `${agora.getFullYear()}-${String(agora.getMonth() + 1).padStart(2, '0')}-${String(agora.getDate()).padStart(2, '0')}`;
  const horaAtual = agora.getHours();
  const lojaEncerradaHoje = horaAtual >= 19; // Após 19h não há mais janelas para o mesmo dia

  const bairroInfo =
    NEIGHBORHOODS.find((b) => b.name === agendamento.bairro) || NEIGHBORHOODS[0];

  const freteCortesia = subtotal >= FREE_SHIPPING_THRESHOLD && subtotal > 0;
  const freteFinal = sacola.length === 0 ? 0 : freteCortesia ? 0 : bairroInfo.fee;
  const totalPedido = subtotal + freteFinal;

  const mudarMes = (direcao) => {
    let novoMes = mesAtual + direcao;
    let novoAno = anoAtual;
    if (novoMes < 0) {
      novoMes = 11;
      novoAno -= 1;
    } else if (novoMes > 11) {
      novoMes = 0;
      novoAno += 1;
    }
    setMesAtual(novoMes);
    setAnoAtual(novoAno);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (sacola.length === 0) {
      setErroForm('Adicione pelo menos um doce do catálogo antes de finalizar.');
      return;
    }
    if (!agendamento.nomeCliente.trim() || !agendamento.telefone.trim() || !agendamento.endereco.trim()) {
      setErroForm('Preencha nome, WhatsApp e endereço completo para a entrega.');
      return;
    }
    setErroForm('');
    aoFinalizarPedido({ freteFinal, totalPedido });
  };

  return (
    <section
      id="agendamento"
      className="section-pad"
      style={{ borderTop: '1px solid var(--border-subtle)' }}
    >
      <div className="container">
        {aoVoltarCatalogo && (
          <button
            type="button"
            onClick={aoVoltarCatalogo}
            className="btn-secondary"
            style={{ marginBottom: '24px', height: '38px', padding: '0 14px' }}
          >
            <ArrowLeft size={15} strokeWidth={1.5} />
            <span>Voltar ao catálogo</span>
          </button>
        )}
        <div
          ref={ref}
          className={`reveal ${isVisible ? 'is-visible' : ''}`}
          style={{ maxWidth: '600px', marginBottom: '32px' }}
        >
          <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--accent)' }}>
            Entrega refrigerada agendada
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
            Calendário de marcações e pedido
          </h2>
          <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '15px' }}>
            Escolha o dia, a janela de horário e confira os valores dos produtos e da entrega antes
            de emitir sua Nota Fiscal e enviar pelo WhatsApp
          </p>
        </div>

        <form onSubmit={handleSubmit} className="checkout-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* 1. CALENDÁRIO MENSAL */}
            <div className="panel-card">
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '20px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <CalendarDays size={16} strokeWidth={1.5} color="var(--text-secondary)" />
                  <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 500 }}>
                    1. Selecione a data de entrega
                  </h3>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <button
                    type="button"
                    onClick={() => mudarMes(-1)}
                    aria-label="Mês anterior"
                    className="btn-secondary"
                    style={{ width: '36px', height: '36px', padding: 0 }}
                  >
                    <ChevronLeft size={16} strokeWidth={1.5} />
                  </button>
                  <span
                    style={{
                      minWidth: '128px',
                      textAlign: 'center',
                      fontSize: '14px',
                      fontWeight: 500,
                    }}
                  >
                    {MESES[mesAtual]} {anoAtual}
                  </span>
                  <button
                    type="button"
                    onClick={() => mudarMes(1)}
                    aria-label="Próximo mês"
                    className="btn-secondary"
                    style={{ width: '36px', height: '36px', padding: 0 }}
                  >
                    <ChevronRight size={16} strokeWidth={1.5} />
                  </button>
                </div>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(7, 1fr)',
                  gap: '8px',
                  marginBottom: '8px',
                  textAlign: 'center',
                  fontSize: '12px',
                  color: 'var(--text-muted)',
                  fontWeight: 500,
                }}
              >
                {DIAS_SEMANA.map((dia) => (
                  <div key={dia}>{dia}</div>
                ))}
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(7, 1fr)',
                  gap: '8px',
                }}
              >
                {Array.from({ length: primeiroDiaSemana }).map((_, idx) => (
                  <div key={`vazio-${idx}`} />
                ))}

                {Array.from({ length: totalDiasMes }).map((_, idx) => {
                  const dia = idx + 1;
                  const mesFormatado = String(mesAtual + 1).padStart(2, '0');
                  const diaFormatado = String(dia).padStart(2, '0');
                  const iso = `${anoAtual}-${mesFormatado}-${diaFormatado}`;

                  const diaSemana = new Date(anoAtual, mesAtual, dia).getDay();
                  const passouHoje = iso === hojeIso && lojaEncerradaHoje;
                  const indisponivel = iso < hojeIso || passouHoje || diaSemana === 1;
                  const selecionado = agendamento.dataEntrega === iso;

                  return (
                    <button
                      key={iso}
                      type="button"
                      disabled={indisponivel}
                      onClick={() => {
                        const ehHoje = iso === hojeIso;
                        const primeiroHorarioLivre =
                          TIME_SLOTS.find((s) => !(ehHoje && horaAtual >= s.cutoffHour)) || TIME_SLOTS[0];
                        setAgendamento((prev) => ({
                          ...prev,
                          dataEntrega: iso,
                          horarioEntrega: primeiroHorarioLivre.label,
                        }));
                      }}
                      className="tabular-nums"
                      style={{
                        height: '40px',
                        borderRadius: 'var(--radius-sm)',
                        border: selecionado
                          ? '1px solid var(--accent)'
                          : '1px solid var(--border-subtle)',
                        backgroundColor: selecionado
                          ? 'var(--accent)'
                          : indisponivel
                          ? 'transparent'
                          : 'var(--surface-elevated)',
                        color: selecionado
                          ? 'var(--accent-ink)'
                          : indisponivel
                          ? 'var(--text-muted)'
                          : 'var(--text-primary)',
                        opacity: indisponivel ? 0.35 : 1,
                        cursor: indisponivel ? 'not-allowed' : 'pointer',
                        fontSize: '13px',
                        fontWeight: selecionado ? 500 : 400,
                        transition:
                          'background-color 140ms ease-out, border-color 140ms ease-out, color 140ms ease-out',
                      }}
                    >
                      {dia}
                    </button>
                  );
                })}
              </div>

              <p style={{ margin: '12px 0 0 0', fontSize: '12px', color: 'var(--text-muted)' }}>
                Horário de funcionamento: Terça a Domingo, das 09h às 20h (segundas-feiras
                reservadas para produção de base)
              </p>
            </div>

            {/* 2. JANELAS DE HORÁRIO */}
            <div className="panel-card">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '16px',
                }}
              >
                <Clock size={16} strokeWidth={1.5} color="var(--text-secondary)" />
                <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 500 }}>
                  2. Escolha a janela de horário
                </h3>
              </div>

              <div style={{ display: 'grid', gap: '8px' }}>
                {TIME_SLOTS.map((slot) => {
                  const ehHoje = agendamento.dataEntrega === hojeIso;
                  const horarioPassou = ehHoje && horaAtual >= slot.cutoffHour;
                  const ativo = !horarioPassou && agendamento.horarioEntrega === slot.label;
                  return (
                    <button
                      key={slot.id}
                      type="button"
                      disabled={horarioPassou}
                      onClick={() =>
                        setAgendamento((prev) => ({ ...prev, horarioEntrega: slot.label }))
                      }
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '12px 16px',
                        borderRadius: 'var(--radius-sm)',
                        border: ativo
                          ? '1px solid var(--accent)'
                          : '1px solid var(--border-subtle)',
                        backgroundColor: ativo ? 'var(--accent-soft)' : 'var(--surface-elevated)',
                        color: horarioPassou ? 'var(--text-muted)' : 'var(--text-primary)',
                        opacity: horarioPassou ? 0.45 : 1,
                        cursor: horarioPassou ? 'not-allowed' : 'pointer',
                        fontFamily: 'var(--font-sans)',
                        fontSize: '14px',
                        fontWeight: ativo ? 500 : 400,
                        transition:
                          'background-color 150ms ease-out, border-color 150ms ease-out',
                      }}
                    >
                      <span className="tabular-nums">{slot.label}</span>
                      <span
                        style={{
                          fontSize: '12px',
                          color: horarioPassou
                            ? 'var(--text-muted)'
                            : ativo
                            ? 'var(--accent)'
                            : 'var(--success)',
                          fontWeight: 500,
                        }}
                      >
                        {horarioPassou ? 'Horário encerrado' : slot.spots}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. ENDEREÇO E PAGAMENTO */}
            <div className="panel-card">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '16px',
                }}
              >
                <Truck size={16} strokeWidth={1.5} color="var(--text-secondary)" />
                <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 500 }}>
                  3. Endereço e forma de pagamento
                </h3>
              </div>

              <div style={{ display: 'grid', gap: '16px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <label>
                    <span style={{ display: 'block', fontSize: '13px', fontWeight: 500, marginBottom: '8px' }}>
                      Nome completo
                    </span>
                    <input
                      type="text"
                      className="input-field"
                      placeholder="Mariana Alencar"
                      value={agendamento.nomeCliente}
                      onChange={(e) =>
                        setAgendamento((prev) => ({ ...prev, nomeCliente: e.target.value }))
                      }
                    />
                  </label>

                  <label>
                    <span style={{ display: 'block', fontSize: '13px', fontWeight: 500, marginBottom: '8px' }}>
                      WhatsApp para contato
                    </span>
                    <input
                      type="tel"
                      className="input-field"
                      placeholder="(31) 99999-9999"
                      value={agendamento.telefone}
                      onChange={(e) =>
                        setAgendamento((prev) => ({ ...prev, telefone: e.target.value }))
                      }
                    />
                  </label>
                </div>

                <label>
                  <span style={{ display: 'block', fontSize: '13px', fontWeight: 500, marginBottom: '8px' }}>
                    Bairro (entrega refrigerada)
                  </span>
                  <select
                    className="input-field"
                    value={agendamento.bairro}
                    onChange={(e) =>
                      setAgendamento((prev) => ({ ...prev, bairro: e.target.value }))
                    }
                  >
                    {NEIGHBORHOODS.map((bairro) => (
                      <option key={bairro.name} value={bairro.name}>
                        {bairro.name} — {formatarMoeda(bairro.fee)}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  <span style={{ display: 'block', fontSize: '13px', fontWeight: 500, marginBottom: '8px' }}>
                    Endereço completo
                  </span>
                  <input
                    type="text"
                    className="input-field"
                    placeholder="Rua Bernardo Guimarães, 2100, Apto 802"
                    value={agendamento.endereco}
                    onChange={(e) =>
                      setAgendamento((prev) => ({ ...prev, endereco: e.target.value }))
                    }
                  />
                </label>

                <label>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 500, marginBottom: '8px' }}>
                    <CreditCard size={16} strokeWidth={1.5} color="var(--text-secondary)" />
                    <span>Forma de pagamento</span>
                  </span>
                  <select
                    className="input-field"
                    value={agendamento.pagamento}
                    onChange={(e) =>
                      setAgendamento((prev) => ({ ...prev, pagamento: e.target.value }))
                    }
                  >
                    {PAYMENT_METHODS.map((forma) => (
                      <option key={forma} value={forma}>
                        {forma}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
            </div>
          </div>

          {/* RESUMO DO PEDIDO */}
          <aside className="panel-card" style={{ position: 'sticky', top: '96px' }}>
            <h3
              style={{
                margin: '0 0 16px 0',
                fontFamily: 'var(--font-display)',
                fontSize: '22px',
                fontWeight: 500,
              }}
            >
              Resumo do pedido
            </h3>

            {sacola.length === 0 ? (
              <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: '0 0 16px 0' }}>
                Sua sacola está vazia. Escolha suas criações no catálogo acima
              </p>
            ) : (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                  paddingBottom: '16px',
                  borderBottom: '1px solid var(--border-subtle)',
                  marginBottom: '16px',
                }}
              >
                {sacola.map((item) => (
                  <div
                    key={`${item.id}-${item.note}`}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      gap: '12px',
                      fontSize: '14px',
                    }}
                  >
                    <span>
                      <strong className="tabular-nums">{item.qty}x</strong> {item.name}
                    </span>
                    <span className="tabular-nums" style={{ fontWeight: 500, whiteSpace: 'nowrap' }}>
                      {formatarMoeda(item.price * item.qty)}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div
              style={{
                padding: '12px 16px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: 'var(--surface-elevated)',
                fontSize: '13px',
                color: 'var(--text-secondary)',
                display: 'grid',
                gap: '4px',
                marginBottom: '16px',
              }}
            >
              <div>
                <strong>Data agendada:</strong>{' '}
                <span className="tabular-nums">{formatarDataBR(agendamento.dataEntrega)}</span>
              </div>
              <div>
                <strong>Janela:</strong>{' '}
                <span className="tabular-nums">{agendamento.horarioEntrega}</span>
              </div>
              <div>
                <strong>Região:</strong> {agendamento.bairro}
              </div>
            </div>

            <div style={{ display: 'grid', gap: '12px', fontSize: '14px', marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Valor dos produtos</span>
                <span className="tabular-nums" style={{ fontWeight: 500 }}>
                  {formatarMoeda(subtotal)}
                </span>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Entrega refrigerada</span>
                <span
                  className="tabular-nums"
                  style={{ fontWeight: 500, color: freteCortesia ? 'var(--success)' : 'inherit' }}
                >
                  {freteCortesia ? 'Cortesia (R$ 0,00)' : formatarMoeda(freteFinal)}
                </span>
              </div>

              {!freteCortesia && subtotal > 0 && (
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                  Faltam {formatarMoeda(FREE_SHIPPING_THRESHOLD - subtotal)} para entrega cortesia
                </div>
              )}

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  paddingTop: '12px',
                  borderTop: '1px solid var(--border-subtle)',
                  fontSize: '16px',
                  fontWeight: 500,
                }}
              >
                <span>Total do pedido</span>
                <span className="tabular-nums" style={{ color: 'var(--accent)', fontSize: '22px' }}>
                  {formatarMoeda(totalPedido)}
                </span>
              </div>
            </div>

            {erroForm && (
              <p
                style={{
                  margin: '0 0 12px 0',
                  padding: '12px',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: '#F8E9E7',
                  color: 'var(--error)',
                  fontSize: '13px',
                }}
              >
                {erroForm}
              </p>
            )}

            <button
              type="submit"
              className="btn-primary"
              style={{ width: '100%', height: '48px', fontSize: '15px' }}
            >
              Finalizar pedido e gerar nota fiscal
            </button>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                marginTop: '16px',
                fontSize: '12px',
                color: 'var(--text-muted)',
              }}
            >
              <ShieldCheck size={16} strokeWidth={1.5} color="var(--text-secondary)" />
              <span>Nota fiscal detalhada emitida na hora antes do envio ao WhatsApp</span>
            </div>
          </aside>
        </form>
      </div>
    </section>
  );
}
