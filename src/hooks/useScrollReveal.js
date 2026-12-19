import { useEffect, useRef, useState } from 'react';

/**
 * CUSTOM HOOK: useScrollReveal
 *
 * Conceitos de React envolvidos:
 * 1. Custom Hook (função que começa com "use" e reaproveita lógica entre componentes).
 * 2. useRef: cria uma "etiqueta" para apontar diretamente para um elemento HTML real na tela.
 * 3. useState: guarda se o elemento já apareceu na tela (true/false).
 * 4. useEffect: executa um código após o componente ser desenhado na tela (aqui, liga o observador de rolagem).
 *
 * Por que resolve o problema:
 * Em vez de animar tudo de uma vez quando a página abre, o IntersectionObserver avisa o React
 * apenas no momento em que o usuário rola a página até aquela seção, criando a entrada suave cinematográfica.
 */
export function useScrollReveal(threshold = 0.12) {
  // Referência para conectar ao elemento HTML (ex: <section ref={ref}>)
  const ref = useRef(null);

  // Estado que controla se a classe CSS '.is-visible' deve ser aplicada
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const elemento = ref.current;
    if (!elemento) return;

    // API nativa do navegador que vigia quando o elemento entra na área visível da tela
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          // Desliga o observador após revelar uma vez para economizar memória e evitar piscar
          observer.unobserve(elemento);
        }
      },
      { threshold }
    );

    observer.observe(elemento);

    // Função de limpeza do useEffect: desconecta o observador se o componente sair da tela
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}
