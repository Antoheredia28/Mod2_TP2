/* Ejercicio Nro. 11: 
El dueño de una concesionaria desea lanzar una promoción de venta de sus vehículos 0 km. que tiene en 
STOCK. Para ello nos cuenta que tiene tres vehículos disponibles para la venta  
y el precio de los mismos es el siguiente: 
1) Amarok V6 (Oferta: 65.000.000) 
2) TAOS 53.000.000 
3) Polo Nuevo 47.000.000 
El Gerente nos indica se debería realizar una aplicación debe permitir a los interesados (clientes) 
1ro) Selecciona el Vehículo de interés 
2do) Que el cliente pueda ingresar el dinero disponible para la compra del vehículo, sabiendo que el 
dinero a entregar debe ser mayor al 30% del valor del vehículo y menor al importe total del mismo. 
3ro) El Sistema debe calcular la financiación del dinero restante a pagar, sabiendo que la diferencia a 
pagar sería equivalente al valor total del vehículo elegido menos el dinero a entregar; esa diferencia será 
financiada de la siguiente forma: 
12 cuotas - 9.9 % ANUAL 
24 cuotas - 22 % ANUAL 
36 cuotas - 33 % ANUAL */

{
    console.log(`running`)

    let vehiculoElegido = 0;
    vehiculoElegido = Number(prompt(`Indique vehiculo (1- AMAROK V6  2 - TAOS 3- POLO NUEVO)`))

    /*Casos de variables discretas son casos puntuales y precisos 1,2,3  */
    let precioVehiculoElegido = 0;
    let modeloVehiculoElegido =``;



    switch(vehiculoElegido)
    {
        case 1:
            {
                precioVehiculoElegido = 65000000;
                modeloVehiculoElegido= `AMAROK V6`
                break;

            }

        case 2:
            {
                precioVehiculoElegido = 53000000;
                modeloVehiculoElegido = `TAOS`
                break;

            }

            
        case 3:
            {
                precioVehiculoElegido = 47000000;
                modeloVehiculoElegido = `POLO NUEVO`
                break;

            }
        
        default:
            {
                precioVehiculoElegido =0;
                modeloVehiculoElegido = `VEHICULO INEXISTENTE`
                break;

            }


    }
    
    let dineroAEntregar =0;
    
    let entregaMinima =0;

    let saldoAFinanciar = 0;

    let planDeFinanciacion = 0;

    let tasaAnual= 0;

    let valorCuota = 0;



    

    if(precioVehiculoElegido > 0)
    {
        dineroAEntregar = Number(prompt (`Indique el dinero a entregar`))

        entregaMinima = (precioVehiculoElegido * 30)/ 100;

        if((dineroAEntregar >= entregaMinima) && (dineroAEntregar <= precioVehiculoElegido))
        {

            saldoAFinanciar = precioVehiculoElegido - dineroAEntregar

            planDeFinanciacion = Number(prompt(`Elija el Plan 1-12 Cuotas 2- 24 cuotas 3- 36 cuotas`))

            switch(planDeFinanciacion)
            {
                case 1:
                    {
                        tasaAnual = 9.9;
                        
                        valorCuota = (saldoAFinanciar + (saldoAFinanciar * tasaAnual)/100) /12;
                        break;

                    }
                case 2 :
                    {
                        tasaAnual = 22*2;
                        
                        valorCuota = (saldoAFinanciar + (saldoAFinanciar * tasaAnual)/100) /24;
                        break;
                        

                    }
                case 3:
                    {
                        tasaAnual = 33*3;
                        
                        valorCuota = (saldoAFinanciar + (saldoAFinanciar * tasaAnual)/100) /36;
                        break;

                    }
                default:
                    {
                        tasaAnual = 0;
                        break

                    }
            }

            

        }
        else
        {
            console.log(`Sr. Segun politicas comerciales la entrega maxima del vehiculo que Ud. desea es de : ${entregaMinima} y menor a ${precioVehiculoElegido} `);

        }

        

    }
    else
    {
        console.log(`Sr  Por favor ingrese un valor correcto`)
    }

    
console.log (`Vehiculo Elegido ${vehiculoElegido} Precio : ${precioVehiculoElegido} Modelo : ${modeloVehiculoElegido} Entrega : ${dineroAEntregar} Entrega minima : ${entregaMinima} saldo : ${saldoAFinanciar} Tasa : ${tasaAnual} valor de su cuota es : ${valorCuota}`);

}