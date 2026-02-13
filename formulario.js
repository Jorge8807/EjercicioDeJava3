function evaluar(){
    const nombre = document.getElementById("cajaNombre").value.trim();
    const genero = document.getElementById("cajaGenero").value.trim().toLowerCase();
    const edadInfo = parsearNumero(document.getElementById("cajaEdad").value, { entero: true, min: 0 });

    /*
    if(condición){
        Instrucciones de código en caso que sea verdadera la condición
    }
    else{
        Instrucciones de código en caso que sea falso
    }
    */

    if(nombre === "" || genero === "" || !edadInfo.esValido){
        alert("Completa nombre, género y edad con datos válidos.");
        document.getElementById("area").value = "Completa nombre, género y edad con datos válidos.";
    }
    else{
        const edad = edadInfo.valor;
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
            categoria = "no hay categoría definida para los 11 años";
        }

        const mensaje = "Nombre: " + nombre + ", género: " + genero + ", categoría: " + categoria + ".";
        alert(mensaje);
        document.getElementById("area").value = mensaje;
    }
}

// Crear una variable en JavaScript que represente al botón.
const btnEvaluar = document.getElementById("btnEvaluar");
// Relacionar a través de un evento click el botón con la función.
btnEvaluar.addEventListener("click", evaluar);

function parsearNumero(entrada, opciones = {}){
    const texto = String(entrada).trim().replace(",", ".");
    const valor = Number(texto);
    const entero = opciones.entero === true;
    const min = opciones.min ?? -Infinity;
    const max = opciones.max ?? Infinity;

    if(texto === "" || Number.isNaN(valor)){
        return { esValido: false, valor: null };
    }

    if(entero && !Number.isInteger(valor)){
        return { esValido: false, valor: null };
    }

    if(valor < min || valor > max){
        return { esValido: false, valor: null };
    }

    return { esValido: true, valor };
}

function evaluarNota(nota){
    const numero = parsearNumero(nota);

    if(!numero.esValido){
        return "nota inválida";
    }

    const valor = numero.valor;

    if(valor > 6){
        return "aprobado";
    }

    if(valor < 6){
        return "reprobado";
    }

    return "nota límite (6)";
}

function identificarSigno(numero){
    const numeroInfo = parsearNumero(numero);

    if(!numeroInfo.esValido){
        return "número inválido";
    }

    const valor = numeroInfo.valor;

    if(valor > 0){
        return "positivo";
    }

    if(valor < 0){
        return "negativo";
    }

    return "cero";
}

function obtenerDiaSemana(numero){
    const numeroDia = parsearNumero(numero, { entero: true, min: 1, max: 7 });

    if(!numeroDia.esValido){
        return "día inválido";
    }

    switch(numeroDia.valor){
        case 1:
            return "lunes";
        case 2:
            return "martes";
        case 3:
            return "miércoles";
        case 4:
            return "jueves";
        case 5:
            return "viernes";
        case 6:
            return "sábado";
        case 7:
            return "domingo";
        default:
            return "día inválido";
    }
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

function ejecutarIdentificarSigno(){
    const numero = document.getElementById("cajaNumero").value;
    const resultado = identificarSigno(numero);
    const areaSigno = document.getElementById("areaSigno");
    areaSigno.value = resultado;

    areaSigno.classList.remove("estado-positivo", "estado-negativo", "estado-cero", "estado-invalido");

    if(resultado === "positivo"){
        areaSigno.classList.add("estado-positivo");
    }
    else if(resultado === "negativo"){
        areaSigno.classList.add("estado-negativo");
    }
    else if(resultado === "cero"){
        areaSigno.classList.add("estado-cero");
    }
    else{
        areaSigno.classList.add("estado-invalido");
    }
}

function ejecutarObtenerDiaSemana(){
    const numeroDia = document.getElementById("cajaDia").value;
    const resultado = obtenerDiaSemana(numeroDia);
    const areaDia = document.getElementById("areaDia");
    areaDia.value = resultado;

    areaDia.classList.remove("estado-semana", "estado-fin-semana", "estado-invalido");

    if(resultado === "sábado" || resultado === "domingo"){
        areaDia.classList.add("estado-fin-semana");
    }
    else if(resultado === "día inválido"){
        areaDia.classList.add("estado-invalido");
    }
    else{
        areaDia.classList.add("estado-semana");
    }
}

const btnEvaluarNota = document.getElementById("btnEvaluarNota");
btnEvaluarNota.addEventListener("click", ejecutarEvaluarNota);

const btnEvaluarSigno = document.getElementById("btnEvaluarSigno");
btnEvaluarSigno.addEventListener("click", ejecutarIdentificarSigno);

const btnEvaluarDia = document.getElementById("btnEvaluarDia");
btnEvaluarDia.addEventListener("click", ejecutarObtenerDiaSemana);

const cajaNombre = document.getElementById("cajaNombre");
const cajaGenero = document.getElementById("cajaGenero");
const cajaEdad = document.getElementById("cajaEdad");
const cajaNota = document.getElementById("cajaNota");
const cajaNumero = document.getElementById("cajaNumero");
const cajaDia = document.getElementById("cajaDia");
const area = document.getElementById("area");
const areaNota = document.getElementById("areaNota");
const areaSigno = document.getElementById("areaSigno");
const areaDia = document.getElementById("areaDia");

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

function limpiarResultadoSigno(){
    if(cajaNumero.value.trim() === ""){
        areaSigno.value = "";
        areaSigno.classList.remove("estado-positivo", "estado-negativo", "estado-cero", "estado-invalido");
    }
}

function limpiarResultadoDia(){
    if(cajaDia.value.trim() === ""){
        areaDia.value = "";
        areaDia.classList.remove("estado-semana", "estado-fin-semana", "estado-invalido");
    }
}

cajaNombre.addEventListener("input", limpiarResultadoFormulario);
cajaGenero.addEventListener("change", limpiarResultadoFormulario);
cajaEdad.addEventListener("input", limpiarResultadoFormulario);
cajaNota.addEventListener("input", limpiarResultadoNota);
cajaNumero.addEventListener("input", limpiarResultadoSigno);
cajaDia.addEventListener("input", limpiarResultadoDia);
