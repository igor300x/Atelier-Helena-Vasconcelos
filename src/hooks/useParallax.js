import { useEffect, useState } from 'react';

/**
 * CUSTOM HOOK: useParallax
 *
 * Conceitos de React envolvidos:
 * 1. useState: armazena o deslocamento vertical (em pixels) da imagem de fundo.
 * 2. useEffect: escuta o evento de rolagem ('scroll') da janela do navegador.
 *
 * Por que resolve o problema:
 * Quando o usuário rola a página para baixo, a imagem da capa se move em uma velocidade
 * ligeiramente menor que o texto, criando profundidade cinematográfica sem travar o navegador.
 */
export function useParallax(fator = 0.28) {
  const [offsetY, setOffsetY] = useState(0);

  useEffect(() => {
    let animationFrameId = null;

    const handleScroll = () => {
      // requestAnimationFrame sincroniza o movimento com a taxa de atualização do monitor (60fps+)
      if (animationFrameId) return;
      animationFrameId = window.requestAnimationFrame(() => {
        // Limitamos o cálculo apenas enquanto o topo da página está próximo da tela
        if (window.scrollY < 1000) {
          setOffsetY(window.scrollY * fator);
        }
        animationFrameId = null;
      });
    };

    // passive: true informa ao navegador que não vamos bloquear a rolagem nativa
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Limpeza: remove o ouvinte de scroll quando o componente for desmontado
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, [fator]);

  return offsetY;
}
