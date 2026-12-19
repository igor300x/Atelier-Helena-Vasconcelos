import React, { useState } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';

const PERGUNTAS_RAPIDAS = [
  'Qual o horário de funcionamento?',
  'Quais são as formas de pagamento?',
  'Como funciona a entrega agendada?',
  'Qual o valor do frete?',
  'Como os doces são transportados?',
];

function responderDuvida(texto) {
  const pergunta = texto.toLowerCase();

  if (pergunta.includes('pagamento') || pergunta.includes('pix') || pergunta.includes('cart')) {
    return 'Aceitamos Pix com confirmação imediata, Cartão de Crédito em até 3x sem juros na entrega, Débito e Link de Pagamento enviado pelo nosso WhatsApp.';
  }
  if (pergunta.includes('frete') || pergunta.includes('valor') || pergunta.includes('taxa')) {
    return 'A entrega refrigerada custa R$ 22,00 para a Savassi e de R$ 24,00 a R$ 30,00 para Lourdes, Funcionários, Santo Agostinho, Serra e Belvedere. Pedidos a partir de R$ 450,00 têm entrega cortesia.';
  }
  if (pergunta.includes('transporte') || pergunta.includes('refrigerad') || pergunta.includes('cuidados')) {
    return 'Todos os entremets e tartelettes viajam em veículos climatizados entre 4°C e 6°C, em caixas rígidas de papel algodão que preservam a textura e a folha de ouro intactas.';
  }
  if (pergunta.includes('funcionamento') || pergunta.includes('abre') || pergunta.includes('fecha') || pergunta.includes('atendimento')) {
    return 'Nosso ateliê na Savassi funciona de terça a domingo, das 09h às 20h (segundas-feiras reservadas para produção de base). As entregas agendadas acontecem nas janelas: Manhã (09h–12h), Tarde (13h–17h) ou Noite (18h–20h30).';
  }
  if (pergunta.includes('entrega') || pergunta.includes('horário') || pergunta.includes('agenda')) {
    return 'Você escolhe o dia no calendário (terça a domingo, das 09h às 20h) e uma das 3 janelas: Manhã (09h–12h), Tarde (13h–17h) ou Noite (18h–20h30).';
  }
  if (pergunta.includes('nota') || pergunta.includes('fiscal')) {
    return 'Ao finalizar o pedido, sua Nota Fiscal detalhada aparece na tela na hora (com opção de PDF) e o resumo completo é aberto automaticamente no nosso WhatsApp.';
  }

  return 'Posso ajudar com dúvidas sobre pagamento (Pix, cartão, parcelamento) e entrega online (calendário, horários, taxas e transporte refrigerado). Escolha um tópico abaixo ou pergunte diretamente.';
}

/**
 * COMPONENTE: ChatbotAssistente
 *
 * Conceitos de React envolvidos:
 * 1. useState (aberto): alterna entre o botão flutuante discreto e a janela do chat.
 * 2. Imutabilidade de Array no estado (`[...prev, ...]`): adiciona novas mensagens sem
 *    alterar o array anterior diretamente.
 */
export function ChatbotAssistente() {
  const [aberto, setAberto] = useState(false);
  const [input, setInput] = useState('');
  const [mensagens, setMensagens] = useState([
    {
      autor: 'bot',
      texto:
        'Sou a assistente do Atelier Helena Vasconcelos. Tire suas dúvidas sobre pagamento e entrega online.',
    },
  ]);

  const enviarPergunta = (textoPergunta) => {
    const limpa = textoPergunta.trim();
    if (!limpa) return;

    const resposta = responderDuvida(limpa);

    setMensagens((prev) => [
      ...prev,
      { autor: 'user', texto: limpa },
      { autor: 'bot', texto: resposta },
    ]);
    setInput('');
  };

  return (
    <div
      className="no-print"
      style={{
        position: 'fixed',
        right: '20px',
        bottom: '20px',
        zIndex: 50,
      }}
    >
      {aberto ? (
        <div
          style={{
            width: 'min(360px, calc(100vw - 40px))',
            backgroundColor: 'var(--surface-card)',
            border: '1px solid var(--border-strong)',
            borderRadius: 'var(--radius-lg)',
            boxShadow: '0 16px 40px rgba(31, 27, 22, 0.12)',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            transformOrigin: 'bottom right',
            animation: 'popoverEnter 240ms var(--ease-drawer)',
          }}
        >
          <div
            style={{
              padding: '16px',
              backgroundColor: 'var(--text-primary)',
              color: 'var(--accent-ink)',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <div style={{ fontSize: '14px', fontWeight: 500 }}>Concierge do ateliê</div>
              <div style={{ fontSize: '12px', opacity: 0.78 }}>Pagamento e entrega online</div>
            </div>
            <button
              type="button"
              onClick={() => setAberto(false)}
              aria-label="Fechar chat"
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--accent-ink)',
                cursor: 'pointer',
                padding: '4px',
              }}
            >
              <X size={16} strokeWidth={1.5} />
            </button>
          </div>

          <div
            style={{
              padding: '16px',
              height: '248px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              backgroundColor: 'var(--surface)',
            }}
          >
            {mensagens.map((msg, idx) => (
              <div
                key={idx}
                style={{
                  alignSelf: msg.autor === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '85%',
                  padding: '12px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor:
                    msg.autor === 'user' ? 'var(--accent)' : 'var(--surface-card)',
                  color: msg.autor === 'user' ? 'var(--accent-ink)' : 'var(--text-primary)',
                  border: msg.autor === 'user' ? 'none' : '1px solid var(--border-subtle)',
                  fontSize: '13px',
                  lineHeight: 1.45,
                }}
              >
                {msg.texto}
              </div>
            ))}
          </div>

          <div
            style={{
              padding: '12px 16px',
              display: 'flex',
              flexWrap: 'wrap',
              gap: '8px',
              borderTop: '1px solid var(--border-subtle)',
              backgroundColor: 'var(--surface-card)',
            }}
          >
            {PERGUNTAS_RAPIDAS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => enviarPergunta(q)}
                style={{
                  padding: '6px 10px',
                  borderRadius: 'var(--radius-pill)',
                  border: '1px solid var(--border-strong)',
                  backgroundColor: 'var(--surface-elevated)',
                  color: 'var(--text-primary)',
                  fontSize: '12px',
                  cursor: 'pointer',
                  fontFamily: 'var(--font-sans)',
                }}
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              enviarPergunta(input);
            }}
            style={{
              display: 'flex',
              gap: '8px',
              padding: '12px 16px',
              borderTop: '1px solid var(--border-subtle)',
            }}
          >
            <input
              type="text"
              className="input-field"
              style={{ height: '40px', fontSize: '13px' }}
              placeholder="Pergunte sobre pagamento ou entrega"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button
              type="submit"
              className="btn-primary"
              aria-label="Enviar pergunta"
              style={{ width: '40px', height: '40px', padding: 0, flexShrink: 0 }}
            >
              <Send size={16} strokeWidth={1.5} />
            </button>
          </form>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setAberto(true)}
          className="btn-primary"
          style={{
            borderRadius: 'var(--radius-pill)',
            boxShadow: '0 8px 24px rgba(31, 27, 22, 0.16)',
          }}
        >
          <MessageCircle size={16} strokeWidth={1.5} />
          <span>Dúvidas: pagamento e entrega</span>
        </button>
      )}
    </div>
  );
}
