/*=========================================
        PARA ELI ❤️ - VERSION FINAL LIMPIA
=========================================*/

/* ELEMENTOS */
const loader = document.getElementById("loader");
const intro = document.getElementById("intro");
const introText = document.querySelector(".intro-text");

const start = document.getElementById("start");
const envelope = document.getElementById("openEnvelope");

const universe = document.getElementById("universe");
const lettersContainer = document.getElementById("lettersContainer");

const cardModal = document.getElementById("cardModal");
const cardImage = document.getElementById("cardImage");
const cardTitle = document.getElementById("cardTitle");
const cardMessage = document.getElementById("cardMessage");
const closeCard = document.getElementById("closeCard");

const finalModal = document.getElementById("finalModal");
const music = document.getElementById("backgroundMusic");

/* FLAGS */
let introDone = false;
let universeCreated = false;

/* CARTAS ABIERTAS */
let opened = new Set();

/* INTRO */
const messagesIntro = [
"Hay algo que hice solo para ti...",
"Un pequeño universo...",
"Dentro de mis pensamientos...",
"Para Elizabeth"
];

/* CARTAS */
const letters = [
{title:"Carta 1", image:"img/foto1.jpg", text:"Esto es lo que siento cuando te conocí."},
{title:"Carta 2", image:"img/foto2.jpg", text:"Tu sonrisa es de mis cosas favoritas."},
{title:"Carta 3", image:"img/foto3.jpg", text:"Me haces sentir en paz."},
{title:"Carta 4", image:"img/foto4.jpg", text:"Gracias por existir."},
{title:"Carta 5", image:"img/foto5.jpg", text:"No te lo había dicho antes..."},
{title:"Carta 6", image:"img/foto6.jpg", text:"Eres importante para mí."},
{title:"Carta 7", image:"img/foto7.jpg", text:"Quisiera más momentos contigo."},
{title:"Carta 8", image:"img/foto8.jpg", text:"Cada detalle tuyo me gusta."},
{title:"Carta 9", image:"img/foto9.jpg", text:"Esto es solo el inicio."},
{title:"Carta 10", image:"img/foto10.jpg", text:"Antes del final..."}
];

/*=========================================
        INICIO
=========================================*/

window.addEventListener("load", () => {

    setTimeout(() => {
        loader.style.display = "none";
        startIntro();
    }, 2000);

});

/*=========================================
        INTRO
=========================================*/

async function startIntro(){

    if(introDone) return;
    introDone = true;

    intro.style.display = "flex";
    start.style.display = "none";
    universe.style.display = "none";

    for(let msg of messagesIntro){

        introText.style.opacity = 0;
        await wait(500);

        introText.textContent = msg;
        introText.style.opacity = 1;

        await wait(1800);
    }

    intro.style.display = "none";
    start.style.display = "flex";
}

/*=========================================
        ABRIR SOBRE
=========================================*/

envelope.addEventListener("click", () => {

    envelope.classList.add("open");

    music.play().catch(()=>{});

    setTimeout(() => {

        start.style.display = "none";
        universe.style.display = "flex";

        createUniverse();

    }, 1400);

});

/*=========================================
        UNIVERSO
=========================================*/

function createUniverse(){

    if(universeCreated) return;
    universeCreated = true;

    lettersContainer.innerHTML = "";

    letters.forEach((l, i) => {

        const card = document.createElement("div");
        card.className = "spaceLetter";

        card.innerHTML = `
            <div class="back"></div>
            <div class="front"></div>
            <div class="flap"></div>
            <div class="seal"></div>
        `;

        const angle = (i / letters.length) * Math.PI * 2;
        const radius = 220 + (i * 10);

        card.dataset.angle = angle;
        card.dataset.radius = radius;
        card.dataset.speed = 0.002 + (i * 0.0003);

        card.style.left = "50%";
        card.style.top = "50%";

        lettersContainer.appendChild(card);

        card.addEventListener("click", () => openLetter(i));
    });

    animateUniverse();
}

/*=========================================
        ANIMACIÓN UNIVERSO
=========================================*/

function animateUniverse(){

    const cards = document.querySelectorAll(".spaceLetter");

    function animate(){

        cards.forEach((card) => {

            let angle = parseFloat(card.dataset.angle);
            let radius = parseFloat(card.dataset.radius);
            let speed = parseFloat(card.dataset.speed);

            angle += speed;
            card.dataset.angle = angle;

            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;

            card.style.transform =
                `translate(-50%, -50%) translate(${x}px, ${y}px)`;
        });

        requestAnimationFrame(animate);
    }

    animate();
}

/*=========================================
        ABRIR CARTA
=========================================*/

function openLetter(i){

    const l = letters[i];

    opened.add(i);

    cardImage.src = l.image;
    cardTitle.textContent = l.title;

    typeText(l.text);

    cardModal.style.display = "flex";

    checkFinal();
}

/*=========================================
        ESCRITURA
=========================================*/

async function typeText(text){

    cardMessage.textContent = "";

    for(let c of text){

        cardMessage.textContent += c;

        await wait(20);
    }
}

/*=========================================
        FINAL
=========================================*/

function checkFinal(){

    if(opened.size === letters.length){

        finalModal.style.display = "flex";
    }
}

const backUniverse = document.querySelector(".backButton");

/*=========================================
        CERRAR MODAL (X + VOLVER)
=========================================*/

function closeModal(){

    cardModal.style.display = "none";

    // limpiar contenido (evita bugs visuales)
    cardImage.src = "";
    cardTitle.textContent = "";
    cardMessage.textContent = "";
}

/* X */
closeCard.addEventListener("click", closeModal);

/* BOTÓN "VOLVER AL UNIVERSO" */
backUniverse.addEventListener("click", closeModal);

/*=========================================
        UTIL
=========================================*/

function wait(ms){

    return new Promise(r => setTimeout(r, ms));
}
/*=========================================
        BLOQUE 5 - FINAL EMOCIONAL ❤️
=========================================*/

const finalMessage = document.getElementById("finalMessage");
const finalImage = document.getElementById("finalImage");
const yesButton = document.getElementById("yesButton");
const alsoYesButton = document.getElementById("alsoYesButton");

let finalTriggered = false;

/*=========================================
        REVISAR FINAL
=========================================*/

function checkFinal(){

    if(opened.size === letters.length && !finalTriggered){

        finalTriggered = true;

        setTimeout(() => {

            activateFinalScene();

        }, 1000);
    }
}

/*=========================================
        ESCENA FINAL
=========================================*/

function activateFinalScene(){

    // detener universo suavemente
    const cards = document.querySelectorAll(".spaceLetter");

    cards.forEach(card => {
        card.style.transition = "all 2s ease";
        card.style.opacity = "0.2";
        card.style.transform += " scale(0.5)";
    });

    // esperar y mostrar carta final
    setTimeout(() => {

        universe.style.filter = "blur(10px) brightness(0.4)";

        finalModal.style.display = "flex";

        startFinalMessage();

    }, 2000);
}

/*=========================================
        MENSAJE FINAL (CONFESIÓN)
=========================================*/

async function startFinalMessage(){

    const text = `
Desde que te conocí, algo cambió en mí.

No sé si es el destino o simplemente casualidad,
pero contigo todo se siente diferente.

No quiero ser solo alguien más en tu vida...

Quiero ser alguien que te haga sonreír incluso en los días difíciles.

Y hoy, con todo esto que hice...

solo quiero preguntarte algo ❤️
`;

    finalMessage.textContent = "";

    for(let c of text){

        finalMessage.textContent += c;

        await wait(25);
    }

    await wait(800);

    finalMessage.innerHTML += `
        <h2 style="margin-top:20px; color:pink;">
            Eli... ¿Puedo ser tu novio? 
        </h2>
    `;
}

/*=========================================
        BOTONES FINALES
=========================================*/

yesButton.addEventListener("click", () => {

    finalMessage.innerHTML = "Sabía que dirías que sí...";

});

alsoYesButton.addEventListener("click", () => {

    finalMessage.innerHTML = "Igual ya eras parte de esto... ";

});