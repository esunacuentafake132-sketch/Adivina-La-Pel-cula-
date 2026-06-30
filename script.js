let monedas = 0;
let preguntaActual = 0;
let respondida = false;

let aciertos = 0;
let fallos = 0;

const menu = document.getElementById("menu");
const juego = document.getElementById("juego");

const btnJugar = document.getElementById("jugar");
const btnSiguiente = document.getElementById("siguiente");
const btnPista = document.getElementById("pista");

btnJugar.addEventListener("click", () => {
    menu.style.display = "none";
    juego.style.display = "block";
    cargarPregunta();
});

function cargarPregunta() {

    respondida = false;

    const pregunta = preguntas[preguntaActual];

    document.getElementById("frase").textContent = pregunta.frase;
    document.getElementById("numeroPregunta").textContent = preguntaActual + 1;
    document.getElementById("totalPreguntas").textContent = preguntas.length;
    document.getElementById("mensaje").textContent = "";

    const opciones = document.getElementById("opciones");
    opciones.innerHTML = "";

    btnSiguiente.style.display = "none";

    pregunta.opciones.forEach((opcion, indice) => {

        const boton = document.createElement("button");
        boton.textContent = opcion;

        boton.onclick = () => {

            if (respondida) return;

            respondida = true;

            if (indice === pregunta.correcta) {

                boton.style.background = "#2ecc71";
                boton.style.color = "white";

                aciertos++;
                document.getElementById("aciertos").textContent = aciertos;

                monedas += 10;
                document.getElementById("monedas").textContent = monedas;

                document.getElementById("mensaje").textContent =
                "✅ ¡Correcto! +10 monedas";

            } else {

                boton.style.background = "#e74c3c";
                boton.style.color = "white";

                opciones.children[pregunta.correcta].style.background = "#2ecc71";
                opciones.children[pregunta.correcta].style.color = "white";

                fallos++;
                document.getElementById("fallos").textContent = fallos;

                document.getElementById("mensaje").textContent =
                "❌ Incorrecto";

            }

            Array.from(opciones.children).forEach(btn => {
                btn.disabled = true;
            });

            btnSiguiente.style.display = "block";

        };

        opciones.appendChild(boton);

    });

}

btnSiguiente.onclick = () => {

    preguntaActual++;

    if (preguntaActual < preguntas.length) {

        cargarPregunta();

    } else {

        alert(
            "🎉 ¡Felicidades!\n\n" +
            "Aciertos: " + aciertos + "\n" +
            "Fallos: " + fallos + "\n" +
            "Monedas ganadas: " + monedas
        );

        juego.style.display = "none";
        menu.style.display = "block";

        preguntaActual = 0;
        monedas = 0;
        aciertos = 0;
        fallos = 0;

        document.getElementById("monedas").textContent = "0";
        document.getElementById("aciertos").textContent = "0";
        document.getElementById("fallos").textContent = "0";

    }

};

btnPista.onclick = () => {

    if (monedas < 25) {

        alert("❌ Necesitas 25 monedas.");

        return;

    }

    monedas -= 25;

    document.getElementById("monedas").textContent = monedas;

    alert("💡 Pista:\n\n" + preguntas[preguntaActual].pista);

};