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

## Arquitetura

O front-end foi desenvolvido com React, TypeScript e Tailwind através do framework Next.js.

O back-end foi desenvolvido com TypeScript e Node.js através do framework NestJS.

Portanto a estrutura do projeto é fundamentalmente segmentada em dois *paths*:

```
rango-ja/
|-- back/ # Armazena o projeto Next.js
|   └──...
|-- front/ # Armazena o projeto NestJS
|   └──...
```

## Observações

Por conta do tipo de referência `BigDecimal`, orientado para tipagem de valores monetários, ser exclusivo do Java, no presente trabalgo foi adotado o tipo bigint para  

- Para a criação de alguns componentes complexos (como tabelas) foi utilizada a biblioteca shadcn/ui para acelerar o desenvolvimento. Os componentes desta biblioteca estão localizados na pasta `/front/src/components/ui`.

## Declaração de uso de IA

Foi utilizado o Claude como LLM para apoio, no papel de orientador, e em tarefas específicas.

Ele foi usado para:

- Tirar dúvidas pontuais sobre as tecnologias utilizadas (Next.js e NestJS);
- Respostas a questionamentos sobre estruturação do projeto para montagem de uma boa arquitetura;
- Realizar ajustes pontuais no layout da interface (visto que não é o foco de aprendizado do trabalho).