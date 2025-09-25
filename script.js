    function solicitarTemperatura() {
      let celsiusInput = document.getElementById("celsius").value.trim();

      // Verificar que sea un número
      let celsius = Number(celsiusInput);

      if (isNaN(celsiusInput) || celsiusInput === "" || isNaN(celsius)) {
        alert("Error: Por favor ingresa un valor numérico válido.");
        return;
      }

      // Conversiones
      let fahrenheit = (celsius * 9/5) + 32;
      let kelvin = celsius + 273.15;

      // Mostrar resultados en consola
      console.log(`Fahrenheit: ${fahrenheit.toFixed(2)} °F`);
      console.log(`Kelvin: ${kelvin.toFixed(2)} K`);

      // Mostrar resultados en el DOM
      document.getElementById("resultado").innerText =
        `${celsius} °C equivalen a ${fahrenheit.toFixed(2)} °F y ${kelvin.toFixed(2)} K.`;
    }

    // Asignar el evento al botón
    document.getElementById("convertir").addEventListener("click", solicitarTemperatura);