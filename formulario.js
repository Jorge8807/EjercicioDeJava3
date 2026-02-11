function evaluar(){
    const nombre = document.getElementById("cajaNombre").value.trim();
    const genero = document.getElementById("cajaGenero").value.trim().toLowerCase();
    const edad = Number(document.getElementById("cajaEdad").value);

    /*
    if(condicion){
        Instrucciones de codigo en caso que sea verdadera la condicion
    }
    else{
        Instrucciones de codigo en caso que sea falso
    }
    */

    if(nombre === "" || genero === "" || Number.isNaN(edad) || edad < 0){
        alert("Completa nombre, genero y edad con datos validos.");
        document.getElementById("area").value = "Completa nombre, genero y edad con datos validos.";
    }
    else{
        let categoria = "";

        if(edad < 11){
            categoria = "niño";
        }
        else if(edad >= 12 && edad <= 18){
            categoria = "adolescente";
        }
        else if(edad > 18 && edad <= 59){
            categoria = "adulto";
        }
        else if(edad > 59){
            categoria = "adulto mayor";
        }
        else{
            categoria = "no hay categoria definida para los 11 años";
        }

        const mensaje = "Nombre: " + nombre + ", genero: " + genero + ", categoria: " + categoria + ".";
        alert(mensaje);
        document.getElementById("area").value = mensaje;
    }
}

//Crear un variable en javascript que represente al boton.
var btnEvaluar = document.getElementById("btnEvaluar");
//Relacionar a travert de un evento clik el boton con la funcion.
btnEvaluar.addEventListener("click", evaluar);
