// --- Global Variables ---
let timerInterval;
let endTime;
let slideshowTimeout;
const SLIDESHOW_INTERVAL = 8000;
let slideIndex = 0;
let isSlideshowPaused = false;

let timerSettings = {
    hours: 1,
    minutes: 0,
    alarm1: 5,
    alarm2: 10,
    alarm3: 20,
    alarm4: 40
};

// Pause variables
let isPaused = false;
let remainingTimeWhenPaused = 0;

// --- Initial Setup ---
document.addEventListener('DOMContentLoaded', () => {
    goHome();
    updateLiveTime();
    updateLiveDate();
    // Set up the checkpoint calculator
    calculateCheckpoints();
    document.getElementById('finish-time-input').addEventListener('change', calculateCheckpoints);
    document.getElementById('finish-time-input').addEventListener('change', calculateCheckpoints);
    setInterval(updateLiveTime, 1000);
    document.getElementById('finish-time-input').addEventListener('change', calculateCheckpoints);
    setInterval(updateLiveTime, 1000);
    initializeResizer();
    initializeAudioControls();

    // Check for saved dark mode preference
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
        updateDarkModeButtonText();
    }

    // Register Service Worker
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./sw.js')
                .then(registration => {
                    console.log('ServiceWorker registration successful with scope: ', registration.scope);
                }, err => {
                    console.log('ServiceWorker registration failed: ', err);
                });
        });
    }
});

// --- Core Navigation ---
function setActiveButton(activeBtnId) { const t = document.querySelectorAll(".main-nav-btn"); t.forEach(e => { e.classList.remove("active-nav-btn") }); const e = document.getElementById(activeBtnId); e && e.classList.add("active-nav-btn") }
function goHome() { setActiveButton("btn-home"), clearTimeout(slideshowTimeout); const e = document.getElementById("page-content"); e.innerHTML = '\n        <div class="slideshow-wrapper">\n            <div id="slideshow-container">\n                <img class="slide" src="images/slide1.png"><img class="slide" src="images/slide2.png"><img class="slide" src="images/slide3.png"><img class="slide" src="images/slide4.png"><img class="slide" src="images/slide5.png"><img class="slide" src="images/slide6.gif"><img class="slide" src="images/slide7.gif"><img class="slide" src="images/slide8.gif"><img class="slide" src="images/slide9.png">\n            </div>\n            <div id="slideshow-controls">\n                <button id="prev-btn" class="control-btn">◁</button><button id="pause-play-btn" class="control-btn">||</button><button id="next-btn" class="control-btn">▷</button>\n            </div>\n            <div id="progress-bar"></div>\n        </div>\n    ', initializeSlideshow() }
function loadPage(e) {
    setActiveButton(`btn-${e.toLowerCase()}`), clearTimeout(slideshowTimeout), document.getElementById("total-hours-input") && (timerSettings.hours = parseInt(document.getElementById("total-hours-input").value) || 0, timerSettings.minutes = parseInt(document.getElementById("total-minutes-input").value) || 0, timerSettings.alarm1 = parseInt(document.getElementById("alarm-input-1").value) || 0, timerSettings.alarm2 = parseInt(document.getElementById("alarm-input-2").value) || 0, timerSettings.alarm3 = parseInt(document.getElementById("alarm-input-3").value) || 0, timerSettings.alarm4 = parseInt(document.getElementById("alarm-input-4").value) || 0); const t = document.getElementById("page-content"); let l = ""; const n = e => `\n        <div class="timer-container" data-alarm-prefix="${e}">\n            
<div class="timer-display-wrapper">\n                
<div id="timer-display">00:00:00</div>\n                
<div class="font-controls">\n                    
<button class="font-btn" onclick="changeFontSize(55)">+</button>\n                    
<button class="font-btn" onclick="changeFontSize(-55)">-</button>\n                
</div>\n            </div>\n            <div class="timer-inputs">\n                
<div class="input-row">\n                    <label>Total Time:</label>\n                    
<input type="number" id="total-hours-input" min="0" placeholder="HH" value="${timerSettings.hours}"><input type="number" id="total-minutes-input" min="0" max="59" placeholder="MM" value="${timerSettings.minutes}">\n                </div>\n                <div class="input-row">\n                    <label>Alarm at (mins left):</label>\n                    <input type="number" id="alarm-input-4" value="${timerSettings.alarm4}"><input type="number" id="alarm-input-3" value="${timerSettings.alarm3}"><input type="number" id="alarm-input-2" value="${timerSettings.alarm2}"><input type="number" id="alarm-input-1" value="${timerSettings.alarm1}">\n                </div>\n            </div>\n            <div class="timer-controls">\n                <button class="timer-btn start-btn" onclick="startTimer()">Start</button><button class="timer-btn pause-btn" id="pause-timer-btn" onclick="pauseTimer()">||</button><button class="timer-btn stop-btn" onclick="stopTimer()">Stop</button>\n            </div>\n        
</div>`; switch (e) {
        case "Listening": l = `\n                
    <div class="test-page-wrapper">\n                    
    <div class="instructions-section" contenteditable="true">\n                        
    <h2>Good Luck!!</h2>\n                        
           </div>\n                
     </div>`; break; case "Reading": l = `<div class="test-page-wrapper">${n("alarm")}
     <div class="instructions-section" contenteditable="true"><h2>Good Luck!!</h2>
     </div>
     </div>`; break; case "Writing": l = `<div class="test-page-wrapper">${n("walarm")}
     <div class="instructions-section" contenteditable="true"><h2>Good Luck!!</h2>
     
     </div>
     </div>`}t.innerHTML = l, timerInterval && updateTimerDisplay()
}
// --- Slideshow Functionality ---
function initializeSlideshow() { isSlideshowPaused = !1; slideIndex = 0; const e = document.querySelectorAll(".slide"), t = document.getElementById("progress-bar"); t.innerHTML = ""; e.forEach((e, l) => { const n = document.createElement("div"); n.classList.add("progress-dot"), n.addEventListener("click", () => jumpToSlide(l)), t.appendChild(n) }), document.getElementById("pause-play-btn").addEventListener("click", togglePausePlay), document.getElementById("next-btn").addEventListener("click", nextSlide), document.getElementById("prev-btn").addEventListener("click", prevSlide), showSlide(), resetAndPlay() }
function resetAndPlay() { clearTimeout(slideshowTimeout), isSlideshowPaused || (slideshowTimeout = setTimeout(() => { slideIndex++, showSlide(), resetAndPlay() }, SLIDESHOW_INTERVAL)) }
function showSlide() { const e = document.querySelectorAll(".slide"), t = document.querySelectorAll(".progress-dot"); if (0 !== e.length) { slideIndex >= e.length && (slideIndex = 0), slideIndex < 0 && (slideIndex = e.length - 1), e.forEach(e => e.style.display = "none"), t.forEach(e => e.classList.remove("active")), e[slideIndex].style.display = "block", t[slideIndex].classList.add("active") } }
function togglePausePlay() { isSlideshowPaused = !isSlideshowPaused; const e = document.getElementById("pause-play-btn"); e.innerHTML = isSlideshowPaused ? "▶︎" : "||", isSlideshowPaused ? clearTimeout(slideshowTimeout) : resetAndPlay() }
function nextSlide() { slideIndex++, showSlide(), resetAndPlay() }
function prevSlide() { slideIndex--, showSlide(), resetAndPlay() }
function jumpToSlide(e) { slideIndex = e, showSlide(), resetAndPlay() }

// --- Timers and Clocks ---
function calculateCheckpoints() {
    const finishTimeInput = document.getElementById('finish-time-input');
    if (!finishTimeInput.value) { // Exit if no time is set
        const checkpointsToClear = [40, 20, 10, 5];
        checkpointsToClear.forEach(mins => {
            document.getElementById(`finish-minus-${mins}`).textContent = '--:-- --';
        });
        return;
    }

    const [hour, minute] = finishTimeInput.value.split(':').map(Number);

    const finishDate = new Date();
    finishDate.setHours(hour, minute, 0, 0);

    const checkpoints = [40, 20, 10, 5];
    checkpoints.forEach(mins => {
        const checkpointDate = new Date(finishDate.getTime());
        checkpointDate.setMinutes(finishDate.getMinutes() - mins);
        document.getElementById(`finish-minus-${mins}`).textContent = formatTime(checkpointDate);
    });
}

function formatTime(date) {
    let h = date.getHours();
    let m = date.getMinutes();
    const ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12;
    h = h ? h : 12;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')} ${ampm}`;
}

function updateLiveTime() {
    const timeDisplay = document.getElementById('current-time');
    if (timeDisplay) {
        timeDisplay.textContent = new Date().toLocaleTimeString('en-US');
    }
}

function updateLiveDate() {
    const dateElement = document.getElementById('current-date');
    if (dateElement) {
        const now = new Date();
        const day = String(now.getDate()).padStart(2, '0');
        const month = String(now.getMonth() + 1).padStart(2, '0');
        const year = now.getFullYear();
        dateElement.textContent = `${day}/${month}/${year}`;
    }
}

function changeFontSize(amount) {
    const timerDisplay = document.getElementById('timer-display');
    if (!timerDisplay) return;
    let currentSize = window.getComputedStyle(timerDisplay, null).getPropertyValue('font-size');
    let newSize = parseFloat(currentSize) + amount;
    timerDisplay.style.fontSize = newSize + 'px';
}

function startTimer() {
    // ADDED: Logic to auto-populate Start and Finish times
    const startTime = new Date();
    const finishTime = new Date(startTime.getTime() + 60 * 60 * 1000); // Add 1 hour

    const startTimeInput = document.getElementById('start-time-input');
    const finishTimeInput = document.getElementById('finish-time-input');

    if (startTimeInput && finishTimeInput) {
        // Format for <input type="time"> which requires HH:mm (24-hour format)
        const startHours = String(startTime.getHours()).padStart(2, '0');
        const startMinutes = String(startTime.getMinutes()).padStart(2, '0');
        const finishHours = String(finishTime.getHours()).padStart(2, '0');
        const finishMinutes = String(finishTime.getMinutes()).padStart(2, '0');

        startTimeInput.value = `${startHours}:${startMinutes}`;
        finishTimeInput.value = `${finishHours}:${finishMinutes}`;

        // After setting the finish time, recalculate the checkpoints
        calculateCheckpoints();
    }
    // --- End of new logic ---

    const hours = parseInt(document.getElementById('total-hours-input').value) || 0;
    const minutes = parseInt(document.getElementById('total-minutes-input').value) || 0;
    const totalSeconds = (hours * 3600) + (minutes * 60);
    if (totalSeconds <= 0) return;

    // Reset pause state
    isPaused = false;
    remainingTimeWhenPaused = 0;
    const pauseBtn = document.getElementById('pause-timer-btn');
    if (pauseBtn) pauseBtn.textContent = '||';

    clearInterval(timerInterval);
    endTime = Date.now() + totalSeconds * 1000;
    timerInterval = setInterval(updateTimerDisplay, 1000);
    updateTimerDisplay();
}

function pauseTimer() {
    if (!timerInterval && !isPaused) return; // Not running and not paused

    const pauseBtn = document.getElementById('pause-timer-btn');

    if (!isPaused) {
        // Attempting to pause
        if (confirm("Are you sure you want to pause the timer?")) {
            clearInterval(timerInterval);
            timerInterval = null;
            remainingTimeWhenPaused = endTime - Date.now();
            isPaused = true;
            if (pauseBtn) pauseBtn.textContent = "▶";
        }
    } else {
        // Resuming
        endTime = Date.now() + remainingTimeWhenPaused;
        timerInterval = setInterval(updateTimerDisplay, 1000);
        isPaused = false;
        if (pauseBtn) pauseBtn.textContent = "||";
    }
}

function stopTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    endTime = null;
    // Clear alerts when stopping
    document.body.classList.remove('alert-yellow');
    document.body.classList.remove('alert-red');

    const progressBar = document.getElementById('exam-progress-bar');
    if (progressBar) progressBar.style.width = '0%';

    // Reset display
    const timerDisplay = document.getElementById('timer-display');
    if (timerDisplay) timerDisplay.textContent = "00:00:00";
}

function playAlarm(soundFile) {
    const alarm = document.getElementById('timer-alarm');
    alarm.src = `sounds/${soundFile}`;
    alarm.play().then(() => {
        showAlarmPlayer(soundFile);
    }).catch(e => console.error("Audio playback interrupted:", e));
}

function updateTimerDisplay() {
    if (!endTime) return;

    const remaining = endTime - Date.now();
    const secondsLeft = Math.round(remaining / 1000);

    // Check for expiration BEFORE calculating display to avoid negative numbers
    if (secondsLeft <= 0) {
        const timerDisplay = document.getElementById('timer-display');
        if (timerDisplay) timerDisplay.textContent = "00:00:00";
        playAlarm('Alarm0.mp3');
        stopTimer();
        return;
    }

    const timerDisplay = document.getElementById('timer-display');
    if (timerDisplay) {
        const hours = Math.floor(secondsLeft / 3600);
        const minutes = Math.floor((secondsLeft % 3600) / 60);
        const seconds = secondsLeft % 60;
        timerDisplay.textContent = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

        // --- Visual Clarity Updates ---
        // 1. Progress Bar
        const hoursTotal = parseInt(document.getElementById('total-hours-input').value) || 0;
        const minutesTotal = parseInt(document.getElementById('total-minutes-input').value) || 0;
        const totalDurationSeconds = (hoursTotal * 3600) + (minutesTotal * 60);

        if (totalDurationSeconds > 0) {
            const percentage = ((totalDurationSeconds - secondsLeft) / totalDurationSeconds) * 100;
            const progressBar = document.getElementById('exam-progress-bar');
            if (progressBar) progressBar.style.width = `${Math.min(percentage, 100)}%`;
        }

        // 2. Visual Alerts
        const bodyClass = document.body.classList;
        // Remove existing alerts first to avoid conflicts/stuck states
        bodyClass.remove('alert-yellow', 'alert-red');

        if (secondsLeft <= 300) { // 5 minutes
            bodyClass.add('alert-red');
        } else if (secondsLeft <= 600) { // 10 minutes
            bodyClass.add('alert-yellow');
        }
    }

    const timerContainer = document.querySelector('.timer-container');
    const alarmPrefix = timerContainer ? timerContainer.dataset.alarmPrefix : null;
    const seconds = secondsLeft % 60;

    if (alarmPrefix && seconds === 0) {
        const minutes = Math.floor((secondsLeft % 3600) / 60);
        const alarmVal1 = parseInt(document.getElementById('alarm-input-1').value);
        const alarmVal2 = parseInt(document.getElementById('alarm-input-2').value);
        const alarmVal3 = parseInt(document.getElementById('alarm-input-3').value);
        const alarmVal4 = parseInt(document.getElementById('alarm-input-4').value);

        if (minutes === alarmVal1) playAlarm(`${alarmPrefix}5.mp3`);
        if (minutes === alarmVal2) playAlarm(`${alarmPrefix}10.mp3`);
        if (minutes === alarmVal3) playAlarm(`${alarmPrefix}20.mp3`);
        if (minutes === alarmVal4) playAlarm(`${alarmPrefix}40.mp3`);
    }
}




// --- Resizable Divider Functionality ---
function initializeResizer() {
    const resizer = document.getElementById('drag-divider');
    const leftSide = document.getElementById('left-div');
    const rightSide = document.getElementById('right-div');
    const container = document.querySelector('.app-container');

    if (!resizer || !leftSide || !rightSide || !container) return;

    // The current position of mouse
    let x = 0;
    let leftWidth = 0;

    // Handle the mousedown event
    // that's triggered when user drags the resizer
    const mouseDownHandler = function (e) {
        // Get the current mouse position
        x = e.clientX;
        leftWidth = leftSide.getBoundingClientRect().width;

        // Attach the listeners to `document`
        document.addEventListener('mousemove', mouseMoveHandler);
        document.addEventListener('mouseup', mouseUpHandler);

        // Add a class to body to prevent selection while dragging (optional but good)
        document.body.style.cursor = 'col-resize';
        leftSide.style.userSelect = 'none';
        leftSide.style.pointerEvents = 'none';
        rightSide.style.userSelect = 'none';
        rightSide.style.pointerEvents = 'none';
    };

    const mouseMoveHandler = function (e) {
        // How far the mouse has been moved
        const dx = e.clientX - x;

        const newLeftWidth = ((leftWidth + dx) * 100) / container.getBoundingClientRect().width;

        // Add limitations (min 20%, max 80%)
        if (newLeftWidth < 20 || newLeftWidth > 80) return;

        leftSide.style.width = `calc(${newLeftWidth}% - 5px)`;
        rightSide.style.width = `calc(${100 - newLeftWidth}% - 5px)`;
    };

    const mouseUpHandler = function () {
        // Remove the handlers of `mousemove` and `mouseup`
        document.removeEventListener('mousemove', mouseMoveHandler);
        document.removeEventListener('mouseup', mouseUpHandler);

        document.body.style.removeProperty('cursor');
        leftSide.style.removeProperty('user-select');
        leftSide.style.removeProperty('pointer-events');
        rightSide.style.removeProperty('user-select');
        rightSide.style.removeProperty('pointer-events');
    };

    // Attach the handler
    resizer.addEventListener('mousedown', mouseDownHandler);
}

// --- Audio Player Controls ---
function initializeAudioControls() {
    const alarm = document.getElementById('timer-alarm');
    const playPauseBtn = document.getElementById('play-pause-btn');
    const stopBtn = document.getElementById('stop-alarm-btn');
    const seekBar = document.getElementById('seek-bar');
    const currentTimeDisplay = document.getElementById('current-time-display');
    const durationDisplay = document.getElementById('duration-display');

    if (!alarm || !playPauseBtn || !stopBtn || !seekBar) return;

    // Play/Pause
    playPauseBtn.addEventListener('click', () => {
        if (alarm.paused) {
            alarm.play();
            playPauseBtn.textContent = "Pause";
        } else {
            alarm.pause();
            playPauseBtn.textContent = "Play";
        }
    });

    // Stop
    stopBtn.addEventListener('click', () => {
        alarm.pause();
        alarm.currentTime = 0;
        document.getElementById('alarm-player-overlay').classList.add('hidden');
    });

    // Seek
    seekBar.addEventListener('input', () => {
        alarm.currentTime = seekBar.value;
    });

    // Update time and slider
    alarm.addEventListener('timeupdate', () => {
        if (!isNaN(alarm.duration)) {
            seekBar.max = alarm.duration;
            seekBar.value = alarm.currentTime;

            currentTimeDisplay.textContent = formatAudioTime(alarm.currentTime);
            durationDisplay.textContent = formatAudioTime(alarm.duration);
        }
    });

    // Reset when ended
    alarm.addEventListener('ended', () => {
        playPauseBtn.textContent = "Play";
    });
}

function showAlarmPlayer(trackName) {
    const overlay = document.getElementById('alarm-player-overlay');
    const trackNameEl = document.getElementById('track-name');
    const playPauseBtn = document.getElementById('play-pause-btn');

    if (overlay) {
        overlay.classList.remove('hidden');
        if (trackNameEl) trackNameEl.textContent = "Playing: " + trackName;
        if (playPauseBtn) playPauseBtn.textContent = "Pause";
    }
}

function formatAudioTime(seconds) {
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
}

function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    const isDark = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDark);
    updateDarkModeButtonText();
}

function updateDarkModeButtonText() {
    const btn = document.getElementById('btn-dark-mode');
    if (btn) {
        btn.textContent = document.body.classList.contains('dark-mode') ? "☀️" : "🌙";
    }
}

