
document.addEventListener("DOMContentLoaded", () => {
  // ==========================================
  // SAMNEX SCI — CENTRAL INTELLIGENCE
  // ==========================================

  const $ = (id) => document.getElementById(id);

  const introScreen = $("intro-screen");
  const introCanvas = $("electric-canvas");
  const profileScreen = $("profile-screen");
  const mainApp = $("main-app");
  const geoid = $("sci-geoid");
  const geoidCanvas = $("geoid-canvas");

  let userName = localStorage.getItem("sci-user-name") || "";
  let selectedVoice = localStorage.getItem("sci-voice") || "samnex";
  let recognition = null;
  let recording = null;
  let recordedChunks = [];
  let recordedVoice = null;
  let isListening = false;
  let introFinished = false;

  const SCI_INTRO =
    "I'm SCI, SAMNEX Central Intelligence, made to support, associate and develop a new generation of intelligences for the world. I'm a well built SAMNEX project with the ability to perform unlimited tasks.";

  // ==========================================
  // CREATE CONTROLS IF THEY ARE NOT IN HTML
  // ==========================================

  function createElement(tag, id, parent, text) {
    let element = $(id);

    if (!element) {
      element = document.createElement(tag);
      element.id = id;
      parent.appendChild(element);
    }

    if (text) element.textContent = text;
    return element;
  }

  const introParent = introScreen || document.body;
  const profileParent = profileScreen || document.body;
  const appParent = mainApp || document.body;

  const startButton = createElement(
    "button",
    "sci-start-button",
    introParent,
    "Begin SCI Introduction"
  );

  const nameButton = createElement(
    "button",
    "sci-name-button",
    profileParent,
    "🎙 Say your name"
  );

  const voicePanel = createElement(
    "section",
    "sci-voice-panel",
    appParent
  );

  const voiceTitle = createElement(
    "h3",
    "sci-voice-title",
    voicePanel,
    "SAMNEX Voice Control"
  );

  const voiceSelect = createElement(
    "select",
    "sci-voice-select",
    voicePanel
  );

  const recordButton = createElement(
    "button",
    "sci-record-button",
    voicePanel,
    "Record my voice"
  );

  const recordStatus = createElement(
    "p",
    "sci-record-status",
    voicePanel,
    "Record a voice sample to save it in this session."
  );

  const shapeStatus = createElement(
    "p",
    "sci-shape-status",
    appParent,
    "Say Emphasize followed by a shape."
  );

  // ==========================================
  // BASIC STYLES
  // ==========================================

  const style = document.createElement("style");

  style.textContent = `
    #sci-start-button,
    #sci-name-button,
    #sci-record-button,
    #sci-voice-select {
      background: linear-gradient(120deg,#28105f,#0758a8);
      color: white;
      border: 1px solid #7b5cff;
      border-radius: 14px;
      padding: 13px 19px;
      font-size: 15px;
      margin: 10px;
    }

    #sci-start-button,
    #sci-name-button,
    #sci-record-button {
      cursor: pointer;
    }

    #sci-voice-panel {
      padding: 15px;
      margin: 15px auto;
      max-width: 420px;
      border: 1px solid #5942bb;
      border-radius: 18px;
      background: rgba(12,10,35,.85);
      color: white;
      text-align: center;
    }

    #sci-voice-panel h3 {
      color: #a99aff;
    }

    #sci-shape-status,
    #sci-record-status {
      color: #a9c9ff;
      text-align: center;
    }

    #sci-geoid {
      transition:
        clip-path .6s ease,
        border-radius .6s ease,
        transform .5s ease,
        filter .3s ease;
    }

    #sci-geoid.is-speaking {
      animation: sci-react .65s ease-in-out infinite alternate;
      filter: drop-shadow(0 0 18px #6d42ff);
    }

    @keyframes sci-react {
      from { transform: scale(1); }
      to { transform: scale(1.07); }
    }

    #sci-geoid.shape-circle {
      border-radius: 50%;
      clip-path: none;
    }

    #sci-geoid.shape-triangle {
      border-radius: 0;
      clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
    }

    #sci-geoid.shape-pyramid {
      border-radius: 0;
      clip-path: polygon(50% 0%, 100% 100%, 0% 100%);
    }

    #sci-geoid.shape-square {
      border-radius: 12px;
      clip-path: none;
    }

    #sci-geoid.shape-hexagon {
      border-radius: 0;
      clip-path: polygon(
        25% 0%,75% 0%,100% 50%,
        75% 100%,25% 100%,0% 50%
      );
    }

    #sci-geoid.shape-diamond {
      border-radius: 0;
      clip-path: polygon(50% 0%,100% 50%,50% 100%,0% 50%);
    }

    #sci-geoid.shape-star {
      border-radius: 0;
      clip-path: polygon(
        50% 0%,61% 35%,98% 35%,68% 57%,
        79% 95%,50% 72%,21% 95%,32% 57%,
        2% 35%,39% 35%
      );
    }

    #sci-geoid.shape-satellite {
      border-radius: 15%;
      clip-path: none;
      box-shadow:
        -55px 0 0 -12px #347bff,
        55px 0 0 -12px #347bff,
        0 0 25px #6e48ff;
    }

    .sci-geoid-eyes {
      display: none;
      position: absolute;
      top: 38%;
      left: 50%;
      transform: translateX(-50%);
      gap: 25px;
      z-index: 5;
    }

    #sci-geoid.has-eyes .sci-geoid-eyes {
      display: flex;
    }

    .sci-geoid-eyes span {
      display: block;
      width: 11px;
      height: 16px;
      background: #fff;
      border-radius: 50%;
      box-shadow: 0 0 10px #62caff;
      animation: sci-blink 4s infinite;
    }

    @keyframes sci-blink {
      0%, 92%, 100% { transform: scaleY(1); }
      95% { transform: scaleY(.1); }
    }

    #profile-verified.sci-visible {
      display: block !important;
      position: absolute !important;
      left: 72% !important;
      top: 70% !important;
      right: auto !important;
      transform: translate(-50%,-50%) !important;
      z-index: 20;
      color: #fff;
      background: #087bff;
      border-radius: 50%;
      padding: 5px 8px;
      box-shadow: 0 0 15px #087bff;
    }

    #intro-screen.sci-hidden,
    #profile-screen.sci-hidden {
      display: none !important;
    }

    #main-app.sci-hidden {
      display: none !important;
    }
  `;

  document.head.appendChild(style);

  // Add eyes to geoid
  if (geoid && !geoid.querySelector(".sci-geoid-eyes")) {
    const eyes = document.createElement("div");
    eyes.className = "sci-geoid-eyes";
    eyes.innerHTML = "<span></span><span></span>";
    geoid.appendChild(eyes);
  }

  // ==========================================
  // MOTHERBOARD AND ROBOT BRAIN INTRO
  // ==========================================

  let introCtx;
  let introWidth = 0;
  let introHeight = 0;
  let introFrame = 0;
  let introParticles = [];

  function resizeIntro() {
    if (!introCanvas) return;

    const rect = introCanvas.getBoundingClientRect();

    introWidth = rect.width || window.innerWidth;
    introHeight = rect.height || window.innerHeight;

    introCanvas.width = introWidth * devicePixelRatio;
    introCanvas.height = introHeight * devicePixelRatio;

    introCtx = introCanvas.getContext("2d");
    introCtx.scale(devicePixelRatio, devicePixelRatio);
  }

  function createIntroParticles() {
    introParticles = [];

    for (let i = 0; i < 100; i++) {
      introParticles.push({
        angle: Math.random() * Math.PI * 2,
        distance: 30 + Math.random() * 230,
        speed: .004 + Math.random() * .012,
        size: 1 + Math.random() * 3
      });
    }
  }

  function drawMotherboard(time) {
    const ctx = introCtx;
    const cx = introWidth / 2;
    const cy = introHeight / 2;

    ctx.fillStyle = "#030510";
    ctx.fillRect(0, 0, introWidth, introHeight);

    // Motherboard circuit lines
    ctx.strokeStyle = "rgba(46,115,255,.65)";
    ctx.lineWidth = 2;

    for (let i = 0; i < 18; i++) {
      const y = (i / 18) * introHeight;
      const offset = Math.sin(time * .001 + i) * 35;

      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(cx - 70 + offset, y);
      ctx.lineTo(cx, cy);
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(introWidth, y);
      ctx.lineTo(cx + 70 - offset, y);
      ctx.lineTo(cx, cy);
      ctx.stroke();
    }

    // Circuit nodes
    for (let i = 0; i < 45; i++) {
      const x = (i * 83) % introWidth;
      const y = (i * 57) % introHeight;

      ctx.fillStyle = i % 2 ? "#8c55ff" : "#22c8ff";
      ctx.fillRect(x, y, 4, 4);
    }

    // Moving electricity
    introParticles.forEach((p) => {
      p.angle += p.speed;

      const x = cx + Math.cos(p.angle) * p.distance;
      const y = cy + Math.sin(p.angle) * p.distance * .65;

      ctx.beginPath();
      ctx.arc(x, y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = "#62eaff";
      ctx.shadowBlur = 15;
      ctx.shadowColor = "#168cff";
      ctx.fill();
      ctx.shadowBlur = 0;
    });

    // Central energy processor
    const glow = 18 + Math.sin(time * .006) * 8;

    ctx.beginPath();
    ctx.arc(cx, cy, glow, 0, Math.PI * 2);
    ctx.fillStyle = "#70eaff";
    ctx.shadowBlur = 35;
    ctx.shadowColor = "#4a55ff";
    ctx.fill();
    ctx.shadowBlur = 0;
  }

  function drawRobotBrain(time) {
    const ctx = introCtx;
    const cx = introWidth / 2;
    const cy = introHeight / 2;

    const scale = Math.min(introWidth, introHeight) / 430;
    const pulse = 1 + Math.sin(time * .004) * .025;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale * pulse, scale * pulse);

    // Mechanical brain outline
    ctx.beginPath();
    ctx.moveTo(-5, -115);
    ctx.bezierCurveTo(-100, -150, -145, -55, -105, 5);
    ctx.bezierCurveTo(-140, 95, -50, 125, -5, 105);
    ctx.bezierCurveTo(50, 130, 140, 75, 105, 5);
    ctx.bezierCurveTo(145, -65, 85, -145, 5, -115);

    ctx.closePath();
    ctx.lineWidth = 7;
    ctx.strokeStyle = "#8b6cff";
    ctx.shadowBlur = 25;
    ctx.shadowColor = "#347cff";
    ctx.stroke();
    ctx.shadowBlur = 0;

    // Brain mechanical sections
    ctx.strokeStyle = "#39d8ff";
    ctx.lineWidth = 3;

    for (let i = 0; i < 7; i++) {
      ctx.beginPath();
      ctx.moveTo(-90 + i * 25, -65);
      ctx.lineTo(-45 + i * 15, -15);
      ctx.lineTo(-75 + i * 22, 55);
      ctx.stroke();
    }

    // Central processor
    ctx.fillStyle = "#161d4b";
    ctx.fillRect(-35, -35, 70, 70);

    ctx.strokeStyle = "#5beaff";
    ctx.strokeRect(-35, -35, 70, 70);

    ctx.fillStyle = "#b5faff";
    ctx.fillRect(-12, -12, 24, 24);

    // Electric connections
    for (let i = 0; i < 16; i++) {
      const angle = (i / 16) * Math.PI * 2;
      const x = Math.cos(angle) * 115;
      const y = Math.sin(angle) * 90;

      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fillStyle = "#6df5ff";
      ctx.fill();
    }

    ctx.restore();
  }

  function animateIntro(time) {
    if (!introCtx) return;

    drawMotherboard(time);

    const elapsed = time - introFrame;

    if (elapsed > 2500) {
      drawRobotBrain(time);
    }

    requestAnimationFrame(animateIntro);
  }

  function startIntroAnimation() {
    if (!introCanvas) return;

    resizeIntro();
    createIntroParticles();
    introFrame = performance.now();

    requestAnimationFrame(animateIntro);
  }

  window.addEventListener("resize", resizeIntro);

  // ==========================================
  // SCI SPEAKING SYSTEM
  // ==========================================

  function getDeviceVoices() {
    return window.speechSynthesis
      ? window.speechSynthesis.getVoices()
      : [];
  }

  function chooseVoice() {
    const voices = getDeviceVoices();

    if (!voices.length) return null;

    if (selectedVoice === "male") {
      return voices.find(v =>
        /male|david|mark|daniel|james/i.test(v.name)
      ) || voices.find(v => /^en/i.test(v.lang));
    }

    if (selectedVoice === "female") {
      return voices.find(v =>
        /female|zira|samantha|victoria|karen/i.test(v.name)
      ) || voices.find(v => /^en/i.test(v.lang));
    }

    return voices.find(v =>
      /google.*english|natural|neural/i.test(v.name)
    ) || voices.find(v => /^en/i.test(v.lang)) || voices[0];
  }

  function speak(message, callback) {
    if (!("speechSynthesis" in window)) {
      alert("Speech is not supported by this browser.");
      return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(message);
    const voice = chooseVoice();

    if (voice) utterance.voice = voice;

    utterance.rate = 1;
    utterance.pitch = selectedVoice === "female" ? 1.12 : 1;
    utterance.volume = 1;

    if (geoid) geoid.classList.add("is-speaking");

    utterance.onend = () => {
      if (geoid) geoid.classList.remove("is-speaking");
      if (callback) callback();
    };

    utterance.onerror = () => {
      if (geoid) geoid.classList.remove("is-speaking");
    };

    window.speechSynthesis.speak(utterance);
  }

  // ==========================================
  // INTRODUCTION BEFORE NAME
  // ==========================================

  function showProfileScreen() {
    if (introScreen) introScreen.classList.add("sci-hidden");
    if (profileScreen) profileScreen.classList.remove("sci-hidden");
    if (mainApp) mainApp.classList.add("sci-hidden");

    const question = $("profile-question");

    if (question) {
      question.textContent = "What is your name?";
    }

    nameButton.style.display = "inline-block";
  }

  function beginSCI() {
    speak(
      SCI_INTRO + " Before we begin, may I know your name?",
      () => showProfileScreen()
    );
  }

  startButton.addEventListener("click", beginSCI);

  // ==========================================
  // VOICE NAME RECOGNITION
  // ==========================================

  function startNameRecognition() {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      speak("Voice recognition is not supported in this browser. Please try Chrome on Android.");
      return;
    }

    recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

    nameButton.textContent = "Listening...";

    recognition.onresult = (event) => {
      let name = event.results[0][0].transcript.trim();

      name = name.replace(
        /^(my name is|i am|i'm|it's|it is)\s+/i,
        ""
      );

      if (!name) {
        speak("I didn't catch your name. Please try again.");
        nameButton.textContent = "🎙 Say your name";
        return;
      }

      userName = name;

      localStorage.setItem("sci-user-name", userName);

      openMainApp();
    };

    recognition.onerror = () => {
      nameButton.textContent = "🎙 Try again";
      speak("I couldn't hear you clearly. Please try again.");
    };

    recognition.onend = () => {
      nameButton.textContent = "🎙 Say your name";
    };

    recognition.start();
  }

  nameButton.addEventListener("click", startNameRecognition);

  // ==========================================
  // OPEN MAIN SCI
  // ==========================================

  function openMainApp() {
    if (profileScreen) profileScreen.classList.add("sci-hidden");
    if (introScreen) introScreen.classList.add("sci-hidden");
    if (mainApp) mainApp.classList.remove("sci-hidden");

    const greeting = $("sci-greeting");

    if (greeting) {
      greeting.textContent = "Welcome, " + userName + ".";
    }

    const mark = $("profile-verified");

    if (mark) {
      mark.textContent = "✓";
      mark.classList.add("sci-visible");
    }

    speak("Welcome, " + userName + ". Your SCI profile is ready.");
  }

  // ==========================================
  // SHAPE CONTROL
  // ==========================================

  function setShape(shape) {
    if (!geoid) return;

    const shapes = [
      "geoid",
      "circle",
      "triangle",
      "pyramid",
      "satellite",
      "square",
      "hexagon",
      "diamond",
      "star"
    ];

    if (!shapes.includes(shape)) {
      speak("I don't have that shape design yet. Try circle, triangle, pyramid, satellite, square, hexagon, diamond or star.");
      return;
    }

    geoid.classList.remove(
      ...shapes.map(s => "shape-" + s)
    );

    geoid.classList.remove("has-eyes");

    if (shape === "geoid") {
      geoid.classList.add("shape-geoid");
    } else {
      geoid.classList.add("shape-" + shape);
    }

    if (shape === "circle" || shape === "triangle") {
      geoid.classList.add("has-eyes");
    }

    shapeStatus.textContent = "SCI shape: " + shape;

    speak("Changing my form to " + shape + ".");
  }

  // ==========================================
  // EMPHASIZE VOICE COMMAND
  // ==========================================

  function handleVoiceCommand(transcript) {
    const words = transcript.toLowerCase().trim();

    if (!words.includes("emphasize")) {
      speak("Say Emphasize first before telling me which shape to become.");
      return;
    }

    const commands = [
      ["circle", "circle"],
      ["triangle", "triangle"],
      ["pyramid", "pyramid"],
      ["satellite", "satellite"],
      ["square", "square"],
      ["hexagon", "hexagon"],
      ["diamond", "diamond"],
      ["star", "star"],
      ["geoid", "geoid"]
    ];

    for (const [word, shape] of commands) {
      if (words.includes(word)) {
        setShape(shape);
        return;
      }
    }

    speak("I heard Emphasize, but I need the name of the shape.");
  }

  // ==========================================
  // MAIN VOICE BUTTON
  // ==========================================

  const voiceButton = $("voice-btn");

  if (voiceButton) {
    voiceButton.addEventListener("click", () => {
      const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

      if (!SpeechRecognition) {
        speak("Voice recognition is not supported in this browser.");
        return;
      }

      if (isListening) return;

      recognition = new SpeechRecognition();
      recognition.lang = "en-US";
      recognition.continuous = false;
      recognition.interimResults = false;

      isListening = true;

      const voiceStatus = $("voice-status");

      if (voiceStatus) {
        voiceStatus.textContent = "SCI is listening...";
      }

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        handleVoiceCommand(transcript);
      };

      recognition.onerror = () => {
        if (voiceStatus) {
          voiceStatus.textContent = "Voice recognition failed. Try again.";
        }
      };

      recognition.onend = () => {
        isListening = false;

        if (voiceStatus) {
          voiceStatus.textContent = "Tap the microphone to speak.";
        }
      };

      recognition.start();
    });
  }

  // ==========================================
  // VOICE CONTROL
  // ==========================================

  function populateVoices() {
    if (!voiceSelect) return;

    const voices = getDeviceVoices();

    voiceSelect.innerHTML = "";

    const options = [
      ["samnex", "SAMNEX Voice (default)"],
      ["male", "Male device voice"],
      ["female", "Female device voice"]
    ];

    options.forEach(([value, label]) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = label;
      voiceSelect.appendChild(option);
    });

    voiceSelect.value = selectedVoice;
  }

  voiceSelect.addEventListener("change", () => {
    selectedVoice = voiceSelect.value;
    localStorage.setItem("sci-voice", selectedVoice);

    speak("Voice preference updated.");
  });

  if ("speechSynthesis" in window) {
    speechSynthesis.onvoiceschanged = populateVoices;
  }

  populateVoices();

  // ==========================================
  // RECORD USER VOICE SAMPLE
  // ==========================================

  recordButton.addEventListener("click", async () => {
    if (!navi
