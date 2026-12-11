# Estruturas de Dados

Implementação de estruturas de dados em **JavaScript**, desenvolvidas com o objetivo de praticar conceitos fundamentais de estruturas de dados, complexidade de algoritmos e programação orientada a objetos.

## 📖 Referências

As implementações e os conceitos deste repositório foram desenvolvidos como parte dos meus estudos práticos a partir do livro:

* **Learning JavaScript Data Structures and Algorithms** — *Loiane Groner* (Packt Publishing)

## 📚 Estruturas implementadas

### Stack

Uma **Stack (Pilha)** segue o princípio **LIFO (Last In, First Out)**: o último elemento inserido é o primeiro a ser removido.

Operações disponíveis:

* `push(element)` — adiciona um elemento ao topo da pilha.
* `pop()` — remove e retorna o elemento do topo.
* `peek()` — retorna o elemento do topo sem removê-lo.
* `isEmpty()` — verifica se a pilha está vazia.
* `size()` — retorna a quantidade de elementos.
* `clear()` — remove todos os elementos da pilha.

#### Complexidade

| Operação | Complexidade |
|---|---|
| `push()` | O(1) |
| `pop()` | O(1) |
| `peek()` | O(1) |
| `isEmpty()` | O(1) |
| `size()` | O(1) |
| `clear()` | O(1) |

---

### Queue

Uma **Queue (Fila)** segue o princípio **FIFO (First In, First Out)**: o primeiro elemento inserido é o primeiro a ser removido.

Operações disponíveis:

* `enqueue(element)` — adiciona um elemento ao final da fila.
* `dequeue()` — remove e retorna o primeiro elemento.
* `front()` — retorna o primeiro elemento sem removê-lo.
* `isEmpty()` — verifica se a fila está vazia.
* `size()` — retorna a quantidade de elementos.

#### Complexidade

| Operação | Complexidade |
|---|---|
| `enqueue()` | O(1) |
| `dequeue()` | O(1) |
| `front()` | O(1) |
| `isEmpty()` | O(1) |
| `size()` | O(1) |

---

### Deque

Uma **Deque (Double-Ended Queue)** é uma estrutura que permite adicionar e remover elementos **tanto no início quanto no final**.

Diferentemente de uma Queue, que normalmente insere em uma extremidade e remove na outra, a Deque oferece operações nas duas extremidades.

Operações disponíveis:

* `addFront(element)` — adiciona um elemento no início da Deque.
* `addBack(element)` — adiciona um elemento no final da Deque.
* `removeFront()` — remove e retorna o primeiro elemento.
* `removeBack()` — remove e retorna o último elemento.
* `peekFront()` — retorna o primeiro elemento sem removê-lo.
* `peekBack()` — retorna o último elemento sem removê-lo.
* `isEmpty()` — verifica se a Deque está vazia.
* `size()` — retorna a quantidade de elementos.
* `clear()` — remove todos os elementos da Deque.

#### Complexidade

| Operação | Complexidade |
|---|---|
| `addFront()` | O(n)* |
| `addBack()` | O(1) |
| `removeFront()` | O(1) |
| `removeBack()` | O(1) |
| `peekFront()` | O(1) |
| `peekBack()` | O(1) |
| `isEmpty()` | O(1) |
| `size()` | O(1) |
| `clear()` | O(1) |

* `addFront()` possui complexidade **O(1)** quando existe espaço disponível antes do primeiro elemento. Caso seja necessário deslocar os elementos, sua complexidade é **O(n)**.

---

### Linked List

Uma **Linked List (Lista Simplesmente Encadeada)** é uma estrutura linear composta por nós (*nodes*), em que cada nó armazena um valor e uma referência para o próximo nó. A lista mantém uma referência para o primeiro nó (`head`) e controla a quantidade de elementos por meio de `count`.

Operações disponíveis:

* `addFront(node)` — adiciona um nó no início da lista.
* `addBack(node)` — adiciona um nó no final da lista.
* `insertAt(node, index)` — insere um nó em uma posição específica.
* `removeFront()` — remove e retorna o primeiro nó.
* `removeBack()` — remove e retorna o último nó.
* `removeAt(index)` — remove e retorna o nó de uma posição específica.
* `contains(value)` — verifica se um valor existe na lista.
* `getElementAt(index)` — retorna o nó de uma posição específica sem removê-lo.
* `indexOf(value)` — retorna o índice da primeira ocorrência de um valor.
* `isEmpty()` — verifica se a lista está vazia.
* `size()` — retorna a quantidade de nós.
* `clear()` — remove todos os nós da lista.
* `toString()` — retorna uma representação textual dos valores da lista.

#### Complexidade

Considerando uma lista com `n` elementos:

| Operação | Complexidade |
|---|---|
| `addFront()` | O(1) |
| `addBack()` | O(n) |
| `insertAt()` | O(n) |
| `removeFront()` | O(1) |
| `removeBack()` | O(n) |
| `removeAt()` | O(n) |
| `contains()` | O(n) |
| `getElementAt()` | O(n) |
| `indexOf()` | O(n) |
| `isEmpty()` | O(1) |
| `size()` | O(1) |
| `clear()` | O(1) |
| `toString()` | O(n) |

* As complexidades de inserção e remoção por posição consideram o pior caso. `getElementAt(0)` pode ser executado em O(1), pois o primeiro nó já está acessível por `head`.

---

### Doubly Linked List

Uma **Doubly Linked List (Lista Duplamente Encadeada)** é uma estrutura linear composta por nós (*nodes*), onde cada nó armazena um valor, uma referência para o próximo nó (`next`) e uma referência para o nó anterior (`previous`). A lista mantém referências tanto para o início (`head`) quanto para o fim (`tail`), otimizando operações nas duas extremidades.

Operações disponíveis:

* `addFront(node)` — adiciona um nó no início da lista.
* `addBack(node)` — adiciona um nó no final da lista.
* `insertAt(node, index)` — insere um nó em uma posição específica.
* `removeFront()` — remove e retorna o primeiro nó.
* `removeBack()` — remove e retorna o último nó.
* `removeAt(index)` — remove e retorna o nó de uma posição específica.
* `remove(node)` — remove um nó específico pelo valor.
* `indexOf(node)` — retorna o índice da primeira ocorrência de um valor (ou `-1` caso não exista).
* `peekFront()` — retorna o primeiro nó sem removê-lo.
* `peekBack()` — retorna o último nó sem removê-lo.
* `isEmpty()` — verifica se a lista está vazia.
* `size()` — retorna a quantidade de nós.
* `clear()` — remove todos os nós da lista.
* `toString()` — retorna uma representação textual dos valores da lista.

#### Complexidade

Considerando uma lista com `n` elementos:

| Operação | Complexidade |
|---|---|
| `addFront()` | O(1) |
| `addBack()` | O(1) |
| `insertAt()` | O(n) |
| `removeFront()` | O(1) |
| `removeBack()` | O(1) |
| `removeAt()` | O(n) |
| `remove()` | O(n) |
| `indexOf()` | O(n) |
| `peekFront()` | O(1) |
| `peekBack()` | O(1) |
| `isEmpty()` | O(1) |
| `size()` | O(1) |
| `clear()` | O(1) |
| `toString()` | O(n) |

---

### Set

Um **Set (Conjunto)** é uma coleção não ordenada de elementos únicos (sem duplicatas). Esta implementação utiliza um objeto JavaScript como estrutura base para garantir buscas rápidas e suportar operações matemáticas de teoria dos conjuntos.

Operações disponíveis:

* `add(value)` — adiciona um elemento único ao conjunto (retorna `true` se inserido, `false` se já existir).
* `remove(value)` — remove um elemento do conjunto.
* `has(value)` — verifica se um elemento pertence ao conjunto.
* `values()` — retorna um array com todos os elementos presentes no conjunto.
* `union(otherSet)` — retorna um novo conjunto com a união dos elementos de dois conjuntos.
* `intersection(otherSet)` — retorna um novo conjunto apenas com os elementos presentes em ambos os conjuntos.
* `difference(otherSet)` — retorna um novo conjunto com os elementos presentes no conjunto atual, mas ausentes no conjunto informado.
* `isSubsetOf(otherSet)` — verifica se o conjunto atual é um subconjunto de outro conjunto.
* `clear()` — remove todos os elementos do conjunto.
* `size()` — retorna a quantidade de elementos.
* `isEmpty()` — verifica se o conjunto está vazio.

#### Complexidade

Considerando conjuntos com `n` elementos no conjunto atual e `m` elementos no outro conjunto:

| Operação | Complexidade |
|---|---|
| `add()` | O(1) |
| `remove()` | O(1) |
| `has()` | O(1) |
| `values()` | O(n) |
| `union()` | O(n + m) |
| `intersection()` | O(n) |
| `difference()` | O(n) |
| `isSubsetOf()` | O(n) |
| `clear()` | O(1) |
| `size()` | O(n)* |
| `isEmpty()` | O(n)* |

* `size()` e `isEmpty()` possuem complexidade **O(n)** pois utilizam `Object.values()` internamente.

---

### Hash Table

Uma **Hash Table (Tabela Hash)** é uma estrutura que mapeia chaves a valores utilizando uma função hash para calcular o índice do bucket correspondente. Esta implementação utiliza **Separate Chaining (Encadeamento Separado)** com a estrutura de **Lista Ligada (`Linkedlist`)** para gerenciar colisões de forma eficiente.

Operações disponíveis:

* `put(key, value)` — adiciona um novo par chave-valor ou atualiza o valor caso a chave já exista.
* `get(key)` — retorna o valor associado à chave ou `undefined` caso não seja encontrada.
* `remove(key)` — remove o par chave-valor correspondente.

#### Complexidade

| Operação | Complexidade Média | Complexidade Pior Caso |
|---|---|---|
| `put()` | O(1) | O(n) |
| `get()` | O(1) | O(n) |
| `remove()` | O(1) | O(n) |

- O pior caso (**O(n)**) ocorre quando há muitas colisões e todos os elementos terminam concentrados na mesma lista ligada.

---

### Binary Search Tree (BST)

Uma **Binary Search Tree (Árvore Binária de Busca)** é uma estrutura hierárquica composta por nós (*nodes*), em que cada nó armazena uma chave (`key`) e referências para até dois filhos: `left` e `right`. A árvore mantém a seguinte invariante: para qualquer nó, todas as chaves da subárvore esquerda são **menores** e todas as chaves da subárvore direita são **maiores** que a chave do nó. Isso permite buscas, inserções e remoções eficientes.

Esta implementação é recursiva, **ignora valores duplicados** e aceita uma função de comparação customizada (`compare`) no construtor, o que permite armazenar tipos além de números e strings. Quando nenhuma função é informada, utiliza o comparador padrão `compareFN`.

Operações disponíveis:

* `insert(value)` — insere um valor na árvore (duplicatas são ignoradas).
* `remove(value)` — remove um valor da árvore. Em nós com dois filhos, a chave é substituída pelo **predecessor** (maior chave da subárvore esquerda); em nós com apenas o filho direito, pelo **sucessor** (menor chave da subárvore direita).
* `contains(value)` — verifica se um valor existe na árvore.
* `min()` — retorna o **nó** com a menor chave (ou `undefined` se a árvore estiver vazia).
* `max()` — retorna o **nó** com a maior chave (ou `undefined` se a árvore estiver vazia).
* `getRoot()` — retorna o nó raiz.
* `preOrder(callback)` — percorre a árvore em **pré-ordem** (raiz, esquerda, direita).
* `inOrder(callback)` — percorre a árvore em **em-ordem** (esquerda, raiz, direita), visitando as chaves de forma ordenada.
* `postOrder(callback)` — percorre a árvore em **pós-ordem** (esquerda, direita, raiz).
* `height()` — retorna a altura da árvore (quantidade de níveis).
* `size()` — retorna a quantidade de nós.
* `isEmpty()` — verifica se a árvore está vazia.
* `clear()` — remove todos os nós da árvore.

#### Complexidade

Considerando uma árvore com `n` nós e altura `h`. Em uma árvore balanceada, `h = O(log n)`; em uma árvore degenerada (por exemplo, valores inseridos já ordenados), `h = O(n)`.

| Operação | Complexidade Média | Complexidade Pior Caso |
|---|---|---|
| `insert()` | O(log n) | O(n) |
| `remove()` | O(log n) | O(n) |
| `contains()` | O(log n) | O(n) |
| `min()` | O(log n) | O(n) |
| `max()` | O(log n) | O(n) |
| `preOrder()` | O(n) | O(n) |
| `inOrder()` | O(n) | O(n) |
| `postOrder()` | O(n) | O(n) |
| `height()` | O(n) | O(n) |
| `size()` | O(n) | O(n) |
| `getRoot()` | O(1) | O(1) |
| `isEmpty()` | O(1) | O(1) |
| `clear()` | O(1) | O(1) |

- O pior caso (**O(n)**) ocorre quando a árvore fica desbalanceada e assume o formato de uma lista encadeada. Como a recursão tem profundidade proporcional à altura, árvores muito desbalanceadas também podem estourar a pilha de chamadas. Árvores auto-balanceadas (AVL, rubro-negra) resolvem esse problema e são um próximo passo natural.
- `height()` e `size()` percorrem todos os nós, por isso são **O(n)**.

---

### Graph

Um **Graph (Grafo)** é uma estrutura não linear composta por um conjunto de **vértices** (`vertices`) e **arestas** que conectam pares de vértices. Esta implementação utiliza `Map` para a lista de adjacência (`adjList`) e a própria estrutura `Set` do repositório para armazenar os vértices e os vizinhos de cada vértice, suportando grafos **não direcionados** (padrão) e **direcionados** (`isDirected = true`).

Operações disponíveis:

- `getVertices()` — retorna um array com os vértices do grafo.
- `getAdjList()` — retorna o `Map` com a lista de adjacência.
- `getNeighbors(v)` — retorna um array com os vizinhos do vértice `v` (ou `[]` se `v` não existir).
- `addVertex(v)` — adiciona um vértice ao grafo caso ainda não exista.
- `addEdge(v1, v2)` — adiciona uma aresta entre `v1` e `v2` (criando os vértices se necessário); se não for direcionado, adiciona também a aresta inversa `v2 -> v1`.
- `removeVertex(v)` — remove o vértice `v`, sua lista de adjacência e todas as arestas incidentes a ele; retorna `true` se removido ou `false` se não existir.
- `removeEdge(v1, v2)` — remove a aresta entre `v1` e `v2` (e `v2 -> v1` se não for direcionado); retorna `true` se removida ou `false` caso não exista.
- `hasEdge(v1, v2)` — verifica se existe aresta de `v1` para `v2`.
- `BFS(start, callback)` — realiza busca em largura (**Breadth-First Search**) a partir de `start` usando `Queue` e `Set`, executando `callback(v)` para cada vértice visitado (retorna `undefined` se `start` não existir).
- `DFS(start, callback)` — realiza busca em profundidade (**Depth-First Search**) iterativa a partir de `start` usando `Stack` e `Set`, executando `callback(v)` (retorna `undefined` se `start` não existir).
- `minPath(start, end)` — encontra o caminho mais curto (em número de arestas, para grafos não ponderados) entre `start` e `end` via BFS, retornando um array com o caminho, `null` se não houver caminho ou `undefined` se algum dos vértices não existir.

#### Complexidade

Considerando `V` vértices e `E` arestas no grafo (e custo `O(V)` para `Set.values()` e `Set.size()` nesta implementação):

| Operação | Complexidade |
|---|---|
| `getVertices()` | O(V) |
| `getAdjList()` | O(1) |
| `getNeighbors()` | O(V) |
| `addVertex()` | O(V) |
| `addEdge()` | O(V) |
| `removeVertex()` | O(V²) |
| `removeEdge()` | O(V) |
| `hasEdge()` | O(V) |
| `BFS()` | O(V² + VE) |
| `DFS()` | O(V² + VE) |
| `minPath()` | O(V² + VE) |

- Como a classe `Set` deste repositório implementa `has()`, `add()`, `remove()` e `values()` sobre `Object.values()`, cada consulta/atualização em um `Set` de tamanho até `V` custa **O(V)**.
- Em `removeVertex(v)`, o laço percorre os `V` vértices e chama `remove(v)` em cada lista de adjacência, resultando em **O(V²)**.
- Em `BFS()`, `DFS()` e `minPath()`, cada vértice é enfileirado/empilhado no máximo uma vez (`O(V)`) e, para cada vértice, `getNeighbors(v)` percorre até `V` vizinhos verificando `visited.has(neighbor)` (`O(V)`), além das operações internas de `Queue`/`Stack`/`Set`.

---

## 🛠️ Tecnologias

* JavaScript
* Node.js
* ES Modules

## 🎯 Objetivo

Este repositório faz parte dos meus estudos de **Estruturas de Dados e Algoritmos**, com implementações próprias das principais estruturas e seus respectivos métodos.

A ideia é expandir o repositório gradualmente com novas estruturas, como:

* [x] Stack
* [x] Queue
* [x] Deque
* [x] Linked List
* [x] Doubly Linked List
* [x] Set
* [ ] Circular Linked List
* [ ] Priority Queue
* [x] Hash Table
* [ ] Tree
* [x] Binary Search Tree
* [ ] Heap
* [x] Graph

## 📖 Conceitos estudados

Durante o desenvolvimento das estruturas, também são praticados conceitos como:

* Abstração
* Encapsulamento
* Complexidade de tempo
* Complexidade de espaço
* FIFO e LIFO
* Nós e referências (simples e duplos)
* Teoria dos Conjuntos (União, Interseção, Diferença, Subconjunto)
* Funções de hash e normalização de chaves (`toStringFn`)
* Tratamento de colisões por encadeamento separado (*Separate Chaining*)
* Classes em JavaScript
* Módulos ES (`import` / `export`)
* Manipulação de objetos
* Percurso e busca em estruturas lineares e coleções não ordenadas
* Recursão e estruturas hierárquicas
* Árvores binárias de busca e a invariante da BST
* Percursos em árvore (pré-ordem, em-ordem e pós-ordem)
* Remoção em árvores (predecessor e sucessor em ordem)
* Funções de comparação customizadas (`compare`)
* Impacto do balanceamento na complexidade de árvores
* Grafos direcionados e não direcionados e lista de adjacência (`Map` + `Set`)
* Busca em largura (BFS) e busca em profundidade (DFS) iterativa com `Queue` e `Stack`
* Caminho mínimo em grafos não ponderados com reconstrução via mapa de predecessores

---

> Repositório desenvolvido para fins de estudo e prática de Estruturas de Dados e Algoritmos.\