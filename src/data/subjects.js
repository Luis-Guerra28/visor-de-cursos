const subjects = [
  {
    id: 'intro-programming',
    name: 'Introducción a la Programación',
    prerequisites: []
  },
  {
    id: 'calculus-i',
    name: 'Cálculo I',
    prerequisites: []
  },
  {
    id: 'algebra',
    name: 'Álgebra',
    prerequisites: []
  },
  {
    id: 'programming-ii',
    name: 'Programación II',
    prerequisites: ['intro-programming']
  },
  {
    id: 'calculus-ii',
    name: 'Cálculo II',
    prerequisites: ['calculus-i']
  },
  {
    id: 'discrete-math',
    name: 'Matemática Discreta',
    prerequisites: ['algebra']
  },
  {
    id: 'data-structures',
    name: 'Estructuras de Datos',
    prerequisites: ['programming-ii', 'discrete-math']
  },
  {
    id: 'algorithms',
    name: 'Algoritmos',
    prerequisites: ['data-structures']
  },
  {
    id: 'linear-algebra',
    name: 'Álgebra Lineal',
    prerequisites: ['algebra']
  },
  {
    id: 'probability-statistics',
    name: 'Probabilidad y Estadística',
    prerequisites: ['calculus-ii', 'linear-algebra']
  }
];

export default subjects;