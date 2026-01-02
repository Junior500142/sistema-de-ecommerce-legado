import { IPaymentMethod, PaymentDetails } from './IPaymentMethod';
import logger from '../lib/logger';

export class CreditCardPayment implements IPaymentMethod {
  async process(paymentDetails: PaymentDetails): Promise<void> {
    if (!paymentDetails.cardNumber || !paymentDetails.cvv) {
      throw new Error('Dados do cartão incompletos');
    }

    logger.info(`Processando cartão final ${paymentDetails.cardNumber.slice(-4)}`);
    
    if (paymentDetails.cvv === '000') {
      throw new Error('Cartão recusado');
    }

   
    logger.info('Pagamento com cartão aprovado');
  }
}