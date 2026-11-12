# Projeto: Comparação entre Salário Mínimo e Inflação (IPCA)

## 1. Sobre o projeto

O projeto consiste no desenvolvimento de uma aplicação utilizando JavaScript para apresentar e comparar a evolução do salário mínimo brasileiro e da inflação medida pelo Índice Nacional de Preços ao Consumidor Amplo (IPCA), durante o período de 2010 a 2020.

A proposta da atividade é colocar em prática os conceitos fundamentais da linguagem JavaScript, por meio da criação de um programa capaz de armazenar dados, receber escolhas do usuário, realizar cálculos e apresentar resultados.

## 2. O que foi solicitado na atividade?

A atividade propôs a construção de uma aplicação com três funcionalidades principais:

- **Opção 1:** Listar os salários mínimos de 2010 a 2020.
- **Opção 2:** Listar os índices de inflação IPCA de 2010 a 2020.
- **Opção 3:** Comparar o percentual de crescimento do salário mínimo com a inflação do mesmo período.

O objetivo é permitir a visualização da evolução salarial e sua relação com a inflação ao longo dos anos.

## 3. Desenvolvimento da atividade

O projeto foi desenvolvido utilizando três arquivos principais:

- `index.html`: responsável pela estrutura da aplicação, contendo o título, os botões de opções e a área de apresentação dos resultados.
- `style.css`: responsável pela estilização da interface, incluindo cores, espaçamentos, botões, tabelas e adaptação para dispositivos móveis.
- `script.js`: responsável pela lógica da aplicação, armazenamento dos dados, cálculos e funcionamento das funcionalidades.

### 3.1. Armazenamento dos dados

Inicialmente, foi criado um array chamado `dados`, contendo objetos com três propriedades:

- `ano`: ano de referência;
- `salario`: valor do salário mínimo;
- `ipca`: percentual de inflação anual.

Os dados foram organizados em uma única estrutura, facilitando sua consulta e manipulação.

### 3.2. Menu de opções

Foi criada uma interface com três botões, permitindo que o usuário escolha qual informação deseja visualizar.

Para isso, foram utilizados eventos JavaScript com `addEventListener()`, responsáveis por identificar os cliques e executar as respectivas funções.

### 3.3. Listagem dos salários mínimos

Foi desenvolvida a função `listarSalarios()`, que utiliza uma estrutura de repetição `for` para percorrer o array e apresentar os salários mínimos de cada ano.

Também foi utilizado o método `toLocaleString()`, para formatar os valores monetários de acordo com o padrão brasileiro (R$).

### 3.4. Listagem dos índices IPCA

Foi criada a função `listarIpca()`, que percorre os dados armazenados e apresenta os percentuais de inflação de cada ano.

### 3.5. Comparação entre crescimento salarial e inflação

Na função `compararSalarioInflacao()`, foi implementado o cálculo do percentual de crescimento salarial em relação ao ano anterior.

A fórmula utilizada foi:

**Crescimento salarial (%) = [(Salário atual - Salário anterior) / Salário anterior] * 100**

Em seguida, o resultado foi comparado com o IPCA do respectivo ano.

A diferença foi calculada subtraindo o percentual de inflação do percentual de crescimento salarial.

- **Resultado positivo:** crescimento salarial superior à inflação.
- **Resultado negativo:** crescimento salarial inferior à inflação.
- **Resultado igual a zero:** crescimento salarial equivalente à inflação.

Para 2010, não foi apresentado um percentual de crescimento salarial, pois não existe um ano anterior cadastrado para comparação.

Também foi calculado o crescimento nominal acumulado do salário mínimo entre 2010 e 2020.

## 4. Conceitos de JavaScript utilizados

Durante o desenvolvimento, foram aplicados os seguintes conceitos:

- **Variáveis:** armazenamento de dados e resultados dos cálculos.
- **Operadores:** realização de operações matemáticas e comparações.
- **Tipos de dados:** utilização de números e strings.
- **Estruturas condicionais:** verificação e organização das operações.
- **Inputs e eventos:** interação do usuário com os botões da aplicação.
- **Arrays:** armazenamento dos dados dos anos de 2010 a 2020.
- **Objetos:** organização das informações de cada ano.
- **Estruturas de repetição:** percurso dos dados utilizando `for`.
- **Manipulação de strings:** formatação e montagem dos resultados apresentados.
- **Funções:** organização e reutilização da lógica da aplicação.
- **Manipulação do DOM:** atualização dinâmica dos conteúdos exibidos no HTML.

## 5. Tecnologias utilizadas

- **HTML5:** estruturação da aplicação.
- **CSS3:** estilização e responsividade da interface.
- **JavaScript:** implementação da lógica, cálculos e interatividade.
- **Visual Studio Code:** ambiente de desenvolvimento.

Não foram utilizadas bibliotecas ou frameworks externos.

## 6. Como executar o projeto

1. Faça o download ou clone do repositório.
2. Abra a pasta do projeto no Visual Studio Code.
3. Verifique se os arquivos `index.html`, `style.css` e `script.js` estão na mesma pasta.
4. Abra o arquivo `index.html` em um navegador.
5. Selecione uma das três opções disponíveis para visualizar os resultados.

## 7. Resultados obtidos

Ao concluir a atividade, foi desenvolvida uma aplicação interativa capaz de:

- Apresentar os salários mínimos de 2010 a 2020.
- Exibir os índices anuais de inflação IPCA.
- Calcular o percentual de crescimento salarial em relação ao ano anterior.
- Comparar o crescimento salarial com a inflação.
- Apresentar o crescimento nominal acumulado do salário mínimo no período.

## 8. Conclusão

A realização desta atividade permitiu aplicar, de maneira prática, diferentes conceitos fundamentais de JavaScript, integrando-os ao HTML e ao CSS para construir uma aplicação funcional e interativa.

Além do aprendizado técnico, o projeto possibilitou compreender como estruturas de dados, operações matemáticas, estruturas de repetição e manipulação do DOM podem ser utilizadas para transformar informações em resultados organizados e de fácil compreensão.

Dessa forma, a atividade contribuiu para o desenvolvimento do raciocínio lógico e para a compreensão dos fundamentos da programação e do desenvolvimento web.