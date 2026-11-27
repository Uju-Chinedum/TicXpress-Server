import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Req,
} from '@nestjs/common';

import { RegistrationsServiceV2 } from './registrations.service';
import { CreateRegistrationDto } from '../dto/create-registration.dto';

@Controller({ path: 'registrations', version: '2' })
export class RegistrationsControllerV2 {
  constructor(private readonly registrationsService: RegistrationsServiceV2) {}

  @Post()
  create(@Body() createRegistrationDto: CreateRegistrationDto, @Req() req) {
    return this.registrationsService.create(createRegistrationDto, req);
  }
}
