import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';

import { EventsService } from './events.service';
import { EventsController } from './events.controller';
import { Event } from './entities/event.entity';
import { EmailService } from '../../common/utils';
import { Registration } from '../registrations/entities/registration.entity';
import { Ticket } from './entities/ticket.entity';
import { CloudinaryModule } from '../cloudinary/cloudinary.module';
import { EventsControllerV2 } from './v2/events.controller';
import { EventsServiceV2 } from './v2/events.service';

@Module({
  controllers: [EventsController, EventsControllerV2],
  providers: [EventsService, EmailService, EventsServiceV2],
  imports: [
    SequelizeModule.forFeature([Event, Registration, Ticket]),
    CloudinaryModule,
  ],
})
export class EventsModule {}
