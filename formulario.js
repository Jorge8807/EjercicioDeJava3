function evaluar(){
    const nombre = document.getElementById("cajaNombre").value.trim();
    const genero = document.getElementById("cajaGenero").value.trim().toLowerCase();
    const edad = Number(document.getElementById("cajaEdad").value);

    /*
    if(condicion){
        Instrucciones de código en caso que sea verdadera la condición
    }
    else{
        Instrucciones de código en caso que sea falso
    }
    */

    if(nombre === "" || genero === "" || Number.isNaN(edad) || edad < 0){
        alert("Completa todos los campos con datos validos.");
        document.getElementById("area").value = "Completa todos los campos con datos validos.";
    }
    else if(genero === "masculino"){
        alert("La persona " + nombre + " es de genero masculino y su edad es " + edad);
        document.getElementById("area").value = "El formulario de la persona " + nombre + " es de genero masculino y su edad es " + edad;
    }
    else if(genero === "femenino"){
        alert("La persona " + nombre + " es de genero femenino y su edad es " + edad);
        document.getElementById("area").value = "La persona " + nombre + " es de genero femenino y su edad es " + edad;
    }
    else{
        alert("Genero no valido. Escribe masculino o femenino.");
        document.getElementById("area").value = "Genero no valido. Escribe masculino o femenino.";
    }

}

//Crear un variable en javascript que represente al botón.
var btnEvaluar=document.getElementById("btnEvaluar");
//Relacionar a atraved de un evento clik el botón con la function.
btnEvaluar.addEventListener("click", evaluar);
git