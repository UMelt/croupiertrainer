let startTime = null;
let timerInterval = null;

function startTimer() {
    resetTimer()
    startTime = Date.now();
    timerInterval = setInterval(updateTimer, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
}

function resetTimer() {
    stopTimer();
    document.getElementById('timer').textContent = '0s';
}

function updateTimer() {
    const elapsed = Math.floor((Date.now() - startTime) / 1000);
    
    if (elapsed < 60) {
        document.getElementById('timer').textContent = `${elapsed}s`;
    } else {
        const mins = Math.floor(elapsed / 60);
        const secs = elapsed % 60;
        document.getElementById('timer').textContent = `${mins}m ${secs}s`;
    }
}