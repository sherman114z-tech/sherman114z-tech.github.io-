const yesBtn = document.getElementById("yes");
const noBtn = document.getElementById("no");
const gif = document.getElementById("gif");
const text = document.getElementById("text");
const vid = document.querySelector(".video-background video");


const steps = [
    {
        gif: "recursos/rusure.gif",
        text: "¿Quisiste decir que SÍ, verdad? 🤨",
        yesStyle: { height: "65%", width: "60%" },
        noStyle: { width: "30%" }
    },
    {
        gif: "recursos/3shocked-1.gif",
        text: "Tuviste un dedazo, ¿verdad? 🙏",
        yesStyle: { height: "70%", width: "70%" },
        noStyle: { width: "20%" }
    },
    {
        gif: "recursos/4.crying.gif",
        text: "Rompes mi corazon de pollo 💔😭",
        yesStyle: { height: "80%", width: "80%" },
        noStyle: { width: "10%", fontSize: "2vh" } 
    },
    {
        gif: "recursos/5.crying.gif",
        text: "Por favorcito 🥺😘",
        yesStyle: { height: "90%", width: "96%" },
        noStyle: { display: "none" } 
    }
];

let stepIndex = 0;

noBtn.addEventListener("click", () => {
    if (stepIndex < steps.length) {
        const currentStep = steps[stepIndex];

        gif.src = currentStep.gif;
        text.textContent = currentStep.text;

        Object.assign(yesBtn.style, currentStep.yesStyle);
        Object.assign(noBtn.style, currentStep.noStyle);
        stepIndex++;
    }
});

let yesClickedOnce = false;

yesBtn.addEventListener("click", () => {

    if (!yesClickedOnce) {
        // PRIMER CLICK
        gif.src = "recursos/idc.gif";
        text.innerHTML = "¡YEYYYY lo sabía! 😸😻";
        
        
        noBtn.style.display = "none";
        yesBtn.style.height = "90%";
        yesBtn.style.width = "96%";

         yesBtn.innerHTML = "Tus regalos";

        yesClickedOnce = true;

    } else if (yesBtn.innerHTML === "Tus regalos") {
        // SEGUNDO CLICK → mostrar pantalla de regalos
        document.querySelector(".container").style.display = "none";
        document.getElementById("pantallaRegalos").style.display = "block";
    }

if (vid) {
    vid.style.display = "block";
    vid.play().catch(e => console.log("Autoplay bloqueado o error:", e));
}

yesBtn.innerHTML = "Tus regalos";
});

function mostrarRegalos() {
    document.querySelector(".container").style.display = "none";
    document.getElementById("pantallaRegalos").style.display = "block";
}

// Declaramos la referencia global de la ventana PDF
let ventanaPDF = null;

// Un solo listener para todos los regalos
document.querySelectorAll(".regalo-item").forEach(regalo => {
    regalo.addEventListener("click", () => {
        const numeroRegalo = regalo.getAttribute("data-regalo");
        console.log("Click en regalo", numeroRegalo);

        let urlPDF = ""; // Aquí ponemos el PDF correspondiente

        if (numeroRegalo === "1") {
            urlPDF = "recursos/El Cielo del Amor.pdf";
        } else if (numeroRegalo === "2") {
            urlPDF = "recursos/El Monito Florero.pdf";
        } else if (numeroRegalo === "3") {
            urlPDF = "recursos/Carta Salida del Corazón.pdf";
        }

        if (urlPDF) {
            // Si ya hay una ventana abierta y no está cerrada, recarga la URL
            if (ventanaPDF && !ventanaPDF.closed) {
                ventanaPDF.location.href = urlPDF;
                ventanaPDF.focus();
            } else {
                // Si no hay ventana abierta, crea una nueva
                ventanaPDF = window.open(urlPDF, "_blank");
            }
        }
    });
});
