
// ==========================================
// HAPPY BIRTHDAY DRUSHYUUU ♡
// ==========================================

// WEBSITE SECTIONS
const welcome = document.getElementById("welcome");
const cakeSection = document.getElementById("cake-section");
const giftsSection = document.getElementById("gifts-section");
const photosSection = document.getElementById("photos-section");
const letterSection = document.getElementById("letter-section");

function showSection(section) {
  document.querySelectorAll(".content-section").forEach(item => {
    item.classList.add("hidden");
  });

  welcome.classList.add("hidden");
  section.classList.remove("hidden");

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ==========================================
// 1. WELCOME SCREEN
// ==========================================

document.getElementById("startButton").addEventListener("click", () => {
  showSection(cakeSection);
});

// ==========================================
// 2. BIRTHDAY CAKE - 16 CANDLES
// ==========================================

const candles = document.querySelectorAll(".candle");
const blowButton = document.getElementById("blowButton");
const micButton = document.getElementById("micButton");
const candleMessage = document.getElementById("candleMessage");
const toGiftsButton = document.getElementById("toGiftsButton");

let candlesBlown = false;

function blowOutCandles() {
  if (candlesBlown) return;

  candlesBlown = true;

  candles.forEach((candle, index) => {
    setTimeout(() => {
      candle.classList.add("out");
    }, index * 90);
  });

  candleMessage.textContent =
    "Your 16 candles are glowing memories now. Happy 16th Birthday! ♡";

  blowButton.textContent = "Candles blown! ♡";
  blowButton.disabled = true;
  micButton.disabled = true;
  micButton.textContent = "Wish made!";

  toGiftsButton.classList.remove("hidden");
}

blowButton.addEventListener("click", blowOutCandles);

// MICROPHONE BLOW DETECTION

micButton.addEventListener("click", async () => {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    candleMessage.textContent =
      "Microphone unavailable. Use the manual button instead!";
    return;
  }

  let stream;
  let audioContext;
  let checkSound;
  let timeout;

  try {
    candleMessage.textContent =
      "Allow microphone access and gently blow towards your microphone!";

    stream = await navigator.mediaDevices.getUserMedia({ audio: true });

    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;

    audioContext = new AudioContextClass();
    await audioContext.resume();

    const microphone = audioContext.createMediaStreamSource(stream);
    const analyser = audioContext.createAnalyser();

    analyser.fftSize = 512;
    microphone.connect(analyser);

    const data = new Uint8Array(analyser.fftSize);
    let detected = false;

    function stopListening() {
      clearInterval(checkSound);
      clearTimeout(timeout);
      stream.getTracks().forEach(track => track.stop());
      audioContext.close();
    }

    checkSound = setInterval(() => {
      analyser.getByteTimeDomainData(data);

      let sum = 0;

      for (let i = 0; i < data.length; i++) {
        const value = (data[i] - 128) / 128;
        sum += value * value;
      }

      const volume = Math.sqrt(sum / data.length);

      if (volume > 0.12 && !detected) {
        detected = true;
        stopListening();
        blowOutCandles();
      }
    }, 100);

    timeout = setTimeout(() => {
      if (!detected) {
        stopListening();
        candleMessage.textContent =
          "No blowing detected. You can use the manual button!";
      }
    }, 15000);

  } catch (error) {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }

    if (audioContext) audioContext.close();

    candleMessage.textContent =
      "Microphone permission unavailable. Use the manual button!";
  }
});

toGiftsButton.addEventListener("click", () => {
  showSection(giftsSection);
});

// ==========================================
// 3. ORIGINAL BACKGROUND MUSIC
// ==========================================

let musicContext = null;
let musicPlaying = false;
let musicTimer = null;
let noteIndex = 0;

const musicButton = document.getElementById("musicButton");

const melody = [
  261.63, 329.63, 392.00, 329.63,
  293.66, 349.23, 440.00, 349.23,
  261.63, 329.63, 392.00, 523.25,
  440.00, 392.00, 329.63, 293.66
];

function playNote(frequency) {
  if (!musicContext) return;

  const oscillator = musicContext.createOscillator();
  const gain = musicContext.createGain();

  oscillator.type = "sine";
  oscillator.frequency.value = frequency;

  gain.gain.setValueAtTime(0.0001, musicContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(
    0.045,
    musicContext.currentTime + 0.15
  );
  gain.gain.exponentialRampToValueAtTime(
    0.0001,
    musicContext.currentTime + 1.1
  );

  oscillator.connect(gain);
  gain.connect(musicContext.destination);

  oscillator.start();
  oscillator.stop(musicContext.currentTime + 1.2);
}

musicButton.addEventListener("click", async () => {
  const AudioContextClass =
    window.AudioContext || window.webkitAudioContext;

  if (!musicContext) {
    musicContext = new AudioContextClass();
  }

  if (!musicPlaying) {
    await musicContext.resume();

    musicPlaying = true;
    musicButton.textContent = "♫ Pause Music";

    musicTimer = setInterval(() => {
      playNote(melody[noteIndex]);
      noteIndex = (noteIndex + 1) % melody.length;
    }, 550);

  } else {
    musicPlaying = false;
    clearInterval(musicTimer);

    await musicContext.suspend();
    musicButton.textContent = "♫ Play Music";
  }
});

// ==========================================
// 4. ALL 18 PERSONAL GIFT BOXES
// ==========================================

const gifts = [
  {
    title: "Our Little Future",
    message: "we are going be married someday remeber the year 2034."
  },
  {
    title: "A Virtual Hug",
    message: "i am sending you the biggest virtual hug and a small kiss hehe"
  },
  {
    title: "Our First Conversation",
    message: "remember the day we met and i asked you, \"you love doing romace\""
  },
  {
    title: "My Birthday Wish for You",
    message: "i wish for you to be happy all the time"
  },
  {
    title: "Good Morning, Sunshine",
    message: "i hope my everyday \"good mowrning\" make you smile and happy"
  },
  {
    title: "By Your Side",
    message: "may you fulfil you future wishes and dont forget i am with you throughout our journey"
  },
  {
    title: "A Memory to Remember",
    message: "remeber the night we had argued so much and we still are together"
  },
  {
    title: "Your Favourite Flower",
    message: "Like your favourite flower, you should bloom everyday 🌹"
  },
  {
    title: "A Brighter Day",
    message: "talking to you make my day slight lighter and brighter"
  },
  {
    title: "Your Special Day",
    message: "today 26 dec is your best day and you must enjoy every moment of today without being sad"
  },
  {
    title: "The 60 Rupees Debt",
    message: "dont forget about the 60rs i owe you 😁"
  },
  {
    title: "The Chocolate Promise",
    message: "also dont forget you have to give me a choci"
  },
  {
    title: "A Little Reminder",
    message: "take enough sleep 'Kumbhkaran'"
  },
  {
    title: "Our Eiffel Tower Dance",
    message: "dont forget about the dance we had to do in front of eifeel tower"
  },
  {
    title: "My BMW",
    message: "and also dont forget you're going to buy me a BMW 😁😋"
  },
  {
    title: "A Beautiful Future",
    message: "May the coming year bring new adventures, learning and wonderful memories."
  },
  {
    title: "One More Smile",
    message: "Here's one more reason to smile today. Happy Birthday!"
  },
  {
    title: "The Final Surprise",
    message: "There is one more surprise waiting for you. Open the letter at the end! ♡"
  }
];

// GIFT BOX INTERACTIONS

const giftBoxes = document.querySelectorAll(".gift-box");
const giftModal = document.getElementById("giftModal");
const closeGift = document.getElementById("closeGift");

const modalGiftIcon = document.getElementById("modalGiftIcon");
const modalGiftNumber = document.getElementById("modalGiftNumber");
const modalGiftTitle = document.getElementById("modalGiftTitle");
const modalGiftMessage = document.getElementById("modalGiftMessage");

const giftProgress = document.getElementById("giftProgress");

let openedGifts = new Set();

giftBoxes.forEach((box, index) => {
  box.addEventListener("click", () => {
    const gift = gifts[index];

    if (!gift) return;

    openedGifts.add(index);

    modalGiftIcon.textContent = "🎁";
    modalGiftNumber.textContent = `Surprise ${index + 1} of 18`;
    modalGiftTitle.textContent = gift.title;
    modalGiftMessage.textContent = gift.message;

    giftModal.classList.remove("hidden");

    giftProgress.textContent =
      `${openedGifts.size} of 18 surprises opened ♡`;
  });
});

closeGift.addEventListener("click", () => {
  giftModal.classList.add("hidden");
});

giftModal.addEventListener("click", event => {
  if (event.target === giftModal) {
    giftModal.classList.add("hidden");
  }
});

// CONTINUE TO PHOTOS

document.getElementById("toPhotosButton").addEventListener("click", () => {
  showSection(photosSection);
});

// ==========================================
// 5. PHOTO GALLERY
// ==========================================

document.querySelectorAll(".photo-card img").forEach(image => {
  image.addEventListener("error", () => {
    image.style.display = "none";
    image.parentElement.classList.add("photo-placeholder");
  });
});

document.getElementById("toLetterButton").addEventListener("click", () => {
  showSection(letterSection);
});

// ==========================================
// 6. YOUR PERSONAL BIRTHDAY LETTER
// ==========================================

const envelope = document.getElementById("envelope");
const finalLetter = document.getElementById("finalLetter");

// Your letter, preserved exactly as written.
const birthdayLetter = `Happy 16th birthday Drushyuu

i just want to say i love you so much and will love you so much. some ups and down will come but my love towards you would never become less. i make fun of you sometimes and thats just my behaviour and i will also say sorry for every mistakes i have made so far and i also would like you to be happy forever and also feel free to ask me something i will be there everytime and yes i wont stop forgetting to msg you good nini 😁😛`;

finalLetter.textContent = birthdayLetter;
finalLetter.style.whiteSpace = "pre-line";

envelope.addEventListener("click", () => {
  envelope.classList.add("opened");
  finalLetter.classList.remove("hidden");

  envelope.querySelector("button")?.setAttribute("disabled", "true");
});

// ==========================================
// 7. FLOATING HEARTS AND SPARKLES
// ==========================================

const floatingHearts = document.getElementById("floatingHearts");

const heartSymbols = ["♡", "♥", "💕", "✧", "❤"];

function createHeart() {
  const heart = document.createElement("span");

  heart.className = "heart";
  heart.textContent =
    heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

  heart.style.left = Math.random() * 100 + "%";
  heart.style.animationDuration = 6 + Math.random() * 7 + "s";
  heart.style.fontSize = 12 + Math.random() * 18 + "px";
  heart.style.opacity = 0.3 + Math.random() * 0.5;

  floatingHearts.appendChild(heart);

  setTimeout(() => heart.remove(), 14000);
}

setInterval(createHeart, 700);

// ==========================================
// 8. INITIAL WEBSITE STATE
// ==========================================

welcome.classList.remove("hidden");

[cakeSection, giftsSection, photosSection, letterSection].forEach(section => {
  section.classList.add("hidden");
});

console.log("Happy 16th Birthday Drushyuuu! ♡");

