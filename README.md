# Rango-Já

**Aluno:** Jean Carlos Rothenburg

## 1. Instalação

### Pré-requisitos

- Node.js 24 LTS ou superior
- npm 11 ou superior
- Portas 3000 e 3001 livres

### Execução

Instale os pacotes necessários:

```
npm run install:all
```
Rode o projeto em ambiente de desenvolvimento:

```
npm run dev
```

> [!IMPORTANT]
> Para conseguir rodar a aplicação as portas **3000** (interface) e **3001** (API) precisam estar livres.

Com isto o projeto já estará rodando, podendo ser acessado no *browser* nos endereços:

- **http://localhost:3000**: UI (Next.js) (**RECOMENDADO**)
- **http://localhost:3001**: API do backend (NestJS)

## Funcionalidades

- **RF01**: cadastro de restaurantes e dos itens do cardápio (nome, descrição, preço, categoria e tempo de preparo);
- **RF02**: criação de pedidos com um ou mais itens e cálculo do subtotal;
- **RF03**: configurações globais da plataforma (taxa de serviço e raio máximo de entrega) e geração dos identificadores de pedido (`PED-000001`, `PED-000002`...);
- **RF04**: criação do pedido conforme o canal de venda (aplicativo, balcão ou telefone), cada um com suas regras;
- **RF05**: pagamento do pedido pelos provedores PagFácil e Banco do Vale, cada um com seu processador, comprovante e antifraude.

## Arquitetura

O front-end foi desenvolvido com React, TypeScript e Tailwind através do framework Next.js.

O back-end foi desenvolvido com TypeScript e Node.js através do framework NestJS.

Portanto a estrutura do projeto é fundamentalmente segmentada em dois *paths*:

```
rango-ja/
|-- back/ # Armazena o projeto NestJS
|   └──...
|-- front/ # Armazena o projeto Next.js
|   └──...
```

## Observações

Como o tipo de referência `BigDecimal` é exclusivo do Java e o TypeScript não possui um tipo decimal nativo equivalente, optou-se por criar um tipo próprio para valores monetários, denominado `Centavos`. Este tipo é um *branded type* que armazena os valores em centavos, como números inteiros. Esse tipo só pode ser criado pela função `centavos()`, que converte o valor de reais para centavos e valida a entrada. Dessa forma, os valores monetários ficam padronizados e validados, evitando tanto erros de arredondamento do ponto flutuante quanto a mistura acidental de reais com centavos.

## Declaração de uso de IA

Foi utilizado o Claude como LLM para apoio, no papel de orientador, e em tarefas específicas.

Ele foi usado para:

- Tirar dúvidas pontuais sobre as tecnologias utilizadas (Next.js e NestJS);
- Respostas a questionamentos sobre estruturação do projeto para montagem de uma boa arquitetura;
- Realizar ajustes pontuais no layout da interface e criação da tela de pedidos, pagamento e o menu (visto que não é o foco de aprendizado do trabalho);
- Escrita de documentação com base no conteúdo existente no projeto.