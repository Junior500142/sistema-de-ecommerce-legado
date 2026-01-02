import { IOrderRepository } from '../repositories/IOrderRepository';
import { NotificationService } from './NotificationService';
import { ProductFactory } from '../domain/ProductFactory';
import { PaymentMethodFactory } from '../payments/PaymentMethodFactory';
import { PrismaClient } from '@prisma/client';
import logger from '../lib/logger';

interface ProcessOrderInput {
  customer: string;
  items: Array<{ productId: number; quantity: number }>;
  paymentMethod: string;
  paymentDetails: any;
}

export class OrderService {
  constructor(
    private orderRepository: IOrderRepository,
    private notificationService: NotificationService,
    private prisma: PrismaClient
  ) {}

  async processOrder(input: ProcessOrderInput) {
 
    if (!input.items || input.items.length === 0) {
      logger.error('Tentativa de pedido sem itens');
      throw new Error('Carrinho vazio');
    }

    let totalAmount = 0;
    let productsDetails = [];

    for (const item of input.items) {
      const productData = await this.prisma.product.findUnique({
        where: { id: item.productId },
      });

      if (!productData) {
        throw new Error(`Produto ${item.productId} não encontrado`);
      }

      const product = ProductFactory.create(productData);

     
      totalAmount += product.price * item.quantity;
      totalAmount += product.calculateFreight(); 

      productsDetails.push({
        ...productData,
        quantity: item.quantity,
      });
    }

   
    const paymentMethod = PaymentMethodFactory.create(input.paymentMethod);
    await paymentMethod.process(input.paymentDetails);

  
    const order = await this.orderRepository.create({
      customer: input.customer,
      items: JSON.stringify(productsDetails),
      total: totalAmount,
      status: 'confirmed',
    });

    
    await this.notificationService.sendOrderConfirmation({
      orderId: order.id,
      customer: input.customer,
      total: totalAmount,
      productsDetails: productsDetails.map(p => ({ name: p.name })),
    });

   
    logger.info(`Pedido ${order.id} processado com sucesso`);
    
    return {
      orderId: order.id,
      total: totalAmount,
    };
  }
}