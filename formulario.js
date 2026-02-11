function evaluar(){
    const nombre = document.getElementById("cajaNombre").value.trim();
    const género = document.getElementById("cajaGenero").value.trim().toLowerCase();
    const edad = Number(document.getElementById("cajaEdad").value);

    /*
    if(condición){
        Instrucciones de código en caso que sea verdadera la condición
    }
    else{
        Instrucciones de código en caso que sea falso
    }
    */

    if(nombre === "" || género === "" || Number.isNaN(edad) || edad < 0){
        alert("Completa nombre, género y edad con datos válidos.");
        document.getElementById("area").value = "Completa nombre, género y edad con datos válidos.";
    }
    else{
        let categoría = "";

        if(edad < 11){
            categoría = "niño";
        }
        else if(edad >= 12 && edad <= 18){
            categoría = "adolescente";
        }
        else if(edad > 18 && edad <= 59){
            categoría = "adulto";
        }
        else if(edad > 59){
            categoría = "adulto mayor";
        }
        else{
            categoría = "no hay categoría definida para los 11 años";
        }

        const mensaje = "Nombre: " + nombre + ", género: " + género + ", categoría: " + categoría + ".";
        alert(mensaje);
        document.getElementById("area").value = mensaje;
    }
}

// Crear una variable en JavaScript que represente al botón.
const btnEvaluar = document.getElementById("btnEvaluar");
// Relacionar a través de un evento click el botón con la función.
btnEvaluar.addEventListener("click", evaluar);

function evaluarNota(nota){
    const texto = String(nota).trim().replace(",", ".");
    const valor = Number(texto);

    if(texto === "" || Number.isNaN(valor)){
        return "nota inválida";
    }

    if(valor > 6){
        return "aprobado";
    }

    if(valor < 6){
        return "reprobado";
    }

    return "nota límite (6)";
}

function ejecutarEvaluarNota(){
    const nota = document.getElementById("cajaNota").value;
    const resultado = evaluarNota(nota);
    const areaNota = document.getElementById("areaNota");
    areaNota.value = resultado;

    areaNota.classList.remove("estado-aprobado", "estado-reprobado", "estado-limite", "estado-invalida");

    if(resultado === "aprobado"){
        areaNota.classList.add("estado-aprobado");
    }
    else if(resultado === "reprobado"){
        areaNota.classList.add("estado-reprobado");
    }
    else if(resultado === "nota límite (6)"){
        areaNota.classList.add("estado-limite");
    }
    else{
        areaNota.classList.add("estado-invalida");
    }
}

const btnEvaluarNota = document.getElementById("btnEvaluarNota");
btnEvaluarNota.addEventListener("click", ejecutarEvaluarNota);

const cajaNombre = document.getElementById("cajaNombre");
const cajaGenero = document.getElementById("cajaGenero");
const cajaEdad = document.getElementById("cajaEdad");
const cajaNota = document.getElementById("cajaNota");
const area = document.getElementById("area");
const areaNota = document.getElementById("areaNota");

function limpiarResultadoFormulario(){
    if(cajaNombre.value.trim() === "" || cajaGenero.value.trim() === "" || cajaEdad.value.trim() === ""){
        area.value = "";
    }
}

function limpiarResultadoNota(){
    if(cajaNota.value.trim() === ""){
        areaNota.value = "";
        areaNota.classList.remove("estado-aprobado", "estado-reprobado", "estado-limite", "estado-invalida");
    }
}

cajaNombre.addEventListener("input", limpiarResultadoFormulario);
cajaGenero.addEventListener("change", limpiarResultadoFormulario);
cajaEdad.addEventListener("input", limpiarResultadoFormulario);
cajaNota.addEventListener("input", limpiarResultadoNota);
