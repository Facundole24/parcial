async function obtenerAnimales() {
    const respuesta = await fetch("http://localhost:3000/animales");
    const data = await respuesta.json();
    console.log("Animales recibidos:", data);
}

obtenerAnimales();
