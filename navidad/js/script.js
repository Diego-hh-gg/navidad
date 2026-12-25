
/* =========================================
   01. VARIABLES Y CONFIGURACIÓN
   Estados generales del proyecto
========================================= */

let giftOpened = false;
let letterOpened = false;

let currentQuestion = 0;
let score = 0;
let answered = false;

let kissCount = 0;
let secretStoryUnlocked = false;

/* =========================================
   02. NAVEGACIÓN ENTRE PANTALLAS
   Cambiar de una sección a otra
========================================= */

// 02.1 Mostrar una pantalla específica

function showScreen(screenId) {

    document.querySelectorAll(".screen").forEach(screen => {
        screen.classList.remove("active");
    });

    document.getElementById(screenId).classList.add("active");

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}

// 02.2 Iniciar la experiencia

function startExperience() {
    showScreen("gift");
}


/* =========================================
   03. EFECTOS VISUALES
   Nieve, corazones y animaciones
========================================= */

// 03.1 Crear nieve

function createSnow() {

    const container = document.getElementById("snow-container");

    for (let i = 0; i < 65; i++) {

        const snow = document.createElement("div");

        snow.className = "snowflake";
        snow.textContent = "❄";

        snow.style.left = Math.random() * 100 + "%";
        snow.style.fontSize = (8 + Math.random() * 13) + "px";
        snow.style.animationDuration = (5 + Math.random() * 10) + "s";
        snow.style.animationDelay = Math.random() * 10 + "s";

        container.appendChild(snow);

    }

}

// 03.2 Crear corazones flotantes


/* 03.2 Crear corazones flotantes */

function createHearts() {

    const container = document.getElementById("hearts-container");
    const symbols = ["❤️", "💕", "💗", "💖", "✨"];

    for (let i = 0; i < 25; i++) {

        const heart = document.createElement("span");

        heart.className = "floating-heart";
        heart.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        heart.style.left = Math.random() * 100 + "%";
        heart.style.animationDuration = (3 + Math.random() * 3) + "s";
        heart.style.animationDelay = Math.random() * 1.5 + "s";

        container.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 7000);
    }
}

/* ==================================================
   11. REGALO SECRETO
   Contador de besitos y desbloqueo
================================================== */

// Enviar besitos

function sendKisses() {

    // Crear los corazones originales
    createHearts();

    // Evitar seguir contando después del desbloqueo
    if (secretStoryUnlocked) return;

    kissCount++;

    document.getElementById("kissCounter").textContent =
        `Besitos enviados: ${kissCount} 💋`;

    // Desbloquear al llegar a 10
    if (kissCount >= 10) {

        secretStoryUnlocked = true;

        const secretGift = document.getElementById("secretGift");

        secretGift.classList.remove("hidden");

        document.getElementById("kissCounter").textContent =
            "¡10 besitos! Has desbloqueado una sorpresa especial. 💗";

        createHearts();
    }
}



/* =========================================
   04. SISTEMA DE REGALOS
   Apertura de caja y mensaje sorpresa
========================================= */

// 04.1 Abrir regalo

function openGift() {

    if (giftOpened) return;

    giftOpened = true;

    document.getElementById("giftBox").classList.add("opened");

    document.getElementById("giftMessage").innerHTML =
        "¡Sorpresa, mi princesa! ❤️<br>" +
        "El regalo más bonito que tengo es poder compartir mi tiempo contigo.";

    setTimeout(() => {

        document.getElementById("giftNext").classList.remove("hidden");

        createHearts();

    }, 1000);

}


/* =========================================
   05. SISTEMA DE PREGUNTAS
   Preguntas, alternativas y respuestas
========================================= */

// 05.1 Base de datos de preguntas

const questions = [

    {
        question: "¿Qué es lo que más disfruto cuando estoy contigo?",

        answers: [
            "Poderte decir q te amo",
            "Mirar el celular",
            "Dormir todo el día",
            "Estar aburrido"
        ],

        correctIndex: 0,

        correctMessage:
            "¡Exactamente! Decirte q te amo es algo q siempre quiero hacer. 💗"
    },

    {
        question: "¿Qué es lo que más me gusta de ti?",

        answers: [
            "Tu sonrisa 😊",
            "Tu forma de ser 💕",
            "Tus ojitos ✨",
            "¡Todo de ti!"
        ],

        correctIndex: 3,

        correctMessage:
            "¡Así es! No cambiaría nada de ti. ❤️"
    },

    {
        question: "¿Qué regalo me haría más feliz?",

        answers: [
            "Un celular nuevo",
            "Un videojuego",
            "Un beso tuyo",
            "Mucho dinero"
        ],

        correctIndex: 2,

        correctMessage:
            "¡Correcto! Esos besitos ricos son mi regalo favorito. 🥰"
    },

    {
        question: "¿Qué deseo para nosotros?",

        answers: [
            "Dejar de hablar",
            "Tener toda una vida para nosotros",
            "No volver a vernos",
            "Olvidar nuestras aventuras"
        ],

        correctIndex: 1,

        correctMessage:
            "¡Sí! Quiero llenar nuestra historia de recuerdos bonitos. 💗"
    },

    {
        question: "¿Qué eres para mí?",

        answers: [
            "Una persona más",
            "Una casualidad",
            "Mi princesa y mi persona mas especial",
            "Una desconocida"
        ],

        correctIndex: 2,

        correctMessage:
            "¡Mi princesa! Y eso nunca debes olvidarlo. ❤️"
    }

];


// 05.2 Cargar una pregunta

function loadQuestion() {

    answered = false;

    const question = questions[currentQuestion];

    document.getElementById("questionNumber").textContent =
        `Pregunta ${currentQuestion + 1} de ${questions.length}`;

    document.getElementById("questionText").textContent =
        question.question;

    document.getElementById("progressBar").style.width =
        (currentQuestion / questions.length * 100) + "%";

    document.getElementById("feedback").textContent = "";

    document.getElementById("nextQuestion").classList.add("hidden");

    const answersContainer = document.getElementById("answers");

    answersContainer.innerHTML = "";

    question.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.className = "answer-btn";
        button.textContent = answer;

        button.addEventListener("click", () => {
            selectAnswer(index);
        });

        answersContainer.appendChild(button);

    });

}


// 05.3 Seleccionar una respuesta

function selectAnswer(selectedIndex) {

    if (answered) return;

    answered = true;

    const question = questions[currentQuestion];

    const buttons = document.querySelectorAll(".answer-btn");

    buttons.forEach((button, index) => {

        button.disabled = true;

        if (index === question.correctIndex) {
            button.classList.add("correct");
        }

        if (
            index === selectedIndex &&
            index !== question.correctIndex
        ) {
            button.classList.add("wrong");
        }

    });

    const feedback = document.getElementById("feedback");

    if (selectedIndex === question.correctIndex) {

        score++;

        feedback.textContent = question.correctMessage;
        feedback.style.color = "#239653";

    } else {

        feedback.textContent =
            "¡Casi! Pero no olvides que eres muy especial para mí. 💗";

        feedback.style.color = "#c13d76";

    }

    document.getElementById("nextQuestion").classList.remove("hidden");

}


/* =========================================
   06. CONTROL DE PUNTUACIÓN
   Avance y resultados del juego
========================================= */

// 06.1 Avanzar a la siguiente pregunta

function advanceQuestion() {

    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {

        loadQuestion();

    } else {

        finishQuiz();

    }

}

// 06.2 Finalizar el juego

function finishQuiz() {

    document.querySelector(".quiz-card").classList.add("hidden");

    const result = document.getElementById("quizResult");

    result.classList.remove("hidden");

    document.getElementById("scoreText").textContent =
        `¡Conseguiste ${score} de ${questions.length} respuestas correctas!`;

    document.getElementById("progressBar").style.width = "100%";

    createHearts();

}


/* =========================================
   07. SISTEMA DE CARTAS
   Abrir sobre y mostrar mensaje
========================================= */

// 07.1 Abrir el sobre

function openLetter() {

    if (letterOpened) return;

    letterOpened = true;

    document.getElementById("envelope").classList.add("opened");

    document.getElementById("envelopeHint").textContent =
        "Una carta escrita con mucho amor...";

    setTimeout(() => {

        document.getElementById("loveLetter").classList.remove("hidden");

        document.getElementById("finalButton").classList.remove("hidden");

        document.getElementById("envelopeHint").textContent =
            "Para ti, mi princesa ❤️";

        createHearts();

    }, 1100);

}


/* =========================================
   08. PANTALLA FINAL
   Mostrar última sorpresa
========================================= */

// 08.1 Mostrar despedida

function showFinal() {

    showScreen("final");

    createHearts();

}


/* =========================================
   09. INICIALIZACIÓN
   Ejecutar funciones al cargar la página
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    // Crear efecto de nieve
    createSnow();

    // Preparar primera pregunta
    loadQuestion();

});



/* ==================================================
   10. EFECTOS INTERACTIVOS DEL CIELO
   Chispas y estrellas al tocar el cielo
================================================== */

// 10.1 Crear una chispa individual

function createSparkle(x, y) {

    const container = document.getElementById("sparkles-container");

    const sparkle = document.createElement("span");

    sparkle.className = "sparkle";
    sparkle.textContent = "✦";

    sparkle.style.left = x + "px";
    sparkle.style.top = y + "px";

    container.appendChild(sparkle);

    setTimeout(() => {
        sparkle.remove();
    }, 1200);

}

// 10.2 Crear una explosión de pequeñas estrellas

function createSparkleEffect(x, y) {

    const quantity = 12;

    for (let i = 0; i < quantity; i++) {

        const angle = (Math.PI * 2 / quantity) * i;

        const distance = 20 + Math.random() * 45;

        const offsetX = Math.cos(angle) * distance;
        const offsetY = Math.sin(angle) * distance;

        createSparkle(
            x + offsetX,
            y + offsetY
        );

    }

}

// 10.3 Detectar cuando se toca el cielo

document.addEventListener("click", (event) => {

    // No generar estrellas al pulsar botones
    if (event.target.closest(
        "button, .gift-box, .envelope, .answer-btn, .quiz-card, .love-letter"
    )) {
        return;
    }

    // No generar estrellas encima del contenido
    if (event.target.closest(
        ".welcome-content, .section-content"
    )) {
        return;
    }

    // Limitar el efecto a la parte superior del paisaje
    if (event.clientY > window.innerHeight * 0.65) {
        return;
    }

    createSparkleEffect(
        event.clientX,
        event.clientY
    );

});


// VARIABLES DEL CUENTO
let currentStoryChapter = 0;


const storyChapters = [
    {
        number: "CAPÍTULO I",
        title: "Una casualidad llamada tú",
        text: `
            <p>Él era de esos chicos que siempre tenían algo que decir, que se reían de cualquier tontería y que parecían no tomarse nada demasiado en serio.</p>

            <p>Ella era diferente. A veces callada, otras veces un pequeño desastre, con una personalidad que podía cambiarle el día a cualquiera. No necesitaba hacer demasiado para llamar la atención; simplemente era ella.</p>

            <p>Eran tan diferentes que nadie habría imaginado que terminarían juntos.</p>

            <p>Al principio solo eran bromas, conversaciones sin importancia y pequeñas provocaciones. Un día, entre risas, comenzaron a fingir que eran novios.</p>

            <p>—¿Y si hacemos como que estamos enamorados? —dijo uno de ellos, sin imaginar lo que estaba comenzando.</p>

            <p>Se prometieron cariño de mentira, palabras bonitas de mentira y besos imaginarios.</p>

            <p>Pero había un pequeño problema: cada día les costaba más fingir.</p>
        `
    },
    {
        number: "CAPÍTULO II",
        title: "Cuando la broma dejó de serlo",
        text: `
            <p>Sin darse cuenta, comenzaron a buscarse al despertar, a contarse hasta las cosas más insignificantes y a extrañarse cuando pasaban demasiado tiempo sin hablar.</p>

            <p>Él comenzó a reconocer su sonrisa entre miles de personas. Ella empezó a encontrar tranquilidad incluso en sus tonterías.</p>

            <p>Ya no eran dos personas jugando a enamorarse.</p>

            <p>Eran dos jóvenes que se estaban enamorando de verdad.</p>

            <p>Y cuando finalmente lo entendieron, ninguno quiso ser el primero en admitir que había perdido aquella pequeña apuesta.</p>

            <p>Porque, de alguna manera, ambos habían ganado algo mucho más bonito.</p>

            <p>Habían encontrado a alguien con quien querían compartir sus días.</p>
        `
    },
    {
        number: "CAPÍTULO III",
        title: "Las pequeñas tormentas",
        text: `
            <p>Pero el amor no siempre es sencillo.</p>

            <p>Llegaron los desacuerdos, las palabras que dolían más de lo esperado, los silencios que parecían durar demasiado y los días en los que ninguno sabía cómo explicar lo que sentía.</p>

            <p>A veces se querían tanto que olvidaban cómo escucharse.</p>

            <p>Y poco a poco, entre errores y orgullo, comenzaron a lastimarse.</p>

            <p>Hasta que llegó aquel día.</p>

            <p>El día en que decidieron separarse.</p>

            <p>Ninguno quería que terminara así, pero tampoco sabían cómo seguir sin hacerse daño.</p>

            <p>Y entonces se quedaron con todos aquellos recuerdos, con las conversaciones que ya no tenían, con las bromas que nadie más entendía y con un cariño que, por mucho que intentaran esconder, seguía existiendo.</p>
        `
    },
    {
        number: "CAPÍTULO IV",
        title: "Un ramo y una última oportunidad",
        text: `
            <p>Pasaron los días.</p>

            <p>Ella había pensado muchas veces en buscarlo. Había imaginado qué decirle, cómo mirarlo y si todavía habría espacio para ella en su vida.</p>

            <p>Hasta que una tarde decidió dejar de imaginar.</p>

            <p>Tomó un ramo de flores y caminó hacia su casa.</p>

            <p>No sabía si él querría verla. No sabía si todavía la esperaba. Ni siquiera sabía si sería capaz de pronunciar todas las palabras que había preparado.</p>

            <p>Pero había algo que sí sabía:</p>

            <p>Todavía lo amaba.</p>

            <p>Cuando llegó, respiró profundamente y tocó la puerta.</p>

            <p>Y allí estaba él.</p>

            <p>El chico que tantas veces la había hecho reír. El mismo que ahora tenía frente a ella, después de tantos días de ausencia.</p>

            <p>Ella bajó un poco la mirada y, sujetando el ramo con ambas manos, comenzó a hablar.</p>

            <p>—Yo... sé que cometimos errores. Sé que no siempre supimos hacer las cosas bien, pero te extraño. Y no quiero seguir fingiendo que puedo estar bien sin ti. Perdóname...</p>

            <p>Él la observó en silencio.</p>

            <p>Por un instante, ella pensó que había llegado demasiado tarde.</p>

            <p>Pero entonces él sonrió.</p>

            <p>No era una sonrisa de burla, ni de sorpresa. Era aquella sonrisa cálida que ella tanto había extrañado.</p>

            <p>El chico escondió una mano detrás de su espalda y sacó una pequeña flor.</p>

            <p>La sostuvo frente a ella y, mirándola a los ojos, dijo:</p>

            <p><strong>—Yo también estaba por ir a buscarte.</strong></p>

            <p>Ella se quedó inmóvil por un segundo.</p>

            <p>Y después sonrió.</p>

            <p>Porque, al parecer, los dos habían estado caminando hacia el mismo lugar sin saberlo.</p>
        `
    },
    {
        number: "CAPÍTULO V",
        title: "Bajo el mismo cielo",
        text: `
            <p>Aquella noche no hicieron grandes promesas.</p>

            <p>No juraron que nunca volverían a discutir ni que todo sería perfecto a partir de entonces.</p>

            <p>Simplemente decidieron intentarlo otra vez.</p>

            <p>Se sentaron juntos en la entrada de la casa, hombro con hombro, compartiendo el silencio que antes tanto les había pesado.</p>

            <p>De pronto, el cielo se iluminó.</p>

            <p>El primer fuego artificial estalló sobre sus cabezas, seguido de muchos otros que pintaron la noche de colores.</p>

            <p>Ella apoyó su cabeza sobre su hombro.</p>

            <p>Él tomó su mano.</p>

            <p>Y mientras contemplaban las luces, él preguntó:</p>

            <p>—¿Sabes algo?</p>

            <p>—¿Qué cosa?</p>

            <p>—Que si volviera a conocerte, probablemente volvería a molestarte hasta que aceptaras ser mi novia.</p>

            <p>Ella soltó una carcajada.</p>

            <p>—Qué tarado eres.</p>

            <p>—Pero soy tu tarado, ¿no?</p>

            <p>Ella lo miró, sonrió y volvió a apoyar la cabeza sobre su hombro.</p>

            <p>—Sí... mi tarado.</p>

            <p>Y así, entre risas, flores y fuegos artificiales, comprendieron algo que nunca habían sabido explicar:</p>

            <p>Que su historia no había sido perfecta, pero seguía siendo suya.</p>

            <p>Y que, a veces, el amor no consiste en encontrar a alguien con quien nunca tengas problemas, sino en encontrar a alguien con quien ambos quieran aprender a hacerlo mejor.</p>

        `
    }
];



/* =====================================
   12. FUNCIONAMIENTO DEL CUENTO
====================================== */

// Abrir el regalo secreto
function openSecretStory() {
    showScreen("story");

    document.getElementById("storyCover").classList.remove("hidden");
    document.getElementById("storyChapters").classList.add("hidden");
    document.getElementById("storyEnding").classList.add("hidden");

    currentStoryChapter = 0;
}

// Comenzar a leer
function startSecretStory() {
    document.getElementById("storyCover").classList.add("hidden");
    document.getElementById("storyChapters").classList.remove("hidden");

    currentStoryChapter = 0;
    renderStoryChapter();
}

// Mostrar el capítulo actual
function renderStoryChapter() {

    const chapter = storyChapters[currentStoryChapter];

    document.getElementById("chapterNumber").textContent =
        chapter.number;

    document.getElementById("chapterTitle").textContent =
        chapter.title;

    document.getElementById("chapterText").innerHTML =
        chapter.text;

    document.getElementById("pageNumber").textContent =
        `0${currentStoryChapter + 1} / 05`;

    // Botón anterior
    const previousButton =
        document.getElementById("previousChapter");

    if (currentStoryChapter === 0) {
        previousButton.classList.add("hidden");
    } else {
        previousButton.classList.remove("hidden");
    }

    // Botón siguiente
    const nextButton =
        document.getElementById("nextChapter");

    if (currentStoryChapter === storyChapters.length - 1) {
        nextButton.textContent = "Ver nuestro final ✨";
    } else {
        nextButton.textContent = "Siguiente →";
    }
}

// Cambiar de capítulo
function changeChapter(direction) {

    // Si estamos en el último capítulo y avanzamos,
    // mostramos la escena final.
    if (
        currentStoryChapter === storyChapters.length - 1 &&
        direction === 1
    ) {
        document.getElementById("storyChapters").classList.add("hidden");
        document.getElementById("storyEnding").classList.remove("hidden");

        return;
    }

    currentStoryChapter += direction;

    // Evitar salir de los límites del cuento
    if (currentStoryChapter < 0) {
        currentStoryChapter = 0;
    }

    if (currentStoryChapter >= storyChapters.length) {
        currentStoryChapter = storyChapters.length - 1;
    }

    renderStoryChapter();
}