const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playNote(freq) {
  // Browsers block audio until the user interacts with the page
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }

  const oscillator = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();

  oscillator.type = "triangle"; // Gives a cleaner, flute/piano-like sound
  oscillator.frequency.setValueAtTime(freq, audioCtx.currentTime);

  // Create a volume envelope (fade out) so it doesn't click
  gainNode.gain.setValueAtTime(0.4, audioCtx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1);

  oscillator.connect(gainNode);
  gainNode.connect(audioCtx.destination);

  oscillator.start();
  oscillator.stop(audioCtx.currentTime + 1);
}

// Mouse Click Events
document.querySelectorAll(".key").forEach((key) => {
  key.addEventListener("mousedown", () => {
    playNote(parseFloat(key.dataset.note));
  });
});

// Keyboard Events
window.addEventListener("keydown", (e) => {
  const keyElement = document.querySelector(
    `.key[data-key="${e.key.toLowerCase()}"]`,
  );

  // Check if key exists and isn't already being held down
  if (keyElement && !e.repeat) {
    keyElement.classList.add("active");
    playNote(parseFloat(keyElement.dataset.note));
  }
});

window.addEventListener("keyup", (e) => {
  const keyElement = document.querySelector(
    `.key[data-key="${e.key.toLowerCase()}"]`,
  );
  if (keyElement) {
    keyElement.classList.remove("active");
  }
});
