const btnSaludar = document.getElementById('btn_saludar');
const inputNombre = document.getElementById('nombre_usu'); 
const inputEdad = document.getElementById('edad_usu');
const mensajeSaludo = document.getElementById('mensajeSaludo');

 
if (btnSaludar && inputNombre && inputEdad && mensajeSaludo) {

    btnSaludar.addEventListener('click', () => {
        const nombre = inputNombre.value.trim();
        const edad = inputEdad.value.trim();

        
        if (!nombre) {

            mensajeSaludo.textContent = 'Por favor, completa todos los campos.';
            mensajeSaludo.style.color = 'red';

        } else if (!isNaN(nombre)) {

            mensajeSaludo.textContent = 'El nombre no puede ser un número.';
            mensajeSaludo.style.color = 'red';

        } else if (isNaN(edad)) {

            mensajeSaludo.textContent = 'La edad debe ser un número.';
            mensajeSaludo.style.color = 'red';

        } else {

            mensajeSaludo.textContent = `¡Hola, ${nombre}! Bienvenido.`;
            mensajeSaludo.style.color = 'green';
            console.log((nombre) + " Tiene " + (edad));

            
        }
    });
}

/*Boton de cambio de colores*/ 

const color_fondo= document.getElementById('btn_color_back');

if(color_fondo){
    color_fondo.addEventListener('click',  () => { 
    const colorActual= document.body.style.backgroundColor;

        if (colorActual === 'white') {
            document.body.style.backgroundColor = 'red';
        } else if (colorActual === 'red') {
            document.body.style.backgroundColor = 'yellow';
        } else if (colorActual === 'yellow') {
            document.body.style.backgroundColor = 'rgb(34, 34, 34)'; 
        } else {
           
            document.body.style.backgroundColor = 'white';
        }
    });
}

