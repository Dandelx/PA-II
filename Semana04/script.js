let curso="Programacion Aplicada II";
        let periodo="2026-2";
        var anio=2026;
        const universidad="UNC";
        console.log(curso);
        console.log(periodo);
        console.log(anio);
        console.log(universidad);

        periodo="2027-1";
        console.log(periodo);
        console.log(typeof curso);
        console.log(typeof periodo);
        console.log(typeof anio);

        /*let nombre = "Elvia";
        let apellido = "Collantes";
        let edad = 20;
        let tieneMascota = true;

        console.log(typeof nombre);
        console.log(typeof apellido);
        console.log(typeof edad);
        console.log(typeof tieneMascota);*/

        /*let numero1=10;
        let numero2=20;
        let suma=numero1+numero2;
        console.log(suma);
        console.log(numero1+periodo);//Número y string y coloco +(concatena)

        let nombre=prompt("Ingrese su nombre");
        console.log(nombre);*/

        /*let nombre = prompt("ingrese su nombre");
        console.log(nombre);

        let edad = prompt("ingrese su edad");
        console.log(edad);
        let edad2 = parseInt(edad,10);
        alert("hola "+nombre +" tu edad en 5 anios sera "+ (edad2+5))*/


        /*function SerieFavorita(nombre, apellido, SerieFavorita){
            alert("Hola "+nombre+" "+apellido+", tu serie favorita es "+SerieFavorita);
        }
        SerieFavorita("Elvia", "Collantes", "Los juegos del Hambre");*/


        /*function largo(nombre) {
        return nombre.length;
        }

        let texto = prompt("Ingrese su nombre:");
        let resultado = largo(texto);
        console.log("Largo:", resultado);*/

        /*let numero=5;
        function SumarEdades(edad) {
            let nuevaEdad=edad+numero;
            console.log("Nueva edad: "+nuevaEdad+"anos");
        }
        sumarEdades(20);
        console.log(numero);*/

        /*let nombre="Elvia";
        function saludar(parametro) {
            let nombre=prompt("Ingrese su nombre");
            console.log("Hola, " + nombre);
        }
        saludar(nombre);
        console.log(nombre);*/

        const IGV = 0.18;
        let venta = 0; 

        function totalPrecio(monto) {
        venta = monto + monto * IGV;
        return venta;
        }

        let montoProducto = parseFloat(prompt("Ingrese el monto del producto:"));
        let totalPagar = totalPrecio(montoProducto);

        console.log("Total con IGV:", totalPagar);
        console.log("Venta global:", venta);
