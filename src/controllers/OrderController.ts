import { Request, Response } from 'express';
import { OrderService } from '../services/OrderService';
import { PrismaOrderRepository } from '../repositories/PrismaOrderRepository';
import { NotificationService } from '../services/NotificationService';
import { EtherealMailProvider } from '../providers/EtherealMailProvider';
import { PrismaClient } from '@prisma/client';
import logger from '../lib/logger';

const prisma = new PrismaClient();

export class OrderController {
  async processOrder(req: Request, res: Response) {
    try {
      
      const mailProvider = new EtherealMailProvider();
      const notificationService = new NotificationService(mailProvider);
      const orderRepository = new PrismaOrderRepository();
      const orderService = new OrderService(orderRepository, notificationService, prisma);

      
      const result = await orderService.processOrder(req.body);

      return res.json({
        message: 'Pedido processado com sucesso',
        orderId: result.orderId,
      });
    } catch (error: any) {
      logger.error(`Erro ao processar pedido: ${error.message}`);
      return res.status(500).json({ error: error.message });
    }
  }
}