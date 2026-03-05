
// Patrones de diseño
// DTO (Data Transfer Object) para el registro de usuarios
export interface RegisterUserDTO {
    
	name: string;
	email: string;
	birthdate: Date;
	nDni: number;
	username: string;
	password: string;
	
}

export interface LoginUserDTO {
    username: string;
    password: string;
}

export interface UserResponseDTO{
	name: string;
	email: string;

}