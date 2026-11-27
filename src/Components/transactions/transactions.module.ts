import { Module } from '@nestjs/common';
import { TransactionsService } from './transactions.service';
import { TransactionsController } from './transactions.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Transaction } from './entities/transaction.entity';
import { Event } from '../events/entities/event.entity';
import { Registration } from '../registrations/entities/registration.entity';
import { EmailService } from '../../common/utils';
import { Ticket } from '../events/entities/ticket.entity';
import { TransactionsControllerV2 } from './v2/transactions.controller';
import { TransactionsServiceV2 } from './v2/transactions.service';

@Module({
  controllers: [TransactionsController, TransactionsControllerV2],
  providers: [TransactionsService, EmailService, TransactionsServiceV2],
  imports: [
    SequelizeModule.forFeature([Transaction, Event, Registration, Ticket]),
  ],
  exports: [TransactionsService, TransactionsServiceV2],
})
export class TransactionsModule {}
