# Padrões de Projeto

Este documento descreve os padrões de projeto aplicados no Rango-Já, indicando para cada um o problema resolvido, as classes participantes, o diagrama de classes e a alternativa descartada.

Todos os caminhos citados são relativos à pasta `back/src/`, onde fica o domínio da aplicação.

## 1. Singleton

### Problema

A plataforma precisa de configurações globais (taxa de serviço e raio máximo de entrega) e de um gerador de identificadores de pedido no formato `PED-000001`. Esses dados precisam ser únicos em toda a aplicação: se existissem duas instâncias, cada uma teria seu próprio contador e os identificadores poderiam se repetir, além das configurações poderem divergir entre partes do sistema.

### Participantes

- `PlatformConfig` (`common/platform-config.ts`): classe Singleton. Possui construtor privado, o campo estático `instance` e o método `getInstance()`. Armazena `serviceFeePercent`, `maxDeliveryRadiusKm` e o contador usado em `nextOrderId()`.
- `CommonModule` (`common/common.module.ts`): registra a instância única no container de injeção do NestJS através de `useValue: PlatformConfig.getInstance()`.
- `PlatformConfigController` (`common/platform-config.controller.ts`): expõe a consulta e a alteração das configurações (`GET` e `PATCH /config`).
- `OrderService` (`order/order.service.ts`) e `OrderCreator` (`order/creators/order.creator.ts`): consumidores, que recebem a configuração pelo construtor.

### Diagrama

```mermaid
classDiagram
    class PlatformConfig {
        -PlatformConfig instance$
        -number orderCounter
        +number serviceFeePercent
        +number maxDeliveryRadiusKm
        -PlatformConfig()
        +getInstance()$ PlatformConfig
        +nextOrderId() string
    }
    class CommonModule
    class PlatformConfigController
    class OrderService
    class OrderCreator

    CommonModule ..> PlatformConfig : useValue getInstance()
    PlatformConfigController --> PlatformConfig
    OrderService --> PlatformConfig
    OrderCreator --> PlatformConfig
```

### Segurança entre *threads*

Como o Node.js executa o código em uma única *thread*, não há risco de criação concorrente da instância. Ainda assim, optou-se pela inicialização ansiosa (`private static readonly instance = new PlatformConfig()`), equivalente à versão segura para *threads* do Java.

### Riscos do padrão

- **Estado global:** qualquer parte do código que chame `getInstance()` pode ler e alterar a configuração, o que dificulta saber quem modificou um valor.
- **Testabilidade:** como a instância é única e vive durante toda a execução, o estado de um teste (por exemplo, o contador de pedidos) vaza para os outros, e não é possível substituí-la por uma versão falsa.
- **Acoplamento escondido:** uma classe que chama `PlatformConfig.getInstance()` internamente depende da configuração sem que isso apareça na sua assinatura.

### Como a dependência escondida foi evitada

A única chamada a `getInstance()` fica no `CommonModule`, que entrega a instância ao container de injeção do NestJS. As classes que precisam da configuração a recebem pelo construtor (`OrderService` recebe do NestJS e repassa aos *creators* de pedido), então a dependência fica explícita na assinatura de cada classe.

Com isto, em um teste é possível fornecer outro objeto no lugar da configuração real, sem alterar o código das classes consumidoras.

### Alternativa descartada

Foi descartado o uso de constantes exportadas em um módulo (`export const SERVICE_FEE = 10`), pois elas não permitem alterar as configurações em tempo de execução e não resolvem o contador de pedidos, que precisa de estado. Também foi descartado deixar o NestJS gerenciar um *provider* comum, sem o Singleton clássico, pois o enunciado exige o padrão com construtor privado e `getInstance()`.

## 2. Factory Method

### Problema

O pedido é criado de forma diferente conforme o canal de venda. O balcão não possui entrega, o aplicativo exige endereço e respeita o raio máximo de entrega, e o telefone, além disso, cobra uma taxa de atendimento. Sem o padrão, a criação do pedido teria um `if`/`switch` por canal, que cresceria a cada novo canal.

### Participantes

- `OrderCreator` (`order/creators/order.creator.ts`): criador abstrato. Declara o método fábrica `createOrder()` e implementa `create()`, que usa o pedido criado para atribuir o identificador e calcular subtotal, taxa de serviço e total.
- Criadores concretos:
  - `AppOrderCreator` (`order/creators/app-order.creator.ts`);
  - `CounterOrderCreator` (`order/creators/counter-order.creator.ts`);
  - `PhoneOrderCreator` (`order/creators/phone-order.creator.ts`).
- `Order` (`order/entities/order.entity.ts`): produto abstrato.
- Produtos concretos:
  - `AppOrder` (`order/entities/app-order.entity.ts`);
  - `CounterOrder` (`order/entities/counter-order.entity.ts`);
  - `PhoneOrder` (`order/entities/phone-order.entity.ts`).
- `OrderService` (`order/order.service.ts`): cliente. Escolhe o criador através de um `Record<OrderChannel, OrderCreator>`, sem condicionais.

### Diagrama

```mermaid
classDiagram
    class OrderCreator {
        <<abstract>>
        #PlatformConfig platformConfig
        #createOrder(dto)* Order
        +create(dto, items) Order
        #validateDelivery(dto)
    }
    class AppOrderCreator {
        #createOrder(dto) Order
    }
    class CounterOrderCreator {
        #createOrder() Order
    }
    class PhoneOrderCreator {
        #createOrder(dto) Order
    }
    class Order {
        <<abstract>>
        +string id
        +OrderItem[] items
        +Centavos subtotal
        +Centavos serviceFee
        +Centavos channelFee
        +Centavos total
        +OrderChannel channel*
        +boolean delivery*
    }
    class AppOrder
    class CounterOrder
    class PhoneOrder
    class OrderService

    OrderCreator <|-- AppOrderCreator
    OrderCreator <|-- CounterOrderCreator
    OrderCreator <|-- PhoneOrderCreator
    Order <|-- AppOrder
    Order <|-- CounterOrder
    Order <|-- PhoneOrder
    AppOrderCreator ..> AppOrder : cria
    CounterOrderCreator ..> CounterOrder : cria
    PhoneOrderCreator ..> PhoneOrder : cria
    OrderService --> OrderCreator
```

### Alternativa descartada

Foi descartada a *Simple Factory*, uma única classe com um `switch` pelo canal. Ela concentraria as regras de todos os canais em um só lugar e exigiria alterar essa classe a cada novo canal, violando o princípio aberto/fechado. Com o Factory Method, um novo canal é adicionado criando um novo criador e um novo produto.

## 3. Abstract Factory

### Problema

O pagamento pode ser feito por diferentes provedores (PagFácil e Banco do Vale). Cada provedor possui seu próprio processador de pagamento, seu próprio formato de comprovante e suas próprias regras de antifraude, e esses objetos só funcionam corretamente em conjunto. É preciso garantir que um pagamento nunca misture, por exemplo, o processador da PagFácil com o comprovante do Banco do Vale.

### Participantes

- Fábrica abstrata: `PaymentProviderFactory` (`payment/interface/payment-provider-factory.interface.ts`).
- Produtos abstratos:
  - `PaymentProcessor` (`payment/interface/payment-processor.interface.ts`);
  - `ReceiptGenerator` (`payment/interface/receipt-generator.interface.ts`);
  - `FraudValidator` (`payment/interface/fraud-validator.interface.ts`).
- Fábricas concretas, cada uma no mesmo arquivo da sua família de produtos:
  - `PagFacilFactory` (`payment/providers/pag-facil.factory.ts`), com `PagFacilPaymentProcessor`, `PagFacilReceiptGenerator` e `PagFacilFraudValidator`;
  - `BancoDoValeFactory` (`payment/providers/banco-do-vale.factory.ts`), com `BancoDoValePaymentProcessor`, `BancoDoValeReceiptGenerator` e `BancoDoValeFraudValidator`.
- `OrderService` (`order/order.service.ts`): cliente. No método `pay()` escolhe a fábrica pelo provedor e usa apenas as interfaces para validar, processar e gerar o comprovante.

### Diagrama

```mermaid
classDiagram
    class PaymentProviderFactory {
        <<interface>>
        +createPaymentProcessor() PaymentProcessor
        +createReceiptGenerator() ReceiptGenerator
        +createFraudValidator() FraudValidator
    }
    class PaymentProcessor {
        <<interface>>
        +process(amount) string
    }
    class ReceiptGenerator {
        <<interface>>
        +generate(order, transactionId) string
    }
    class FraudValidator {
        <<interface>>
        +validate(order) boolean
    }
    class PagFacilFactory
    class BancoDoValeFactory
    class PagFacilPaymentProcessor
    class PagFacilReceiptGenerator
    class PagFacilFraudValidator
    class BancoDoValePaymentProcessor
    class BancoDoValeReceiptGenerator
    class BancoDoValeFraudValidator
    class OrderService

    PaymentProviderFactory <|.. PagFacilFactory
    PaymentProviderFactory <|.. BancoDoValeFactory
    PaymentProcessor <|.. PagFacilPaymentProcessor
    PaymentProcessor <|.. BancoDoValePaymentProcessor
    ReceiptGenerator <|.. PagFacilReceiptGenerator
    ReceiptGenerator <|.. BancoDoValeReceiptGenerator
    FraudValidator <|.. PagFacilFraudValidator
    FraudValidator <|.. BancoDoValeFraudValidator
    PagFacilFactory ..> PagFacilPaymentProcessor : cria
    PagFacilFactory ..> PagFacilReceiptGenerator : cria
    PagFacilFactory ..> PagFacilFraudValidator : cria
    BancoDoValeFactory ..> BancoDoValePaymentProcessor : cria
    BancoDoValeFactory ..> BancoDoValeReceiptGenerator : cria
    BancoDoValeFactory ..> BancoDoValeFraudValidator : cria
    OrderService --> PaymentProviderFactory
```

### Alternativa descartada

Foi descartado o uso de três *Factory Methods* independentes (um para o processador, um para o comprovante e um para o antifraude), escolhidos separadamente pelo provedor. Nesse modelo nada impede a combinação de objetos de provedores diferentes. Com a Abstract Factory, ao escolher a fábrica, toda a família de objetos vem do mesmo provedor, e um novo provedor é adicionado criando uma nova fábrica com seus três produtos.

## Diagrama de classes geral

```mermaid
classDiagram
    class Restaurant {
        +string id
        +string name
        +Menu menu
        +addItem(item)
    }
    class Menu {
        +MenuItem[] items
    }
    class MenuItem {
        +string id
        +string name
        +string description
        +Centavos price
        +MenuItemCategory category
        +number preparationTime
    }
    class Order {
        <<abstract>>
        +string id
        +string restaurantId
        +OrderItem[] items
        +Centavos subtotal
        +Centavos serviceFee
        +Centavos channelFee
        +Centavos total
        +string receipt
    }
    class OrderItem {
        +string menuItemId
        +string name
        +Centavos price
        +number quantity
        +Centavos total
    }
    class AppOrder
    class CounterOrder
    class PhoneOrder
    class OrderCreator {
        <<abstract>>
    }
    class OrderService
    class RestaurantService
    class PlatformConfig
    class PaymentProviderFactory {
        <<interface>>
    }

    Restaurant *-- Menu
    Menu *-- MenuItem
    Order *-- OrderItem
    OrderItem ..> MenuItem
    Order <|-- AppOrder
    Order <|-- CounterOrder
    Order <|-- PhoneOrder
    OrderService --> RestaurantService
    OrderService --> OrderCreator
    OrderService --> PaymentProviderFactory
    OrderService --> PlatformConfig
    OrderCreator --> PlatformConfig
    OrderCreator ..> Order : cria
```
