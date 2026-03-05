export const registerFormaValidates = (input) => {
    const errors = {};

    if(!input.name.trim()) {
        errors.name = "El nombre es requerido";
    } else if(!/^[a-zA-Z\s]+$/.test(input.name.trim())) {
        errors.name = "El nombre solo puede contener letras y espacios";
    }

    if(!input.email.trim()) {
        errors.email = "El email es requerido";
    } else if(!/^\S+@\S+\.\S+$/.test(input.email.trim())) {
        errors.email = "El email no es válido";}
    
    if(!input.birthdate) {
        errors.birthdate = "La fecha de nacimiento es requerida";
    } else {
        const today = new Date();
        const birthDate = new Date(input.birthdate);
        if (birthDate > today) {
            errors.birthdate = "La fecha de nacimiento no puede ser en el futuro";
        }
    }

    if(!input.nDni) {
        errors.nDni = "El DNI es requerido";
    } else if(input.nDni.length < 8 ) {
        errors.nDni = "El DNI debe tener al menos 8 caracteres";
    }

    if(!input.username.trim()) {
        errors.username = "El nombre de usuario es requerido";
    } else if (!/^[a-zA-Z0-9]+$/.test(input.username)) {
        errors.username = "El nombre de usuario solo puede contener letras y números";
    }

    if(!input.password.trim()) {
        errors.password = "La contraseña es requerida";
    } else if(input.password.length < 6) {
        errors.password = "La contraseña debe tener al menos 6 caracteres";
    } else if (!/(?=.*[A-Z])/.test(input.password)) {
        errors.password = "La contraseña debe contener al menos una letra mayúscula";
    } else if (!/(?=.*[a-z])/.test(input.password)) {
        errors.password = "La contraseña debe contener al menos una letra minúscula";
    } else if (!/(?=.*\d)/.test(input.password)) {
        errors.password = "La contraseña debe contener al menos un número";
    }

    return errors;
};

export const loginFormValidates = (input) => {
    const errors = {};

    if(!input.username.trim()) {
        errors.username = "El nombre de usuario es requerido";
    } else if (!/^[a-zA-Z0-9]+$/.test(input.username)) {
        errors.username = "El nombre de usuario solo puede contener letras y números";
    }

    if(!input.password.trim()) {
        errors.password = "La contraseña es requerida";
    } else if(input.password.length < 6) {
        errors.password = "La contraseña debe tener al menos 6 caracteres";
    } else if (!/(?=.*[A-Z])/.test(input.password)) {
        errors.password = "La contraseña debe contener al menos una letra mayúscula";
    } else if (!/(?=.*[a-z])/.test(input.password)) {
        errors.password = "La contraseña debe contener al menos una letra minúscula";
    } else if (!/(?=.*\d)/.test(input.password)) {
        errors.password = "La contraseña debe contener al menos un número";
    }
    
    return errors;
}
