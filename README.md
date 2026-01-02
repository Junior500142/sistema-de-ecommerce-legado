# E-commerce - Refatoração SOLID

Projeto refatorado aplicando os princípios SOLID em um sistema de e-commerce legado.

##  Problemas Encontrados no Código Original

### 1. **God Class** (Violação do SRP)
O `OrderController` fazia tudo: validação, cálculo de frete, pagamento, banco de dados e envio de email.

### 2. **If/Else para Pagamentos** (Violação do OCP)
Para adicionar novo pagamento (PIX, Boleto), era necessário modificar o código existente.

### 3. **If/Else para Tipos de Produto** (Violação do LSP)
Produtos físicos e digitais eram diferenciados por `if (type === 'physical')`.

### 4. **Dependências Concretas** (Violação do DIP)
O Controller importava diretamente `PrismaClient` e `nodemailer`.

---

##  Soluções Implementadas

### 1. **Separação de Responsabilidades (SRP)**
- `Controller` → apenas HTTP
- `Service` → lógica de negócio
- `Repository` → banco de dados
- `Provider` → ferramentas externas (email)

### 2. **Strategy Pattern para Pagamentos (OCP)**
```typescript
interface IPaymentMethod {
  process(paymentDetails): Promise<void>;
}

class CreditCardPayment implements IPaymentMethod { ... }
class PixPayment implements IPaymentMethod { ... }
```

### 3. **Polimorfismo para Produtos (LSP)**
```typescript
interface IProduct {
  calculateFreight(): number;
}

class PhysicalProduct implements IProduct {
  calculateFreight() { return 10; }
}

class DigitalProduct implements IProduct {
  calculateFreight() { return 0; }
}
```

### 4. **Inversão de Dependências (DIP)**
```typescript
constructor(
  private orderRepository: IOrderRepository,
  private notificationService: NotificationService
) {}
```

---

##  Estrutura Final
```
src/
├── controllers/        # HTTP apenas
├── services/          # Lógica de negócio
├── repositories/      # Acesso ao banco
├── providers/         # Email
├── payments/          # Estratégias de pagamento
└── domain/            # Entidades e regras
```

---

##  Como Rodar
```bash
npm install
npm run prisma:migrate
npm run prisma:seed
npm run dev
```

## 🧪 Testar

**Livro Físico (com frete):**
```bash
curl -X POST http://localhost:3000/orders \
  -H "Content-Type: application/json" \
  -d '{"customer": "test@email.com", "items": [{"productId": 1, "quantity": 1}], "paymentMethod": "credit_card", "paymentDetails": {"cardNumber": "1234567812345678", "cvv": "123"}}'
```

**E-book (sem frete):**
```bash
curl -X POST http://localhost:3000/orders \
  -H "Content-Type: application/json" \
  -d '{"customer": "test@email.com", "items": [{"productId": 2, "quantity": 1}], "paymentMethod": "pix", "paymentDetails": {"pixKey": "test@pix.com"}}'
```

---

##  Benefícios da Refatoração

 Manutenção: Cada classe tem uma responsabilidade clara  
 Extensibilidade: Adicionar novos pagamentos/produtos sem modificar código existente  
 Testabilidade: Dependências podem ser mockadas facilmente  
 Desacoplamento: Trocar banco/email sem impactar outras camadas

---

# Autor

Elias Júnior - 202426610011
Guilherme Machado - 202426610008