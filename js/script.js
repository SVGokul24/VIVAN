(() => {
  const fullName = "Siyana Taj";
  const input = document.getElementById("initial");
  const draw = document.getElementById("draw");
  const retry = document.getElementById("retry");
  const hint = document.getElementById("hint");
  let timer;
  function begin() {
    clearInterval(timer);
    input.hidden = true;
    retry.hidden = true;
    draw.querySelectorAll(".name,.butterflies").forEach(el => el.remove());
    const name = document.createElement("span");
    name.className = "name";
    draw.append(name);
    const chars = [...fullName];
    let shown = 0;
    timer = setTimeout(() => {
      timer = setInterval(() => {
        let letter;
        if (shown === 0) {
          letter = document.createElementNS("http://www.w3.org/2000/svg", "svg");
          letter.setAttribute("class", "letter drawn-initial");
          letter.setAttribute("viewBox", "0 0 28 38");
          letter.setAttribute("aria-label", "S");
          const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
          path.setAttribute("d", "M24 5C20 1 9 1 5 5 0 10 4 14 13 18c9 4 13 8 9 13-4 5-15 5-21 1");
          letter.append(path);
        } else {
          letter = document.createElement("span");
          letter.className = "letter";
          letter.textContent = chars[shown] === " " ? "\u00a0" : chars[shown];
        }
        name.append(letter);
        shown++;
        if (shown === chars.length) {
          clearInterval(timer);
          setTimeout(erase, 900);
        }
      }, 170);
    }, 760);
  }
  function erase() {
    const name = draw.querySelector(".name");
    const letters = [...name.children];
    const flock = document.createElement("span");
    flock.className = "butterflies";
    flock.innerHTML = '<span class="butterfly">🦋</span><span class="butterfly">🦋</span><span class="butterfly">🦋</span>';
    draw.append(flock);
    let erased = 0;
    timer = setInterval(() => {
      const index = letters.length - 1 - erased;
      letters[index].classList.add("vanish");
      const drawingWidth = draw.clientWidth;
      const centeredOffset = Math.max(0, (drawingWidth - letters.length * 20) / 2);
      flock.style.left = centeredOffset + Math.max(0, (letters.length - erased) * 20) + "px";
      erased++;
      if (erased >= letters.length) {
        clearInterval(timer);
        setTimeout(() => {
          name.remove();
          flock.remove();
          retry.hidden = false;
          hint.textContent = "உங்கள் அடுத்த பக்கம் காத்திருக்கிறது";
        }, 320);
      }
    }, 330);
  }
  input.addEventListener("input", () => {
    input.value = input.value.slice(-1).toUpperCase();
    if (input.value === "S") begin();
  });
  retry.addEventListener("click", () => { input.value = ""; input.hidden = false; retry.hidden = true; hint.textContent = "ஒரு பெயர்… ஒரு சிறிய உணர்வு"; input.focus(); });
})();

/* ---- Next original script ---- */

(() => {
  const fullName = "Siyana Taj";
  const input = document.getElementById("initial");
  const draw = document.getElementById("draw");
  const retry = document.getElementById("retry");
  const hint = document.getElementById("hint");
  let timer;
  function begin() {
    clearInterval(timer);
    input.hidden = true;
    retry.hidden = true;
    draw.querySelectorAll(".name,.butterflies").forEach(el => el.remove());
    const name = document.createElement("span");
    name.className = "name";
    draw.append(name);
    const chars = [...fullName];
    let shown = 0;
    timer = setTimeout(() => {
      timer = setInterval(() => {
        let letter;
        if (shown === 0) {
          letter = document.createElementNS("http://www.w3.org/2000/svg", "svg");
          letter.setAttribute("class", "letter drawn-initial");
          letter.setAttribute("viewBox", "0 0 28 38");
          letter.setAttribute("aria-label", "S");
          const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
          path.setAttribute("d", "M24 5C20 1 9 1 5 5 0 10 4 14 13 18c9 4 13 8 9 13-4 5-15 5-21 1");
          letter.append(path);
        } else {
          letter = document.createElement("span");
          letter.className = "letter";
          letter.textContent = chars[shown] === " " ? "\u00a0" : chars[shown];
        }
        name.append(letter);
        shown++;
        if (shown === chars.length) {
          clearInterval(timer);
          setTimeout(erase, 900);
        }
      }, 170);
    }, 760);
  }
  function erase() {
    const name = draw.querySelector(".name");
    const letters = [...name.children];
    const flock = document.createElement("span");
    flock.className = "butterflies";
    flock.innerHTML = '<span class="butterfly">🦋</span><span class="butterfly">🦋</span><span class="butterfly">🦋</span>';
    draw.append(flock);
    let erased = 0;
    timer = setInterval(() => {
      const index = letters.length - 1 - erased;
      letters[index].classList.add("vanish");
      const drawingWidth = draw.clientWidth;
      const centeredOffset = Math.max(0, (drawingWidth - letters.length * 20) / 2);
      flock.style.left = centeredOffset + Math.max(0, (letters.length - erased) * 20) + "px";
      erased++;
      if (erased >= letters.length) {
        clearInterval(timer);
        setTimeout(() => {
          name.remove();
          flock.remove();
          retry.hidden = false;
          hint.textContent = "உங்கள் அடுத்த பக்கம் காத்திருக்கிறது";
        }, 320);
      }
    }, 330);
  }
  input.addEventListener("input", () => {
    input.value = input.value.slice(-1).toUpperCase();
    if (input.value === "S") begin();
  });
  retry.addEventListener("click", () => { input.value = ""; input.hidden = false; retry.hidden = true; hint.textContent = "ஒரு பெயர்… ஒரு சிறிய உணர்வு"; input.focus(); });
})();

/* ---- Next original script ---- */

(() => {
      const heights = [18,34,24,48,70,39,57,83,45,27,64,88,52,32,73,43,21,59,80,37,66,29,50,74,33,61,42,85,25,55,71,36,63,46,78,30,58,40];
      function drawWave(id) {
        const host = document.getElementById(id);
        if (!host) return;
        host.innerHTML = heights.map((height, index) => `<i style="--bar-height:${height}%;--bar-delay:${(index % 8) * -0.11}s"></i>`).join("");
      }
      drawWave("waveRathinamo");

      const audio = document.getElementById("audioRathinamo");
      const playButton = document.getElementById("playRathinamo");
      const seek = document.getElementById("seekRathinamo");
      const timer = document.getElementById("timerRathinamo");
      const waveform = document.getElementById("waveRathinamo");
      const fmt = (seconds) => {
        if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
        return `${Math.floor(seconds / 60)}:${Math.floor(seconds % 60).toString().padStart(2,"0")}`;
      };
      const update = () => {
        const duration = Number.isFinite(audio.duration) ? audio.duration : 0;
        const current = audio.currentTime || 0;
        seek.max = String(duration || 1);
        seek.value = String(Math.min(current, duration || 0));
        seek.style.setProperty("--progress", `${duration ? (current / duration) * 100 : 0}%`);
        timer.innerHTML = `${fmt(current)} <span>/</span> ${fmt(duration)}`;
      };
      playButton.addEventListener("click", async () => {
        if (!audio || !playButton) return;
        if (audio.paused) {
          try {
            await audio.play();
          } catch (error) {
            playButton.textContent = "▶";
            playButton.setAttribute("aria-label", "Play Rathinamo");
            timer.innerHTML = "Unable to play audio";
            console.error("Rathinamo playback error:", error);
          }
        } else {
          audio.pause();
        }
      });
      audio.addEventListener("play", () => { playButton.textContent = "Ⅱ"; playButton.setAttribute("aria-label","Pause Rathinamo"); waveform.classList.add("playing"); });
      audio.addEventListener("pause", () => { playButton.textContent = "▶"; playButton.setAttribute("aria-label","Play Rathinamo"); waveform.classList.remove("playing"); });
      audio.addEventListener("ended", () => waveform.classList.remove("playing"));
      audio.addEventListener("timeupdate", update);
      audio.addEventListener("loadedmetadata", update);
      audio.addEventListener("durationchange", update);
      seek.addEventListener("input", () => { audio.currentTime = Number(seek.value); update(); });
    })();

/* ---- Next original script ---- */

(() => {
  const audio = document.getElementById("audioKannukkulle");
  const playButton = document.getElementById("playKannukkulle");
  const seek = document.getElementById("seekKannukkulle");
  const timer = document.getElementById("timerKannukkulle");
  const waveform = document.getElementById("waveKannukkulle");
  const heights = [18,34,24,48,70,39,57,83,45,27,64,88,52,32,73,43,21,59,80,37,66,29,50,74,33,61,42,85,25,55,71,36,63,46,78,30,58,40];
  waveform.innerHTML = heights.map((height,index) => `<i style="--bar-height:${height}%;--bar-delay:${(index % 8) * -0.11}s"></i>`).join("");
  const fmt = seconds => !Number.isFinite(seconds) || seconds < 0 ? "0:00" : `${Math.floor(seconds/60)}:${Math.floor(seconds%60).toString().padStart(2,"0")}`;
  const update = () => {
    const duration = Number.isFinite(audio.duration) ? audio.duration : 0;
    const current = audio.currentTime || 0;
    seek.max = String(duration || 1);
    seek.value = String(Math.min(current, duration || 0));
    seek.style.setProperty("--progress", `${duration ? current/duration*100 : 0}%`);
    timer.innerHTML = `${fmt(current)} <span>/</span> ${fmt(duration)}`;
  };
  playButton.addEventListener("click", () => {
    if (audio.paused) audio.play().catch(() => {});
    else audio.pause();
  });
  audio.addEventListener("play", () => { playButton.textContent = "Ⅱ"; playButton.setAttribute("aria-label","Pause Kannukkulle"); waveform.classList.add("playing"); });
  audio.addEventListener("pause", () => { playButton.textContent = "▶"; playButton.setAttribute("aria-label","Play Kannukkulle"); waveform.classList.remove("playing"); });
  audio.addEventListener("ended", () => { waveform.classList.remove("playing"); playButton.textContent = "▶"; });
  audio.addEventListener("timeupdate", update);
  audio.addEventListener("loadedmetadata", update);
  audio.addEventListener("durationchange", update);
  seek.addEventListener("input", () => { audio.currentTime = Number(seek.value); update(); });
})();

/* ---- Next original script ---- */

(() => {
  document.querySelectorAll('[data-goto]').forEach(button => button.addEventListener('click', event => {
    event.preventDefault();
    const target = document.getElementById(button.dataset.goto);
    if (!target) return;
    document.querySelectorAll('.screen').forEach(screen => screen.classList.remove('active'));
    target.classList.add('active');
    window.scrollTo({top:0,behavior:'smooth'});
  }));
})();
