/**
 * FUNÇÕES UTILITÁRIAS PURAS (Clean Code)
 *
 * Por que criar este arquivo: Funções que apenas transformam dados (como formatar dinheiro
 * ou montar um texto de WhatsApp) ficam mais fáceis de ler, testar e reutilizar quando
 * estão isoladas fora dos componentes React.
 */

import { WHATSAPP_NUMBER } from '../data/atelierData';

/**
 * Formata um número para o padrão monetário brasileiro (R$ 248,00).
 * @param {number} valor - Valor numérico a ser formatado.
 * @returns {string} Valor formatado em Real.
 */
export function formatarMoeda(valor) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(valor);
}

/**
 * Formata uma data no padrão 'YYYY-MM-DD' para '18/12/2026'.
 */
export function formatarDataBR(isoDate) {
  if (!isoDate) return 'A definir';
  const [ano, mes, dia] = isoDate.split('-');
  return `${dia}/${mes}/${ano}`;
}

/**
 * Gera a URL oficial do WhatsApp com toda a nota do pedido preenchida.
 * Resolve o problema de o cliente precisar digitar manualmente o que escolheu.
 */
export function gerarLinkWhatsApp(pedido) {
  const linhasItens = pedido.itens
    .map((item) => {
      const obs = item.note ? ` (Cartão: "${item.note}")` : '';
      return `• ${item.qty}x ${item.name} — ${formatarMoeda(item.price * item.qty)}${obs}`;
    })
    .join('\n');

  const texto = [
    `*Novo Pedido — Atelier Helena Vasconcelos*`,
    `Nota Fiscal: *${pedido.numeroNota}*`,
    ``,
    `*Itens adquiridos:*`,
    linhasItens,
    ``,
    `*Agendamento de Entrega Refrigerada:*`,
    `Data: ${formatarDataBR(pedido.dataEntrega)}`,
    `Horário: ${pedido.horarioEntrega}`,
    `Bairro: ${pedido.bairro}`,
    `Endereço: ${pedido.endereco}`,
    ``,
    `*Resumo Financeiro:*`,
    `Produtos: ${formatarMoeda(pedido.subtotal)}`,
    `Entrega: ${pedido.frete === 0 ? 'Cortesia (R$ 0,00)' : formatarMoeda(pedido.frete)}`,
    `Total: *${formatarMoeda(pedido.total)}*`,
    ``,
    `Forma de pagamento: ${pedido.pagamento}`,
    `Cliente: ${pedido.nomeCliente} (${pedido.telefone})`,
  ].join('\n');

  // encodeURIComponent garante que espaços, acentos e quebras de linha funcionem na URL
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`;
}
