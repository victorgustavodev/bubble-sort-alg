/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { LessonSlide, QuizQuestion } from '../types';

export const LESSON_SLIDES: LessonSlide[] = [
  {
    id: 1,
    badge: "O Conceito",
    title: "O que é o Bubble Sort?",
    subtitle: "A analogia das bolhas de ar flutuando",
    contentMarkdown: `O **Bubble Sort** (ou Ordenação por Bolha) é um dos algoritmos de ordenação mais simples e intuitivos. Ele recebe esse nome por causa de uma analogia física muito elegante:

Imagine que os elementos do nosso vetor são **bolhas de gás submersas**. As bolhas mais leves (valores menores) têm menos empuxo, enquanto as **bolhas maiores e mais cheias (valores maiores) flutuam rapidamente até a superfície**.

À medida que o algoritmo executa suas iterações, os maiores valores flutuam sucessivamente em direção ao fim do vetor, exatamente como bolhas subindo rumo ao topo de um copo de água.`
  },
  {
    id: 2,
    badge: "O Funcionamento",
    title: "Como funciona passo a passo?",
    subtitle: "A regra de ouro da comparação vizinha",
    contentMarkdown: `O funcionamento fundamental do Bubble Sort repousa sobre uma única operação elementar repetida inúmeras vezes:

1. **Comparação de Vizinhos**: Começando no índice \`0\`, o algoritmo compara o elemento atual \`A[j]\` com seu vizinho imediato \`A[j + 1]\`.
2. **Troca Condicional**: Se o elemento atual for **maior que seu vizinho** (\`A[j] > A[j+1]\`), as bolhas mudam de lugar. Caso contrário, elas permanecem quietas.
3. **Cursor deslizante**: O cursor avança um índice e repete a comparação para os próximos dois vizinhos.
4. **Fixação no Fundo**: Ao chegar ao final do vetor não-ordenado, o maior valor do trecho estará garantido na sua posição correta. O limite estável \`i\` recua, e o cursor reinicia do zero.`
  },
  {
    id: 3,
    badge: "Complexidade",
    title: "Performance e Desempenho",
    subtitle: "Análise assintótica do algoritmo",
    contentMarkdown: `Vamos analisar a eficiência matemática do Bubble Sort sob a óptica da notação Big-O:

* **Pior Caso ($O(n^2)$)**: Ocorre quando o vetor inicial está em **ordem decrescente perfeita** (reverso). Serão realizadas cerca de $n^2 / 2$ comparações e trocas.
* **Caso Médio ($O(n^2)$)**: Para dados distribuídos de forma aleatória, a média de comparações e trocas ainda cresce de forma quadrática.
* **Melhor Caso ($O(n)$)**: Se o vetor já estiver **totalmente ordenado**, podemos otimizar o algoritmo para parar se nenhuma troca for realizada em uma varredura completa. Nesse cenário perfeito, sua complexidade cai para linear!`
  },
  {
    id: 4,
    badge: "Características",
    title: "Estabilidade e Espaço",
    subtitle: "Vantagens e limitações práticas",
    contentMarkdown: `O Bubble Sort possui propriedades interessantes para engenharia de software:

* **In-Place (Espaço $O(1)$)**: Não requer memória adicional proporcional ao tamanho do array; consome apenas espaço auxiliar constante para guardar váriaveis temporárias de troca.
* **Estável (Stable)**: É um algoritmo estável. Isso significa que ele **não altera a ordem relativa de elementos com valores idênticos**. Se houver duas bolhas de valor \`30\`, a que apareceu primeiro continuará vindo primeiro após a ordenação.
* **Uso Real**: Devido ao custo $O(n^2)$, não é recomendado para grandes volumes de dados. Entretanto, é amplamente utilizado para fins educacionais e em sistemas embarcados de altíssima restrição onde a simplicidade do código é crucial.`
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: "Qual é a complexidade de tempo de pior caso do algoritmo Bubble Sort?",
    options: [
      "O(n log n)",
      "O(n)",
      "O(n²)",
      "O(1)"
    ],
    correctIndex: 2,
    explanation: "No pior cenário (quando o array está invertido), o Bubble Sort realiza loops aninhados completos, o que requer cerca de O(n²) operações de comparação e troca."
  },
  {
    id: 2,
    question: "Por que este algoritmo é chamado de 'Bubble Sort' (Ordenação por Bolha)?",
    options: [
      "Porque cria uma bolha protetora na memória RAM contra vazamentos de dados.",
      "Porque os valores mais altos 'flutuam' sucessivamente para o fim do array como bolhas gasosas subindo ao topo.",
      "Porque os dados menores formam grupos circulares isolados no disco rígido.",
      "Por causa do seu criador, Philip Bubble, que o patenteou em 1956."
    ],
    correctIndex: 1,
    explanation: "O nome vem da analogia visual em que os maiores valores flutuam sucessivamente até o topo (fim do array) a cada varredura, lembrando bolhas subindo num fluido."
  },
  {
    id: 3,
    question: "O que caracteriza a propriedade de 'estabilidade' no Bubble Sort?",
    options: [
      "Ele gasta o mesmo tempo de memória para qualquer tamanho de pilha.",
      "Ele impede que o computador trave durante a CPU de alta temperatura.",
      "Ele preserva a ordem relativa original entre elementos que têm chaves ou valores iguais.",
      "Ele só funciona se o vetor de entrada tiver elementos estáticos e sem decimais."
    ],
    correctIndex: 2,
    explanation: "Um algoritmo é estável quando mantém a ordem relativa de elementos de igual valor. Se comparamos dois valores idênticos vizinhos, a condição de maior (>) não se cumpre, logo eles nunca são trocados, mantendo a ordem original estável."
  },
  {
    id: 4,
    question: "Como podemos otimizar o Bubble Sort para alcançar complexidade O(n) no melhor caso?",
    options: [
      "Dividindo o array ao meio e ordenando cada banda em paralelo.",
      "Interrompendo a execução se uma varredura inteira ocorrer sem nenhuma troca correspondente.",
      "Substituindo o array por uma árvore de busca binária balanceada.",
      "Sorteando posições aleatórias consecutivas até que todo o array esteja ordenado espontaneamente."
    ],
    correctIndex: 1,
    explanation: "Se percorrermos o array inteiro e não fizermos uma única troca sequer, significa que já está perfeitamente ordenado. Interromper o processo imediatamente reduz as iterações restantes a zero, obtendo uma fantástica eficiência linear O(n)."
  },
  {
    id: 5,
    question: "Quanta memória adicional (complexidade de espaço) o Bubble Sort requer?",
    options: [
      "O(n), pois faz uma cópia do array inteiro.",
      "O(1) de espaço auxiliar, pois a ordenação ocorre 'in-place'.",
      "O(log n) para salvar a pilha de recursão.",
      "Nenhuma memória, ele opera direto no barramento elétrico."
    ],
    correctIndex: 1,
    explanation: "O Bubble Sort opera 'in-place'. Ele manipula os valores diretamente no próprio vetor original usando apenas uma pequena variável de auxílio de swap (espaço adicional constante O(1))."
  }
];
