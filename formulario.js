function evaluar(){
    nombre=document.getElementById("cajaNombre").value;
    genero=document.getElementById("cajaGenero").value;
    edad=document.getElementById("cajaEdad").value;

    /*
    if(condicion){
        Instrucciones de código en caso que sea verdadera la condición
    }
    else{
        Instrucciones de código en caso que sea falso
    }
    */

    if(genero=="masculino"){
        alert("El formulario de la persona "+nombre+"es de genero masculino");
        document.getElementById("area").value="El formulario de la persona "+nombre+"es de genero masculino";
    }
    else{
        alert("La edad de la persona de genero femenino es "+edad);
        document.getElementById("area").value="La edad de la persona de genero femenino es "+edad;
    }

}

//Crear un variable en javascript que represente al botón.
var btnEvaluar=document.getElementById("btnEvaluar");
//Relacionar a atraved de un evento clik el botón con la function.
btnEvaluar.addEventListener("click", evaluar);
