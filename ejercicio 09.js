/* Ejercicio 09
Una empresa de Peajes del SUR S.A. desea realizar una aplicación que permita cobrar y otorgar los
comprobantes a los clientes que circulan por las autopistas concesionadas por la empresa, para ello se necesita
realizar un programa que el cajero del puesto pueda realizar el cobro y levantado de la barrera.
Los precios establecidos son los siguientes
• CAMION = 22.000,00 PESOS
• CAMIONETA = 12.000,00 PESOS
• AUTOMOVIL = 4.000,00 PESOS
• MOTOS = 1.500,00 PESOS
La aplicación debe permitirle al cajero registrar todas las operaciones y al finalizar su jornada laboral realizar el
cierre donde le deberá mostrar la siguiente información.
• Cantidad de AUTOS
• Total Cobrado de AUTOS
• Cantidad de CAMIONETAS
• Total de CAMIONETAS
• Cantidad de CAMIONES
• Total de CAMIONES
• Cantidad de MOTOS
• Total de MOTOS
• Total GENERAL cobrado.
Compare al final si pasaron más camionetas que autos o fue al revés ¿?. O quizás hayan pasado la misma
cantidad. Compare estas cantidades únicamente entre autos y camionetas.


 */
{
    console.log(`Running`)


   
    let totalCobrado = 0;
    let continua = "S";

// Cantidad por tipo
    let cantAutos = 0;
    let cantCamiones = 0;
    let cantCamionetas = 0;
    let cantMotos = 0;

    while (continua === "S" || continua === "s") {
        let tipoDeVehiculo = Number(prompt("Seleccione el tipo de vehículo a cobrar:\n1 - AUTOMÓVIL\n2 - CAMIÓN\n3 - CAMIONETA\n4 - MOTO"));

        let precioACobrar = 0;
        let vehiculoACobrar = "";

        switch (tipoDeVehiculo) 
        {
            case 1:
                precioACobrar = 4000;
                vehiculoACobrar = "AUTOMÓVIL";
                cantAutos = cantAutos + 1;
                break;
            case 2:
                precioACobrar = 22000;
                vehiculoACobrar = "CAMIÓN";
                cantCamiones = cantCamiones + 1;
                break;
            case 3:
                precioACobrar = 12000;
                vehiculoACobrar = "CAMIONETA";
                cantCamionetas = cantCamionetas + 1;
                break;
            case 4:
                precioACobrar = 1500;
                vehiculoACobrar = "MOTO";
                cantMotos = cantMotos + 1;
                break;
            default:
                vehiculoACobrar = "VEHÍCULO INEXISTENTE";
                precioACobrar = 0;
                console.log("Opción inválida. No se realizó el cobro.");
                break;
        }

    if (precioACobrar > 0) {
        totalCobrado = totalCobrado + precioACobrar;
        console.log("Vehículo: " + vehiculoACobrar + " | Precio cobrado: $" + precioACobrar);
    }

    continua = prompt("¿Desea ingresar otro vehículo? (S/N):");
}

// CIERRE DEL DÍA
console.log("=== CIERRE DE JORNADA ===");
console.log("Cantidad de AUTOMÓVILES: " + cantAutos + " | Total: $" + (cantAutos * 4000));
console.log("Cantidad de CAMIONES: " + cantCamiones + " | Total: $" + (cantCamiones * 22000));
console.log("Cantidad de CAMIONETAS: " + cantCamionetas + " | Total: $" + (cantCamionetas * 12000));
console.log("Cantidad de MOTOS: " + cantMotos + " | Total: $" + (cantMotos * 1500));
console.log("TOTAL GENERAL COBRADO: $" + totalCobrado);

// Comparar autos vs. camionetas
if (cantCamionetas > cantAutos) {
    console.log("Pasaron más CAMIONETAS que AUTOMÓVILES.");
} else if (cantCamionetas < cantAutos) {
    console.log("Pasaron más AUTOMÓVILES que CAMIONETAS.");
} else {
    console.log("Pasaron la MISMA cantidad de CAMIONETAS y AUTOMÓVILES.");
}



}