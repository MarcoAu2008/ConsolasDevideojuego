

const consolas = {
    xbox: {
        nombre: "Xbox",
        logo: "Xbox_logo.jpg",
        desc: "La consola de Microsoft, enfocada en juego en línea y en el servicio Game Pass.",
        datos: [
            "Empresa: Microsoft",
            "Primera consola: 2001",
            "Modelos actuales: Xbox Series X y Series S (2020)",
            "Juegos conocidos: Halo, Forza, Gears of War"
        ]
    },
    playstation: {
        nombre: "PlayStation",
        logo: "Playstation_logo.png",
        desc: "La consola de Sony, conocida por sus exclusivos con historias muy cuidadas.",
        datos: [
            "Empresa: Sony",
            "Primera consola: 1994",
            "Modelo actual: PlayStation 5 (2020)",
            "Juegos conocidos: God of War, The Last of Us, Marvel's Spider-Man"
        ]
    },
    nintendo: {
        nombre: "Nintendo",
        logo: "nintendo_logo.png",
        desc: "La compañía japonesa que se distingue por consolas híbridas y juegos para toda la familia.",
        datos: [
            "Empresa: Nintendo (Japón)",
            "Modelos actuales: Switch (2017) y Switch 2 (2025)",
            "Juegos conocidos: Mario, Zelda, Pokémon"
        ]
    }
};

const overlay = document.getElementById("overlay");
const cerrar = document.getElementById("cerrar");
const titulo = document.getElementById("modal-titulo");
const desc = document.getElementById("modal-desc");
const datos = document.getElementById("modal-datos");
const logo = document.getElementById("modal-logo");
let ultimoBoton = null;

function abrir(clave, boton) {
    const c = consolas[clave];
    titulo.textContent = c.nombre;
    desc.textContent = c.desc;
    logo.src = c.logo;
    logo.alt = "Logo de " + c.nombre;
    datos.innerHTML = "";
    c.datos.forEach(d => {
        const li = document.createElement("li");
        li.textContent = d;
        datos.appendChild(li);
    });
    ultimoBoton = boton;
    overlay.hidden = false;
    cerrar.focus();
}

function cerrarModal() {
    overlay.hidden = true;
    if (ultimoBoton) ultimoBoton.focus();
}

document.querySelectorAll(".logo-btn").forEach(btn => {
    btn.addEventListener("click", () => abrir(btn.dataset.consola, btn));
});

cerrar.addEventListener("click", cerrarModal);

overlay.addEventListener("click", e => {
    if (e.target === overlay) cerrarModal();
});

document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !overlay.hidden) cerrarModal();
});

const INTERVALO = 3500; // milisegundos entre cada cambio
const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function iniciarGaleria(galeria) {
    const visor = galeria.querySelector(".visor");
    const pista = galeria.querySelector(".pista");
    const contenedorPuntos = galeria.querySelector(".puntos");
    const total = pista.children.length;

    const puntos = [];
    for (let i = 0; i < total; i++) {
        const punto = document.createElement("span");
        punto.className = "punto";
        contenedorPuntos.appendChild(punto);
        puntos.push(punto);
    }

    pista.appendChild(pista.children[0].cloneNode(true));
    pista.lastElementChild.querySelector("img").alt = "";

    let indice = 0;
    let temporizador = null;

    function marcarPunto() {
        puntos.forEach((p, i) => p.classList.toggle("activo", i === indice % total));
    }

    function mover() {
        indice++;
        pista.style.transition = "";
        pista.style.transform = `translateX(${-indice * 100}%)`;
        marcarPunto();
    }

    pista.addEventListener("transitionend", e => {
        if (e.target !== pista || e.propertyName !== "transform") return;
        if (indice === total) {
            pista.style.transition = "none";
            indice = 0;
            pista.style.transform = "translateX(0)";
            void pista.offsetWidth; // fuerza el repintado
        }
    });

    function detener() {
        clearInterval(temporizador);
    }

    function iniciar() {
        if (sinMovimiento) return;
        detener();
        temporizador = setInterval(mover, INTERVALO);
    }

    visor.addEventListener("mouseenter", detener);
    visor.addEventListener("mouseleave", iniciar);
    visor.addEventListener("touchstart", detener, { passive: true });
    visor.addEventListener("touchend", iniciar);

    marcarPunto();
    iniciar();

    const boton = galeria.querySelector(".boton-flecha");
    const panel = galeria.querySelector(".panel");
    const nombre = boton.dataset.nombre;

    boton.addEventListener("click", () => {
        const abierto = panel.classList.toggle("abierto");
        boton.setAttribute("aria-expanded", abierto);
        boton.setAttribute(
            "aria-label",
            (abierto ? "Ocultar" : "Ver") + " pros y contras de " + nombre
        );
    });
}

document.querySelectorAll(".galeria").forEach(iniciarGaleria);
