import { IMailProvider } from '../providers/IMailProvider';

interface OrderNotificationData {
  orderId: number;
  customer: string;
  total: number;
  productsDetails: Array<{ name: string }>;
}

export class NotificationService {
  constructor(private mailProvider: IMailProvider) {}

  async sendOrderConfirmation(data: OrderNotificationData): Promise<void> {
    await this.mailProvider.sendMail({
      to: data.customer,
      subject: `Confirmação do Pedido #${data.orderId}`,
      text: `Olá, seu pedido #${data.orderId} no valor de R$ ${data.total} foi confirmado.`,
      html: `
        <h1>Pedido Confirmado!</h1>
        <p>Olá, seu pedido <b>#${data.orderId}</b> foi processado com sucesso.</p>
        <p>Total: <strong>R$ ${data.total}</strong></p>
        <ul>
          ${data.productsDetails.map(p => `<li>${p.name}</li>`).join('')}
        </ul>
      `,
    });
  }
}