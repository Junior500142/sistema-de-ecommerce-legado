export interface CreateOrderDTO {
  customer: string;
  items: string; 
  total: number;
  status: string;
}

export interface IOrderRepository {
  create(data: CreateOrderDTO): Promise<{ id: number }>;
}