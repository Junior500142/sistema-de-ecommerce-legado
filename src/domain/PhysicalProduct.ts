import { IProduct } from './IProduct';

export class PhysicalProduct implements IProduct {
  id: number;
  name: string;
  price: number;
  type: string;
  weight?: number;
  dimensions?: string;

  constructor(id: number, name: string, price: number, weight?: number, dimensions?: string) {
    this.id = id;
    this.name = name;
    this.price = price;
    this.type = 'physical';
    this.weight = weight;
    this.dimensions = dimensions;
  }

  calculateFreight(): number {
    
    return 10; 
  }
}