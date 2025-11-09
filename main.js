console.log("Bienvenido a la calculadora de vigas simplemente apoyadas")

function momentoMaximo(q, L) {
    return (q * L * L) / 8;
}

function momentoEnX(q, L, x) {
    return (q * x / 2) * (L - x);
}

let continuar;

do {
    let respuesta = prompt("¿Desea calcular el momento de una viga con carga repartida?");

    if (respuesta.toLowerCase() === "si") {

        let q = Number(prompt("Ingrese la carga distribuida (q) en kN/m:"));
        let L = Number(prompt("Ingrese la longitud de la viga (L) en metros:"));

        let Mmax = momentoMaximo(q, L);
        alert("El momento máximo es ${Mmax.toFixed(2)} kN·m, y se ubica en el centro de la viga).");

        let verMomentos = prompt("¿Desea calcular el momento en distintos puntos de la viga?");

        if (verMomentos.toLowerCase() === "si") {
            alert("Se mostrarán los momentos cada metro a lo largo de la viga:");
            for (let x = 0; x <= L; x++) {
                let Mx = momentoEnX(q, L, x);
                alert("x = ${x} m  →  M = ${Mx.toFixed(2)} kN·m"); 
            }
        }
    }
    else {
        alert("No se puede utilizar esta calculadora para ese tipo de viga.");
    }

    continuar = prompt("¿Desea realizar otro cálculo?");
}

while (continuar.toLowerCase() === "si");

console.log("Programa finalizado. Gracias por usar la calculadora.");

//¿se puede hacer que los resultados del metro a metro me lo grafique?
// ¿Si en lugar de la carga o la longitud pongo una letra, el programa continua, como puedo hacer que pare y me de un error?. Se que puedo hacerlo con un if, pero, ¿existe algo que me salve ese quilombo de corchetes?