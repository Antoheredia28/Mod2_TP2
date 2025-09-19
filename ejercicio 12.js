/*Ejercicio Nro. 12:
Una Frigorífico posee una cinta transportadora y clasificadora de huevos para consumo humano. La cinta 
no tan solo los transporta sino también los clasifica según su peso. es decir, al final de la cinta existe una balanza 
electrónica de alta precisión que evalúa su peso y los clasifica.
a) XL, súper grandes: peso ≥ 73 gramos. 
b) L, grandes: peso ≥ 63 gramos y < 73 gramos. 
c) M, medianos: peso ≥ 53 gramos y < 63 gramos.
Nota: considere como descartados aquellos que no estén dentro del rango de valores aceptables.
Determinar lo siguiente:
1) Cantidad total de Huevos (Todas las categorías)
2) Cantidad total de Huevos XL
3) Cantidad total de Huevos L
4) Cantidad total de Huevos M
5) Cantidad total de Huevos descartados
6) Determinar el % de Huevos XL sobre el Total
7) Determinar el % de Huevos L sobre el Total
8) Determinar el % de Huevos M sobre el Total */

{
    console.log(`Running`)
    

    

    let cantidadXL = 0;
    let cantidadL = 0;
    let cantidadM = 0;
    let cantidadDescartados = 0;
    let total = 0;
    let continuaCargando = "si";

    while (continuaCargando === "si" || continuaCargando === "s") 
    {
        let peso = Number(prompt("Ingrese el peso del huevo (en gramos):"));

        // Clasificación según peso
        cantidadXL = peso >= 73 ? cantidadXL + 1 : cantidadXL;
        cantidadL = peso >= 63 && peso < 73 ? cantidadL + 1 : cantidadL;
        cantidadM = peso >= 53 && peso < 63 ? cantidadM + 1 : cantidadM;
        cantidadDescartados = peso < 53 || peso > 120 ? cantidadDescartados + 1 : cantidadDescartados;

        console.log("Peso leído: " + peso + "g | XL: " + cantidadXL + " | L: " + cantidadL + " | M: " + cantidadM + " | Descartados: " + cantidadDescartados);

        continuaCargando = prompt("¿Desea continuar ingresando pesos? (SI/NO)");
    }

    // Calcular total de huevos válidos (sin descartados)
    total = cantidadXL + cantidadL + cantidadM;

    let porcentajeXL = total !== 0 ? (cantidadXL / total) * 100 : 0;
    let porcentajeL = total !== 0 ? (cantidadL / total) * 100 : 0;
        let porcentajeM = total !== 0 ? (cantidadM / total) * 100 : 0;

    console.log("=== INFORME FINAL ===");
    console.log("Cantidad total de huevos clasificados: " + total);
    console.log("Huevos XL: " + cantidadXL + " (" + porcentajeXL + "%)");
    console.log("Huevos L: " + cantidadL + " (" + porcentajeL + "%)");
    console.log("Huevos M: " + cantidadM + " (" + porcentajeM + "%)");
    console.log("Huevos descartados: " + cantidadDescartados);

}