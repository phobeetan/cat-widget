window.addEventListener('DOMContentLoaded', () => {
  const cat = document.getElementById('cat');
  const timerDisplay = document.getElementById('timer');

  // editable timer
let editing = false;

timerDisplay.addEventListener('click', () => {
  if (isRunning) return;
  if (editing) return;
  editing = true;

  // make editable
  timerDisplay.contentEditable = true;
  timerDisplay.style.outline = 'none';
  timerDisplay.focus();
  timerDisplay.textContent = `${String(Math.floor(time / 60)).padStart(2, '0')}:${String(time % 60).padStart(2, '0')}`;
});

// when user presses enter or clicks away
timerDisplay.addEventListener('blur', saveEditedTime);
timerDisplay.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    timerDisplay.blur(); //save
  }
});

function saveEditedTime() {
  if (!editing) return;
  editing = false;
  timerDisplay.contentEditable = false;

  const input = timerDisplay.textContent.trim();
  const match = input.match(/^(\d{1,2}):(\d{2})$/);

  if (!match) {
    //if invalid input then revert time
    updateTimerDisplay();
    return;
  }

  const minutes = parseInt(match[1]);
  const seconds = parseInt(match[2]);

  // update timer and fullTime
  time = minutes * 60 + seconds;
  fullTime = time;
  updateTimerDisplay();
}
  const startBtn = document.getElementById('start');
  const pauseBtn = document.getElementById('pause');
  const resetBtn = document.getElementById('reset');

  const fullTime = 25 *  60; // 25 min timer default
  let time = fullTime;
  let timerInterval = null;
  let isRunning = false;
  let onBreak = false;

 // cat animations
  const moods = [
    { name: 'sleepy', frames: 4 },  
    { name: 'focused', frames: 3 },
    { name: 'happy', frames: 3 }  
  ];

  let currentMood = 0;
  let frame = 0;
  let catAnimInterval = null;
  let idleMode = true; // idle before timer starts

  function stopAllAnimations() {
  clearInterval(catAnimInterval);
}

  // idle animation
  function startIdleAnimation() {
    clearInterval(catAnimInterval);
    let idleFrame = 0;
    const totalFrames = 3;
    catAnimInterval = setInterval(() => {
      idleFrame = (idleFrame + 1) % totalFrames;
      cat.src = `assets/ragdoll_cat${idleFrame}.png`;
    }, 300);
  }

  // mood animations during timer
  function startMoodAnimation() {
    clearInterval(catAnimInterval);
    frame = 0;
    catAnimInterval = setInterval(() => {
      const mood = moods[currentMood];
      frame = (frame + 1) % mood.frames;
      cat.src = `assets/moods/${mood.name}/frame_${frame}.png`;
    }, 300);
  }

  // mood changes
  function updateCatMood() {
    if (idleMode || onBreak || !isRunning) return; //so animations don't clash

    const progress = 1 - time / time; 
    let newMood = 0;

    if (progress < 0.33) newMood = 0;       // sleepy
    else if (progress < 0.66) newMood = 1;  // focused
    else newMood = 2;                       // happy

    if (newMood !== currentMood) {
      currentMood = newMood;
      frame = 0;
    }
  }

  // timer
  function updateTimerDisplay() {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;
    timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    updateCatMood();
  }

  function startTimer() {
    if (!isRunning) {
      isRunning = true;
      idleMode = false;
      toggleButtons();

      if(!onBreak) {
        stopAllAnimations();
        startMoodAnimation();
      }

      timerInterval = setInterval(() => {
        if (time > 0) {
          time--;
          updateTimerDisplay();
        } else {
          clearInterval(timerInterval);
          isRunning = false;

          //start break
          if (!onBreak) {
            onBreak = true;
            time = 5 * 60; // 5 min break
            alert("let's take a break!");
          
            //stop any other mood
            stopAllAnimations();
            idleMode = false;

            //break anim start
            let breakFrame = 0;
            const breakFrames = 3;
            catAnimInterval = setInterval(() => {
              breakFrame = (breakFrame + 1) % breakFrames;
              cat.src = `assets/moods/break/frame_${breakFrame}.png`;
            }, 400);

            setTimeout(() => {
              startTimer();
            }, 800);

            
          } else {
            //break finished, reset
            onBreak = false;
            time = fullTime;
            alert("let's get back to work!");
            stopAllAnimations();
            startMoodAnimation();
            startTimer();
          }

          updateTimerDisplay();
        }
      }, 1000);
    }
  }
  //pause button
  function pauseTimer() {
    clearInterval(timerInterval);
    isRunning = false;
    toggleButtons();
    idleMode = true;
    startIdleAnimation(); 
  }
  //reset button
  function resetTimer() {
    clearInterval(timerInterval);
    isRunning = false;
    onBreak = false;
    idleMode = true;
    time = fullTime;
    updateTimerDisplay();
    toggleButtons(false);
    startIdleAnimation(); 
  }

  // alternate start and pause
  function toggleButtons(running = isRunning) {
    startBtn.style.display = running ? "none" : "block";
    pauseBtn.style.display = running ? "block" : "none";
  }

  // event listeners
  startBtn.addEventListener('click', startTimer);
  pauseBtn.addEventListener('click', pauseTimer);
  resetBtn.addEventListener('click', resetTimer);

  // inits
  updateTimerDisplay();
  toggleButtons(false);
  startIdleAnimation();
});