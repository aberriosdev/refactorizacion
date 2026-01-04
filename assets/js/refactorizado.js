const usuario = {
    nombre: 'Ana',
    edad: 24,
    ciudad: 'Barcelona'
};

const crearMensajePresentacion = ({ nombre, edad, ciudad }) => {
    return `Hola, mi nombre es ${nombre}, tengo ${edad} años y vivo en la ciudad de ${ciudad}.`;
};

const mensajeDeBienvenida = crearMensajePresentacion(usuario);
console.log(mensajeDeBienvenida);
