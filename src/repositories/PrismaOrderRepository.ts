import { PrismaClient } from '@prisma/client';
import { IOrderRepository, CreateOrderDTO } from './IOrderRepository';

export class PrismaOrderRepository implements IOrderRepository {
  private prisma: PrismaClient;

  constructor() {
    this.prisma = new PrismaClient();
  }

  async create(data: CreateOrderDTO): Promise<{ id: number }> {
    const order = await this.prisma.order.create({
      data: {
        customer: data.customer,
        items: data.items,
        total: data.total,
        status: data.status,
      },
    });

    return { id: order.id };
  }
}