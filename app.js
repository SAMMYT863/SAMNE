
document.addEventListener("DOMContentLoaded", () => {
    const intro = document.getElementById("intro-screen");
    const introCanvas = document.getElementById("electric-canvas");
    const profileScreen = document.getElementById("profile-screen");
    const mainApp = document.getElementById("main-app");
    const introStatus = document.getElementById("intro-status");

    const geoid = document.getElementById("sci-geoid");
    const geoidCanvas = document.getElementById("geoid-canvas");
    const sciStatus = document.getElementById("sci-status");
    const greeting = document.getElementById("sci-greeting");

    if (!intro || !introCanvas || !profileScreen || !mainApp) {
        console.error("SAMNEX SCI: Required HTML elements are missing.");
        return;
    }

    const introCtx = introCanvas.getContext("2d");
    const geoidCtx = geoidCanvas ? geoidCanvas.getContext("2d") : null;

    let introParticles = [];
    let geoidParticles = [];
    let introStart = null;
    let introFinished = false;
    let animationFrame = null;
    let speaking = false;
    let recognition = null;

    const introduction =
        "Hi, I'm SCI, SAMNEX Central Intelligence, created to perform a wide range of functions and help build a new generation of better intelligence. I'm here to assist, create, learn, explore and help you accomplish more. Welcome to SAMNEX.";

    // ---------------------------------
    // CANVAS SETUP
    // ---------------------------------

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

    // ---------------------------------
    // BRAIN FORMING INTRO
    // ---------------------------------

    function createIntroBrain() {
        const w = introCanvas.clientWidth;
        const h = introCanvas.clientHeight;

        introParticles = [];

        const cx = w / 2;
        const cy = h * 0.43;

        const rx = Math.min(w * 0.30, 145);
        const ry = Math.min(h * 0.20, 115);

        for (let i = 0; i < 240; i++) {
            const angle = Math.random() * Math.PI * 2;
            const radius = Math.sqrt(Math.random());

            let x = Math.cos(angle) * radius * rx;
            let y = Math.sin(angle) * radius * ry;

            // Slight indentation between the two hemispheres
            x += Math.sin(y / ry * Math.PI) * 7 * Math.sign(x);

            introParticles.push({
                x: Math.random() * w,
                y: Math.random() * h,
                targetX: cx + x,
                targetY: cy + y,
                size: Math.random() * 2 + 0.8,
                phase: Math.random() * Math.PI * 2,
                speed: 0.025 + Math.random() * 0.025
            });
        }
    }

    function drawElectricity(time, cx, cy) {
        const w = introCanvas.clientWidth;
        const h = introCanvas.clientHeight;

        for (let i = 0; i < 7; i++) {
            const angle = time * 0.0015 + i * 0.9;

            const x1 = cx + Math.cos(angle) * w * 0.42;
            const y1 = cy + Math.sin(angle) * h * 0.35;

            const x2 = cx + Math.cos(angle + 1) * 115;
            const y2 = cy + Math.sin(angle + 1) * 85;

            introCtx.beginPath();
            introCtx.moveTo(x1, y1);

            for (let j = 1; j < 12; j++) {
                const p = j / 12;

                introCtx.lineTo(
                    x1 + (x2 - x1) * p + Math.sin(time * 0.02 + j) * 8,
                    y1 + (y2 - y1) * p + Math.cos(time * 0.02 + j) * 8
                );
            }

            introCtx.lineTo(x2, y2);
            introCtx.strokeStyle = "rgba(100,160,255,0.7)";
            introCtx.lineWidth = 1.5;
            introCtx.shadowBlur = 14;
            introCtx.shadowColor = "#7755ff";
            introCtx.stroke();
            introCtx.shadowBlur = 0;
        }
    }

    function drawBrain(time) {
        const w = introCanvas.clientWidth;
        const h = introCanvas.clientHeight;

        introCtx.clearRect(0, 0, w, h);

        const cx = w / 2;
        const cy = h * 0.43;

        drawElectricity(time, cx, cy);

        introParticles.forEach(p => {
            p.x += (p.targetX - p.x) * p.speed;
            p.y += (p.targetY - p.y) * p.speed;

            const pulse = Math.sin(time * 0.003 + p.phase) * 2;

            introCtx.beginPath();
            introCtx.arc(p.x, p.y + pulse, p.size, 0, Math.PI * 2);
            introCtx.fillStyle = "#a99aff";
            introCtx.shadowBlur = 12;
            introCtx.shadowColor = "#765aff";
            introCtx.fill();
            introCtx.shadowBlur = 0;
        });

        for (let i = 0; i < introParticles.length; i++) {
            for (let j = i + 1; j < introParticles.length; j++) {
                const a = introParticles[i];
                const b = introParticles[j];

                const distance = Math.hypot(a.x - b.x, a.y - b.y);

                if (distance < 35) {
                    introCtx.beginPath();
                    introCtx.moveTo(a.x, a.y);
                    introCtx.lineTo(b.x, b.y);
                    introCtx.strokeStyle = "rgba(90,150,255,0.3)";
                    introCtx.lineWidth = 0.7;
                    introCtx.stroke();
                }
            }
        }

        for (let i = 0; i < 20; i++) {
            const angle = time * 0.002 + i * 0.32;

            const x = cx + Math.cos(angle) * 165;
            const y = cy + Math.sin(angle) * 115;

            introCtx.beginPath();
            introCtx.arc(x, y, 2, 0, Math.PI * 2);
            introCtx.fillStyle = "#65caff";
            introCtx.shadowBlur = 15;
            introCtx.shadowColor = "#65caff";
            introCtx.fill();
            introCtx.shadowBlur = 0;
        }
    }

    function finishIntro() {
        if (introFinished) return;

        introFinished = true;

        intro.style.opacity = "0";
        intro.style.transform = "rotateY(90deg)";

        setTimeout(() => {
            intro.style.display = "none";
            profileScreen.hidden = false;

            if (introStatus) {
                introStatus.textContent = "INTELLIGENCE INITIALISED";
            }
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
            introStatus.textContent = "SAMNEX CENTRAL INTELLIGENCE";
        }

        if (elapsed < 9000) {
            animationFrame = requestAnimationFrame(animateIntro);
        } else {
            finishIntro();
        }
    }

    // ---------------------------------
    // SCI GEOID ANIMATION
    // ---------------------------------

    function createGeoidParticles() {
        if (!geoidCanvas) return;

        const w = geoidCanvas.clientWidth;
        const h = geoidCanvas.clientHeight;

        geoidParticles = [];

        for (let i = 0; i < 65; i++) {
            const angle = Math.random() * Math.PI * 2;
            const radius = Math.random() * Math.min(w, h) * 0.38;

            geoidParticles.push({
                angle,
                radius,
                speed: 0.003 + Math.random() * 0.008,
                size: Math.random() * 2 + 1
            });
        }
    }

    function animateGeoid(time) {
        if (!geoidCanvas || !geoidCtx || !geoid) return;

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

            const x = cx + Math.cos(p.angle) * p.radius * pulse;
            const y = cy + Math.sin(p.angle) * p.radius * pulse;

            geoidCtx.beginPath();
            geoidCtx.arc(x, y, p.size, 0, Math.PI * 2);
            geoidCtx.fillStyle = "#76caff";
            geoidCtx.shadowBlur = 10;
            geoidCtx.shadowColor = "#5d72ff";
            geoidCtx.fill();
            geoidCtx.shadowBlur = 0;
        });

        requestAnimationFrame(animateGeoid);
    }

    function setShape(shape) {
        const allowed = ["geoid", "circle", "triangle", "satellite"];

        if (!allowed.includes(shape)) return;

        geoid.dataset.shape = shape;

        document.querySelectorAll(".shape-button").forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.shape === shape
            );
        });

        if (sciStatus) {
            sciStatus.textContent = "SCI FORM: " + shape.toUpperCase();
        }
    }

    // ---------------------------------
    // SCI VOICE
    // ---------------------------------

    function speak(message, onComplete) {
        if (!("speechSynthesis" in window)) {
            if (sciStatus) {
                sciStatus.textContent =
                    "VOICE OUTPUT IS NOT SUPPORTED IN THIS BROWSER";
            }

            if (onComplete) onComplete();
            return;
        }

        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(message);

        utterance.rate = 0.95;
        utterance.pitch = 1.0;
        utterance.volume = 1;

        utterance.onstart = () => {
            speaking = true;

            if (geoid) {
                geoid.classList.add("is-speaking");
            }

            if (sciStatus) {
                sciStatus.textContent = "SCI IS SPEAKING";
            }
        };

        utterance.onend = () => {
            speaking = false;

            if (geoid) {
                geoid.classList.remove("is-speaking");
            }

            if (sciStatus) {
                sciStatus.textContent = "SCI IS READY";
            }

            if (onComplete) onComplete();
        };

        utterance.onerror = () => {
            speaking = false;

            if (geoid) {
                geoid.classList.remove("is-speaking");
            }

            if (sciStatus) {
                sciStatus.textContent = "VOICE UNAVAILABLE";
            }
        };

        window.speechSynthesis.speak(utterance);
    }

    // ---------------------------------
    // INTRODUCTION AND PROFILE
    // ---------------------------------

    let introductionStarted = false;

    function startIntroduction() {
        if (introductionStarted) return;

        introductionStarted = true;

        speak(
            introduction + " Before we begin, what should I call you?"
        );
    }

    // Mobile browsers may require a user tap before speech.
    profileScreen.addEventListener("click", event => {
        if (event.target.id === "user-name") return;
        if (event.target.id === "save-profile-btn") return;
        if (event.target.id === "skip-profile-btn") return;

        startIntroduction();
    });

    const saveButton = document.getElementById("save-profile-btn");
    const skipButton = document.getElementById("skip-profile-btn");
    const nameInput = document.getElementById("user-name");
    const verified = document.getElementById("profile-verified");

    function openMainApp(name, completed) {
        profileScreen.hidden = true;
        mainApp.hidden = false;

        if (name) {
            greeting.textContent = "Welcome, " + name + ".";
        }

        if (verified) {
            verified.hidden = !completed;
        }

        if (completed && name) {
            speak("Welcome to SAMNEX, " + name + ". Your profile setup is complete.");
        }

        if (!completed) {
            speak("Welcome to SAMNEX. You can set up your profile later.");
        }
    }

    if (saveButton) {
        saveButton.addEventListener("click", () => {
            const name = nameInput.value.trim();

            if (!name) {
                nameInput.focus();
                nameInput.placeholder = "Please enter your preferred name";
                return;
            }

            try {
                localStorage.setItem("samnexUserName", name);
                localStorage.setItem("samnexProfileComplete", "true");
            } catch (error) {
                console.warn("Profile could not be saved on this device.");
            }

            openMainApp(name, true);
        });
    }

    if (skipButton) {
        skipButton.addEventListener("click", () => {
            openMainApp("", false);
        });
    }

    // ---------------------------------
    // SHAPE BUTTONS
    // ---------------------------------

    document.querySelectorAll(".shape-button").forEach(button => {
        button.addEventListener("click", () => {
            setShape(button.dataset.shape);
        });
    });

    // ---------------------------------
    // VOICE RECOGNITION
    // ---------------------------------

    const voiceButton = document.getElementById("voice-btn");
    const voiceStatus = document.getElementById("voice-status");

    const SpeechRecognition =
        window.SpeechRecognition || window.webkitSpeechRecognition;

    if (SpeechRecognition) {
        recognition = new SpeechRecognition();

        recognition.lang = "en-US";
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onstart = () => {
            if (voiceStatus) {
                voiceStatus.textContent = "LISTENING...";
            }
        };

        recognition.onresult = event => {
            const transcript =
                event.results[0][0].transcript.toLowerCase();

            if (voiceStatus) {
                voiceStatus.textContent = "YOU SAID: " + transcript;
            }

            if (
                transcript.includes("circle") ||
                transcript.includes("eyes")
            ) {
                setShape("circle");
                speak("Changing to circle form.");
            } else if (transcript.includes("triangle")) {
                setShape("triangle");
                speak("Changing to triangle form.");
            } else if (transcript.includes("satellite")) {
                setShape("satellite");
                speak("Changing to satellite form.");
            } else if (
                transcript.includes("default") ||
                transcript.includes("geoid")
            ) {
                setShape("geoid");
                speak("Returning to my default geoid form.");
            } else {
                speak("I heard you. More assistant functions are being developed.");
            }
        };

        recognition.onerror = () => {
            if (voiceStatus) {
                voiceStatus.textContent =
                    "MICROPHONE UNAVAILABLE. CHECK PERMISSIONS.";
            }
        };

        recognition.onend = () => {
            if (voiceStatus) {
                voiceStatus.textContent = "TALK TO SCI";
            }
        };

    } else if (voiceStatus) {
        voiceStatus.textContent =
            "VOICE RECOGNITION NOT SUPPORTED IN THIS BROWSER";
    }

    if (voiceButton) {
        voiceButton.addEventListener("click", () => {
            if (!recognition) {
                speak("Voice recognition is not supported in this browser.");
                return;
            }

            try {
                recognition.start();
            } catch (error) {
                console.warn("Voice recognition is already running.");
            }
        });
    }

    // ---------------------------------
    // START
    // ---------------------------------

    resizeAll();

    window.addEventListener("resize", resizeAll);

    animationFrame = requestAnimationFrame(animateIntro);

    requestAnimationFrame(animateGeoid);
});
