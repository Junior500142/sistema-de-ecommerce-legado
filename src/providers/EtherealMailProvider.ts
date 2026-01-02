import { IMailProvider, MailMessage } from './IMailProvider';
import { getMailClient } from '../lib/mail';
import nodemailer from 'nodemailer';
import logger from '../lib/logger';

export class EtherealMailProvider implements IMailProvider {
  async sendMail(message: MailMessage): Promise<void> {
    const mailer = await getMailClient();

    const info = await mailer.sendMail({
      from: '"DevStore" <noreply@devstore.com>',
      to: message.to,
      subject: message.subject,
      text: message.text,
      html: message.html,
    });

    logger.info(`Email enviado: ${nodemailer.getTestMessageUrl(info)}`);
  }
}