window.addEventListener('DOMContentLoaded', () => {
  const cat = document.getElementById('cat');
  const timerDisplay = document.getElementById('timer');
  const startBtn = document.getElementById('start');
  const pauseBtn = document.getElementById('pause');
  const resetBtn = document.getElementById('reset');

  const fullTime = 25 * 60; // 25 min timer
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
    if (idleMode) return;

    const progress = 1 - time / fullTime; 
    let newMood = 0;

    if (progress < 0.33) newMood = 0;       // sleepy
    else if (progress < 0.66) newMood = 1;  // focused
    else newMood = 2;                       // happy

    if (newMood !== currentMood) {
      currentMood = newMood;
      frame = 0;
    }
  }

  //break animation
  if (onBreak){
    currentMood = 0;
    clearInterval(catAnimInterval);
    let breakFrame = 0;
    constBreakFrames = 4;
    catAnimInterval = setInterval(() => {
      breakFrame = (breakFrame + 1) % breakFrames;
      cat.src = `assets/moods/break/frame_${breakFrame}.png`
    }, 400)
    return;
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
      startMoodAnimation();

      timerInterval = setInterval(() => {
        if (time > 0) {
          time--;
          updateTimerDisplay();
        } else {
          clearInterval(timerInterval);
          isRunning = false;

          if (!onBreak) {
            onBreak = true;
            time = 5 * 60; // 5 min break
            alert("let's take a break!");
            startTimer();
          } else {
            onBreak = false;
            time = fullTime;
            alert("let's get back to work!");
          }

          updateTimerDisplay();
        }
      }, 1000);
    }
  }

  function pauseTimer() {
    clearInterval(timerInterval);
    isRunning = false;
    toggleButtons();
    idleMode = true;
    startIdleAnimation(); 
  }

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