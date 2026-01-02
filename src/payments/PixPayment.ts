import { IPaymentMethod, PaymentDetails } from './IPaymentMethod';
import logger from '../lib/logger';

export class PixPayment implements IPaymentMethod {
  async process(paymentDetails: PaymentDetails): Promise<void> {
    if (!paymentDetails.pixKey) {
      throw new Error('Chave PIX não informada');
    }

    logger.info(`Processando pagamento PIX para chave: ${paymentDetails.pixKey}`);
    
    logger.info('Pagamento PIX processado com sucesso');
  }
}