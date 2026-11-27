import { Module } from '@nestjs/common';

import { RegistrationsService } from './registrations.service';
import { RegistrationsController } from './registrations.controller';
import { SequelizeModule } from '@nestjs/sequelize';
import { Registration } from './entities/registration.entity';
import { TransactionsModule } from '../transactions/transactions.module';
import { Event } from '../events/entities/event.entity';
import { Transaction } from '../transactions/entities/transaction.entity';
import { EmailService } from '../../common/utils';
import { Ticket } from '../events/entities/ticket.entity';
import { RegistrationsControllerV2 } from './v2/registrations.controller';
import { RegistrationsServiceV2 } from './v2/registrations.service';

@Module({
  controllers: [RegistrationsController, RegistrationsControllerV2],
  providers: [RegistrationsService, EmailService, RegistrationsServiceV2],
  imports: [
    SequelizeModule.forFeature([Registration, Event, Transaction, Ticket]),
    TransactionsModule,
  ],
})
export class RegistrationsModule {}
