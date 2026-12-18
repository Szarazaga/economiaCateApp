import { IsEmail, IsHexadecimal, IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";

export class RegisterWithInviteDTO {

    @IsNotEmpty()
    @IsString()
    @IsHexadecimal()
    token: string;

    @IsNotEmpty()
    @IsString()
    @MinLength(2)
    @MaxLength(100)
    name: string;

    @IsNotEmpty()
    @IsEmail()
    @MaxLength(255)
    email: string;

    @IsNotEmpty()
    @MinLength(8, { message: 'La contraseña debe tener al menos 8 caracteres' })
    @MaxLength(128, { message: 'La contraseña no puede tener más de 128 caracteres' })
    password: string;
};