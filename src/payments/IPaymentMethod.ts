export interface PaymentDetails {
  cardNumber?: string;
  cvv?: string;
  pixKey?: string;
}

export interface IPaymentMethod {
  process(paymentDetails: PaymentDetails): Promise<void>;
}