var intentos = 3;
        function    probando(ecua)
            {
                var valor = document.getElementById(ecua).value;
                var valorV = document.getElementById("span"+ecua).innerHTML;
                //alert(valorV)
            if( document.getElementById("check"+ecua).checked)
            {
                if (ecua == "ecua3")
                {
                    alert("Correcta")
                    document.getElementById("div"+ecua).style.backgroundColor= "green";
                    document.getElementById("false"+ecua).innerHTML = "Correcto!";
                     
                }
            }
            else if (intentos > 0 && valor === valorV )
            {
                alert("Correcto");
                document.getElementById("div"+ecua).style.backgroundColor= "green";
                document.getElementById("false"+ecua).innerHTML = "Correcto!";
            }
            else if (valor == 25 || valor == 43 || valor == 35 || valor == 67 )
            {
                window.location.href = "https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1"
            }
            else if (intentos > 1)
            {
                intentos = intentos - 1;
                alert("Incorrecto, te quedan "+intentos+" intentos");
            }
            else 
            {
                alert("ya no se quedan intentos")
                
                document.getElementById(ecua).style.backgroundColor= "red";
            }
            }

//https://www.youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ&start_radio=1