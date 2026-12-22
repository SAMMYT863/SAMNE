
document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // SAMNEX SCI - CENTRAL INTELLIGENCE
    // =====================================

    const intro = document.getElementById("intro-screen");
    const introCanvas = document.getElementById("electric-canvas");
    const introStatus = document.getElementById("intro-status");

    const profileScreen = document.getElementById("profile-screen");
    const mainApp = document.getElementById("main-app");

    const geoid = document.getElementById("sci-geoid");
    const geoidCanvas = document.getElementById("geoid-canvas");

    const sciStatus = document.getElementById("sci-status");
    const greeting = document.getElementById("sci-greeting");

    const voiceButton = document.getElementById("voice-btn");
    const voiceStatus = document.getElementById("voice-status");

    if (!intro || !introCanvas || !profileScreen || !mainApp || !geoid) {
        console.error("SAMNEX SCI: Required elements are missing.");
        return;
    }

    const introCtx = introCanvas.getContext("2d");
    const geoidCtx = geoidCanvas ? geoidCanvas.getContext("2d") : null;

    const introduction =
        "I'm SCI, SAMNEX Central Intelligence, made to support, associate and develop with you, and show you a world with SAMNEX Central Intelligence.";

    let introParticles = [];
    let geoidParticles = [];

    let introStart = null;
    let introFinished = false;
    let introductionStarted = false;
    let speaking = false;

    let recognition = null;
    let recognitionMode = "command";

    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;


    // =====================================
    // CANVAS SETTINGS
    // =====================================

    function resizeCanvas(canvas, ctx) {
        if (!canvas || !ctx) return;

        const ratio = Math.min(window.devicePixelRatio || 1, 2);
        const rect = canvas.getBoundingClientRect();

        canvas.width = Math.max(1, rect.width * ratio);
        canvas.height = Math.max(1, rect.height * ratio);

        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    }

    function resizeAll() {
        resizeCanvas(introCanvas, introCtx);
        resizeCanvas(geoidCanvas, geoidCtx);

        createIntroBrain();
        createGeoidParticles();
    }


    // =====================================
    // MOTHERBOARD INTRO
    // =====================================

    function createIntroBrain() {
        const w = introCanvas.clientWidth;
        const h = introCanvas.clientHeight;

        const cx = w / 2;
        const cy = h * 0.43;

        introParticles = [];

        for (let i = 0; i < 260; i++) {

            const angle = Math.random() * Math.PI * 2;
            const radius = Math.sqrt(Math.random());

            const x =
                Math.cos(angle) * radius * Math.min(w * 0.27, 135);

            const y =
                Math.sin(angle) * radius * Math.min(h * 0.19, 105);

            introParticles.push({
                x: Math.random() * w,
                y: Math.random() * h,
                targetX: cx + x,
                targetY: cy + y,
                size: Math.random() * 2.5 + 1,
                phase: Math.random() * Math.PI * 2,
                speed: 0.025 + Math.random() * 0.025
            });
        }
    }


    // =====================================
    // ELECTRIC MOTHERBOARD CIRCUITS
    // =====================================

    function drawMotherboard(time) {

        const w = introCanvas.clientWidth;
        const h = introCanvas.clientHeight;

        const cx = w / 2;
        const cy = h * 0.43;

        introCtx.save();

        introCtx.strokeStyle = "rgba(65,155,255,0.65)";
        introCtx.lineWidth = 2;
        introCtx.shadowBlur = 12;
        introCtx.shadowColor = "#287bff";

        // Circuit paths

        for (let i = 0; i < 20; i++) {

            const side = i % 4;

            let x;
            let y;

            if (side === 0) {
                x = 0;
                y = h * (i + 1) / 21;
            } else if (side === 1) {
                x = w;
                y = h * (i + 1) / 21;
            } else if (side === 2) {
                x = w * (i + 1) / 21;
                y = 0;
            } else {
                x = w * (i + 1) / 21;
                y = h;
            }

            const bendX = cx + (x - cx) * 0.45;
            const bendY = cy + (y - cy) * 0.45;

            introCtx.beginPath();
            introCtx.moveTo(x, y);
            introCtx.lineTo(bendX, y);
            introCtx.lineTo(bendX, bendY);
            introCtx.lineTo(cx, cy);
            introCtx.stroke();

            introCtx.beginPath();
            introCtx.arc(bendX, bendY, 3, 0, Math.PI * 2);
            introCtx.fillStyle = "#65caff";
            introCtx.fill();
        }

        // Central motherboard processor

        introCtx.fillStyle = "rgba(55,90,210,0.4)";
        introCtx.fillRect(cx - 40, cy - 32, 80, 64);

        introCtx.strokeStyle = "#72caff";
        introCtx.strokeRect(cx - 40, cy - 32, 80, 64);

        // Moving electricity

        for (let i = 0; i < 20; i++) {

            const progress = (time * 0.00035 + i / 20) % 1;
            const angle = i * Math.PI * 2 / 20;

            const startX = cx + Math.cos(angle) * w * 0.48;
            const startY = cy + Math.sin(angle) * h * 0.42;

            const x = startX + (cx - startX) * progress;
            const y = startY + (cy - startY) * progress;

            introCtx.beginPath();
            introCtx.arc(x, y, 3, 0, Math.PI * 2);

            introCtx.fillStyle = "#ffffff";
            introCtx.shadowBlur = 22;
            introCtx.shadowColor = "#45caff";
            introCtx.fill();
        }

        introCtx.restore();
    }


    // =====================================
    // MECHANICAL ROBOT BRAIN
    // =====================================

    function drawMechanicalBrain(time) {

        const cx = introCanvas.clientWidth / 2;
        const cy = introCanvas.clientHeight * 0.43;

        const progress = Math.min(1, time / 3500);
        const scale = 0.3 + progress * 0.7;

        introCtx.save();

        introCtx.translate(cx, cy);
        introCtx.scale(scale, scale);

        // Metallic brain shape

        introCtx.beginPath();

        introCtx.moveTo(0, -100);

        introCtx.bezierCurveTo(
            -95, -130,
            -145, -55,
            -110, 5
        );

        introCtx.bezierCurveTo(
            -135, 75,
            -65, 120,
            0, 100
        );

        introCtx.bezierCurveTo(
            65, 120,
            135, 75,
            110, 5
        );

        introCtx.bezierCurveTo(
            145, -55,
            95, -130,
            0, -100
        );

        introCtx.closePath();

        const metal = introCtx.createLinearGradient(
            -100, -100, 100, 100
        );

        metal.addColorStop(0, "#a6c8ff");
        metal.addColorStop(0.45, "#333d83");
        metal.addColorStop(1, "#171d50");

        introCtx.fillStyle = metal;
        introCtx.strokeStyle = "#78caff";
        introCtx.lineWidth = 3;

        introCtx.shadowBlur = 25;
        introCtx.shadowColor = "#596bff";

        introCtx.fill();
        introCtx.stroke();

        // Central mechanical division

        introCtx.beginPath();
        introCtx.moveTo(0, -95);
        introCtx.lineTo(0, 95);

        introCtx.strokeStyle = "#83d9ff";
        introCtx.lineWidth = 2;
        introCtx.stroke();

        // Mechanical circuit grooves

        for (let i = 0; i < 7; i++) {

            const y = -65 + i * 20;

            introCtx.beginPath();

            introCtx.moveTo(-75, y);
            introCtx.lineTo(-20, y + 8);

            introCtx.moveTo(20, y + 8);
            introCtx.lineTo(75, y);

            introCtx.strokeStyle = "rgba(105,205,255,0.85)";
            introCtx.lineWidth = 2;
            introCtx.stroke();
        }

        // Glowing central processor

        introCtx.beginPath();

        introCtx.arc(
            0,
            0,
            17 + Math.sin(time * 0.005) * 3,
            0,
            Math.PI * 2
        );

        introCtx.fillStyle = "#b8f5ff";
        introCtx.shadowBlur = 30;
        introCtx.shadowColor = "#37caff";
        introCtx.fill();

        introCtx.restore();
    }


    // =====================================
    // BRAIN ASSEMBLY ANIMATION
    // =====================================

    function drawBrain(time) {

        const w = introCanvas.clientWidth;
        const h = introCanvas.clientHeight;

        introCtx.clearRect(0, 0, w, h);

        drawMotherboard(time);

        const progress = Math.min(1, time / 3500);

        introParticles.forEach(p => {

            p.x += (p.targetX - p.x) * p.speed;
            p.y += (p.targetY - p.y) * p.speed;

            const pulse = Math.sin(time * 0.003 + p.phase) * 2;

            introCtx.beginPath();

            introCtx.arc(
                p.x,
                p.y + pulse,
                p.size,
                0,
                Math.PI * 2
            );

            introCtx.fillStyle = "#8cceff";
            introCtx.shadowBlur = 12;
            introCtx.shadowColor = "#625aff";
            introCtx.fill();

            introCtx.shadowBlur = 0;
        });

        drawMechanicalBrain(time);
    }


    // =====================================
    // INTRO TRANSITION
    // =====================================

    function finishIntro() {

        if (introFinished) return;

        introFinished = true;

        intro.style.opacity = "0";
        intro.style.transform = "rotateY(90deg)";

        setTimeout(() => {

            intro.style.display = "none";
            profileScreen.hidden = false;

        }, 1000);
    }


    function animateIntro(timestamp) {

        if (introFinished) return;

        if (introStart === null) {
            introStart = timestamp;
        }

        const elapsed = timestamp - introStart;

        drawBrain(elapsed);

        if (elapsed > 3500 && introStatus) {
            introStatus.textContent =
                "SAMNEX CENTRAL INTELLIGENCE";
        }

        if (elapsed < 9000) {
            requestAnimationFrame(animateIntro);
        } else {
            finishIntro();
        }
    }


    // =====================================
    // GEOID PARTICLES
    // =====================================

    function createGeoidParticles() {

        if (!geoidCanvas) return;

        const w = geoidCanvas.clientWidth;
        const h = geoidCanvas.clientHeight;

        geoidParticles = [];

        for (let i = 0; i < 65; i++) {

            geoidParticles.push({

                angle: Math.random() * Math.PI * 2,

                radius:
                    Math.random() * Math.min(w, h) * 0.38,

                speed:
                    0.003 + Math.random() * 0.008,

                size:
                    Math.random() * 2 + 1
            });
        }
    }


    function animateGeoid(time) {

        if (geoidCanvas && geoidCtx) {

            const w = geoidCanvas.clientWidth;
            const h = geoidCanvas.clientHeight;

            geoidCtx.clearRect(0, 0, w, h);

            const cx = w / 2;
            const cy = h / 2;

            const pulse = speaking
                ? 1 + Math.sin(time * 0.02) * 0.12
                : 1;

            geoidParticles.forEach(p => {

                p.angle += p.speed;

                const x =
                    cx + Math.cos(p.angle) * p.radius * pulse;

                const y =
                    cy + Math.sin(p.angle) * p.radius * pulse;

                geoidCtx.beginPath();

                geoidCtx.arc(
                    x,
                    y,
                    p.size,
                    0,
                    Math.PI * 2
                );

                geoidCtx.fillStyle = "#76caff";
                geoidCtx.shadowBlur = 10;
                geoidCtx.shadowColor = "#5d72ff";
                geoidCtx.fill();

                geoidCtx.shadowBlur = 0;
            });
        }

        requestAnimationFrame(animateGeoid);
    }


    // =====================================
    // CHANGE GEOID SHAPE
    // =====================================

    function setShape(shape) {

        const allowed = [
            "geoid",
            "circle",
            "triangle",
            "satellite"
        ];

        if (!allowed.includes(shape)) return;

        geoid.dataset.shape = shape;

        if (sciStatus) {
            sciStatus.textContent =
                "SCI FORM: " + shape.toUpperCase();
        }
    }


    // =====================================
    // SCI VOICE
    // =====================================

    function speak(message, onComplete) {

        if (!("speechSynthesis" in window)) {

            if (sciStatus) {
                sciStatus.textContent =
                    "VOICE OUTPUT NOT SUPPORTED";
            }

            if (onComplete) onComplete();

            return;
        }

        window.speechSynthesis.cancel();

        const utterance =
            new SpeechSynthesisUtterance(message);

        utterance.rate = 0.95;
        utterance.pitch = 1;
        utterance.volume = 1;

        utterance.onstart = () => {

            speaking = true;

            geoid.classList.add("is-speaking");

            if (sciStatus) {
                sciStatus.textContent = "SCI IS SPEAKING";
            }
        };

        utterance.onend = () => {

            speaking = false;

            geoid.classList.remove("is-speaking");

            if (sciStatus) {
                sciStatus.textContent = "SCI IS READY";
            }

            if (onComplete) onComplete();
        };

        utterance.onerror = () => {

            speaking = false;

            geoid.classList.remove("is-speaking");

            if (sciStatus) {
                sciStatus.textContent = "VOICE UNAVAILABLE";
            }
        };

        window.speechSynthesis.speak(utterance);
    }


    // =====================================
    // VOICE PROFILE SETUP
    // =====================================

    const oldNameInput =
        document.getElementById("user-name");

    const oldSaveButton =
        document.getElementById("save-profile-btn");

    const oldSkipButton =
        document.getElementById("skip-profile-btn");

    const profileQuestion =
        document.getElementById("profile-question");

    const profileContent =
        profileScreen.querySelector(".profile-content");

    if (oldNameInput) oldNameInput.hidden = true;
    if (oldSaveButton) oldSaveButton.hidden = true;
    if (oldSkipButton) oldSkipButton.hidden = true;

    const startButton = document.createElement("button");

    startButton.id = "begin-sci-intro";
    startButton.textContent = "Begin voice introduction";

    profileContent.appendChild(startButton);

    const nameMicButton = document.createElement("button");

    nameMicButton.id = "name-mic-button";
    nameMicButton.textContent = "🎙 Say your name";
    nameMicButton.hidden = true;

    profileContent.appendChild(nameMicButton);


    // =====================================
    // SCI INTRODUCTION
    // =====================================

    function startIntroduction() {

        if (introductionStarted) return;

        introductionStarted = true;

        startButton.hidden = true;

        if (profileQuestion) {
            profileQuestion.textContent = "";
        }

        speak(
            introduction + " Before we begin, what is your name?",
            () => {

                nameMicButton.hidden = false;

                if (profileQuestion) {
                    profileQuestion.textContent =
                        "Tap the microphone and say your name.";
                }
            }
        );
    }

    startButton.addEventListener(
        "click",
        startIntroduction
    );


    // =====================================
    // PROFILE COMPLETION
    // =====================================

    function openMainApp(name) {

        profileScreen.hidden = true;
        mainApp.hidden = false;

        if (greeting) {
            greeting.textContent = "Welcome, " + name + ".";
        }

        const verified =
            document.getElementById("profile-verified");

        if (verified) {

            verified.hidden = false;

            // Checkmark inside the geoid

            verified.style.position = "absolute";
            verified.style.left = "50%";
            verified.style.top = "50%";
            verified.style.right = "auto";

            verified.style.transform =
                "translate(-50%, -50%)";

            verified.style.zIndex = "6";
        }

        speak(
            "Welcome to SAMNEX, " +
            name +
            ". Your profile setup is complete."
        );
    }


    // =====================================
    // VOICE RECOGNITION
    // =====================================

    function prepareRecognition() {

        if (!SpeechRecognition) return false;

        if (!recognition) {

            recognition = new SpeechRecognition();

            recognition.lang = "en-US";
            recognition.continuous = false;
            recognition.interimResults = false;

            recognition.onstart = () => {

                if (voiceStatus) {
                    voiceStatus.textContent = "LISTENING...";
                }

                if (
                    nameMicButton &&
                    !profileScreen.hidden
                ) {
                    nameMicButton.textContent = "LISTENING...";
                }
            };


            recognition.onresult = event => {

                const transcript =
                    event.results[0][0].transcript.trim();

                const words = transcript.toLowerCase();


                // NAME RECOGNITION

                if (recognitionMode === "name") {

                    const name = transcript.replace(
                        /^(my name is|i am|i'm)\s+/i,
                        ""
                    ).trim();

                    if (!name) {

                        speak(
                            "I didn't catch your name. Please try again."
                        );

                        return;
                    }

                    try {

                        localStorage.setItem(
                            "samnexUserName",
                            name
                        );

                        localStorage.setItem(
                            "samnexProfileComplete",
                            "true"
                        );

                    } catch (error) {

                        console.warn(
                            "Profile could not be saved."
                        );
                    }

                    openMainApp(name);

                    return;
                }


                // SHAPE COMMANDS

                if (voiceStatus) {
                    voiceStatus.textContent =
                        "YOU SAID: " + transcript;
                }

                // EMPHASIZE MUST COME FIRST

                if (!words.includes("emphasize")) {

                    speak(
                        "To change my appearance, say Emphasize before the shape you want."
                    );

                    return;
                }

                if (words.includes("circle")) {

                    setShape("circle");

                    speak("Emphasizing circle form.");

                } else if (words.includes("triangle")) {

                    setShape("triangle");

                    speak("Emphasizing triangle form.");

                } else if (words.includes("satellite")) {

                    setShape("satellite");

               
