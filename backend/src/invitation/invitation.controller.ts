import { Body, Controller, Post } from '@nestjs/common';
import { InvitationService } from './invitation.service.js';
import { CreateInvitationDTO } from './dto/create-invitation.dto.js';
import { AllowAnonymous, Roles } from '@thallesp/nestjs-better-auth';
import { RegisterWithInviteDTO } from './dto/register-with-invite.dto.js';

@Controller('invitation')
export class InvitationController {
  constructor(private readonly invitationService: InvitationService) {}

  @Post()
  @Roles(['admin', 'vocal'])
  create(@Body() createInvitationDTO: CreateInvitationDTO) {
    return this.invitationService.create(createInvitationDTO);
  }

  @Post('register')
  @AllowAnonymous()
  register(@Body() registerWithInviteDTO: RegisterWithInviteDTO) {
    return this.invitationService.registerInvite(registerWithInviteDTO);
  }
}
