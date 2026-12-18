import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateInvitationDTO } from './dto/create-invitation.dto.js';
import { InvitationRole } from './enums/invitation-role.enum.js';
import { createHash, randomBytes } from 'node:crypto';
import { RegisterWithInviteDTO } from './dto/register-with-invite.dto.js';
import { AuthService } from '@thallesp/nestjs-better-auth';

@Injectable()
export class InvitationService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly auth: AuthService,
    ){}

    //hash token
    private hashToken(token: string): string {
        return createHash('sha256').update(token).digest('hex');
    };

    async create(dto: CreateInvitationDTO){

        //generate token
        const token = randomBytes(32).toString('hex');
        
        const hashedToken = this.hashToken(token);

        const role = dto.rol ?? InvitationRole.delegado;

        const expiresAt = dto.expiresAt ?? new Date( Date.now() + 48 * 60 * 60 * 1000); //48hs in ms

        const data = await this.prisma.invitation.create({
            data: {
                token: hashedToken,
                role,
                expiresAt,
            },
        });

        //generate link
        
        const frontendUrl = process.env.FRONTEND_URL ?? 'http://localhost:5173';
        
        const inviteLink = `${frontendUrl}/crear-cuenta?token=${token}`;
        
        return {
            inviteLink,
            expiresAt: data.expiresAt,
            role: data.role,
            message: 'Link creado exitosamente',
        };
        
    }

    async registerInvite(dto: RegisterWithInviteDTO){

        //hash token
        const hashedToken = this.hashToken(dto.token);

        //validate token
        const invitation = await this.prisma.invitation.findUnique({
            where: {  token: hashedToken },
        });

        if (!invitation){
            throw new NotFoundException('El link de invitación no existe')
        }

        if (invitation.usedAt){
            throw new BadRequestException('Este link de invitación ya ha sido utilizado')
        }

        if (invitation.expiresAt < new Date()){
            throw new BadRequestException('Este link de invitación ha expirado')
        }

        // better auth sign up integration 
        const result = await this.auth.api.signUpEmail({
            
            headers: new Headers({
                'x-invite-flow': process.env.INVITE_INTERNAL_SECRET ?? '',
            }),
            body: {
                email: dto.email,
                password: dto.password,
                name: dto.name,
            }
        })

        // assing user role and make token invalid 
        await this.prisma.$transaction([
            this.prisma.user.update({
                where: { id: result.user.id },
                data: { role: invitation.role },
            }),
            this.prisma.invitation.update({
                where: { token: hashedToken},
                data: { usedAt: new Date() },
            }),
        ]);

        return {
            user: result.user,
            message: 'Cuenta creada exitosamente'
        }

    }

}
