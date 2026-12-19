import React, { useMemo, useState } from 'react';
import { NEIGHBORHOODS, PAYMENT_METHODS, PRODUCTS, TIME_SLOTS } from './data/atelierData';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Catalogo } from './components/Catalogo';
import { ProdutoModal } from './components/ProdutoModal';
import { AgendamentoCheckout } from './components/AgendamentoCheckout';
import { SacolaDrawer } from './components/SacolaDrawer';
import { NotaFiscalModal } from './components/NotaFiscalModal';
import { ChatbotAssistente } from './components/ChatbotAssistente';
import { Rodape } from './components/Rodape';
import { ToastNotificacao } from './components/ToastNotificacao';

/**
 * COMPONENTE RAIZ: App
 *
 * Conceitos de React envolvidos:
 * 1. Estado Global Simples (useState): a sacola, o agendamento e os modais abertos vivem aqui
 *    no topo da árvore para que Header, Catálogo, Gaveta e Checkout compartilhem os mesmos dados.
 * 2. useMemo: memoriza o cálculo de `totalItens` e `subtotal` para só recalcular quando
 *    a `sacola` realmente mudar (boa prática de performance e Clean Code).
 * 3. Fluxo Unidirecional de Dados: os dados descem via `props` e as ações sobem via funções.
 */
export function App() {
  // Sacola inicia com 1 entremet de exemplo para o visitante já ver o resumo funcionando
  const [sacola, setSacola] = useState([
    {
      id: PRODUCTS[0].id,
      name: PRODUCTS[0].name,
      price: PRODUCTS[0].price,
      qty: 1,
      note: '',
    },
  ]);

  // Estados de interface (qual aba, modal ou gaveta está aberto)
  const [abaAtiva, setAbaAtiva] = useState('home');
  const [sacolaAberta, setSacolaAberta] = useState(false);
  const [produtoSelecionado, setProdutoSelecionado] = useState(null);
  const [notaEmitida, setNotaEmitida] = useState(null);
  const [toastMsg, setToastMsg] = useState('');

  // Navega para a aba escolhida e rola suavemente para o topo ou seção
  const navegarPara = (aba, ancoraId = null) => {
    setAbaAtiva(aba);
    if (ancoraId) {
      setTimeout(() => {
        document.getElementById(ancoraId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Calcula a data inicial válida em tempo real (hoje ou próximo dia útil do ateliê)
  const dataInicialValida = useMemo(() => {
    const d = new Date();
    if (d.getHours() >= 19) d.setDate(d.getDate() + 1);
    if (d.getDay() === 1) d.setDate(d.getDate() + 1);
    const ano = d.getFullYear();
    const mes = String(d.getMonth() + 1).padStart(2, '0');
    const dia = String(d.getDate()).padStart(2, '0');
    return `${ano}-${mes}-${dia}`;
  }, []);

  // Estado único para os dados de agendamento e cliente
  const [agendamento, setAgendamento] = useState({
    dataEntrega: dataInicialValida,
    horarioEntrega: TIME_SLOTS[0].label,
    bairro: NEIGHBORHOODS[0].name,
    pagamento: PAYMENT_METHODS[0],
    nomeCliente: '',
    telefone: '',
    endereco: '',
  });

  // Cálculos derivados da sacola (useMemo evita recalcular sem necessidade)
  const { totalItens, subtotal } = useMemo(() => {
    return sacola.reduce(
      (acumulado, item) => ({
        totalItens: acumulado.totalItens + item.qty,
        subtotal: acumulado.subtotal + item.price * item.qty,
      }),
      { totalItens: 0, subtotal: 0 }
    );
  }, [sacola]);

  // Adiciona um produto à sacola e dispara o toast não-bloqueante estilo Sonner
  const adicionarNaSacola = (produto, quantidade = 1, note = '') => {
    setSacola((prev) => {
      const indiceExistente = prev.findIndex(
        (item) => item.id === produto.id && item.note === note
      );

      if (indiceExistente >= 0) {
        return prev.map((item, idx) =>
          idx === indiceExistente ? { ...item, qty: item.qty + quantidade } : item
        );
      }

      return [
        ...prev,
        {
          id: produto.id,
          name: produto.name,
          price: produto.price,
          qty: quantidade,
          note,
        },
      ];
    });

    setToastMsg(`${quantidade}x ${produto.name} adicionado à sacola`);
    setTimeout(() => setToastMsg(''), 3200);
  };

  // Altera a quantidade (+1 ou -1) na gaveta da sacola
  const alterarQuantidade = (id, note, delta) => {
    setSacola((prev) =>
      prev
        .map((item) =>
          item.id === id && item.note === note
            ? { ...item, qty: item.qty + delta }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  // Remove um item específico da sacola
  const removerDaSacola = (id, note) => {
    setSacola((prev) => prev.filter((item) => !(item.id === id && item.note === note)));
  };

  // Gera a Nota Fiscal eletrônica simplificada e abre o modal com o link do WhatsApp
  const finalizarPedido = ({ freteFinal, totalPedido }) => {
    const agora = new Date();
    const numeroNota = `HV-${agora.getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;

    setNotaEmitida({
      numeroNota,
      dataEmissao: agora.toLocaleString('pt-BR'),
      itens: sacola,
      subtotal,
      frete: freteFinal,
      total: totalPedido,
      ...agendamento,
    });
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header
        abaAtiva={abaAtiva}
        aoNavegar={navegarPara}
        totalItens={totalItens}
        subtotal={subtotal}
        aoAbrirSacola={() => setSacolaAberta(true)}
      />

      <main style={{ flex: 1 }}>
        {abaAtiva === 'home' ? (
          <>
            <Hero
              aoAdicionar={adicionarNaSacola}
              aoIrParaAgendamento={() => navegarPara('agendamento')}
            />
            <Catalogo
              aoAdicionar={adicionarNaSacola}
              aoVerDetalhes={(produto) => setProdutoSelecionado(produto)}
            />
          </>
        ) : (
          <AgendamentoCheckout
            sacola={sacola}
            subtotal={subtotal}
            agendamento={agendamento}
            setAgendamento={setAgendamento}
            aoFinalizarPedido={finalizarPedido}
            aoVoltarCatalogo={() => navegarPara('home', 'catalogo')}
          />
        )}
      </main>

      <Rodape />

      {/* Modais, Gaveta e Chatbot Flutuante */}
      <ProdutoModal
        produto={produtoSelecionado}
        aoFechar={() => setProdutoSelecionado(null)}
        aoAdicionar={adicionarNaSacola}
      />

      <SacolaDrawer
        aberta={sacolaAberta}
        aoFechar={() => setSacolaAberta(false)}
        aoIrParaAgendamento={() => {
          setSacolaAberta(false);
          navegarPara('agendamento');
        }}
        sacola={sacola}
        subtotal={subtotal}
        aoAlterarQtd={alterarQuantidade}
        aoRemover={removerDaSacola}
      />

      <NotaFiscalModal
        pedido={notaEmitida}
        aoFechar={() => setNotaEmitida(null)}
      />

      <ChatbotAssistente />

      <ToastNotificacao
        mensagem={toastMsg}
        aoVerSacola={() => {
          setToastMsg('');
          setSacolaAberta(true);
        }}
      />
    </div>
  );
}

export default App;
