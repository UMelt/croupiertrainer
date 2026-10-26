// times-tables.js
document.addEventListener("DOMContentLoaded", () => {
  const tables = [5, 6, 8, 11, 17, 35, 52]; // specified numbers only
  const tableSelect = document.getElementById("tableSelect");
  const startBtn = document.getElementById("startBtn");
  const questionText = document.getElementById("questionText");
  const answerInput = document.getElementById("answerInput");
  const submitBtn = document.getElementById("submitBtn");
  const feedback = document.getElementById("feedback");

  let currentQuestion = null;

  function generateQuestion() {
    let base;
    if (tableSelect.value === "random") {
      base = tables[Math.floor(Math.random() * tables.length)];
    } else {
      base = parseInt(tableSelect.value, 10);
    }

    const multiplier = Math.floor(Math.random() * 20) + 1;
    currentQuestion = { base, multiplier, result: base * multiplier };

    questionText.textContent = `${base} × ${multiplier} = ?`;
    answerInput.value = "";
    feedback.textContent = "";
    answerInput.focus();
  }

  function checkAnswer() {
    const userAnswer = parseInt(answerInput.value, 10);
    if (userAnswer === currentQuestion.result) {
      feedback.textContent = "✅ Correct!";
      setTimeout(generateQuestion, 800);
    } else {
      feedback.textContent = "❌ Try again";
    }
  }

  startBtn.addEventListener("click", generateQuestion);
  submitBtn.addEventListener("click", checkAnswer);

  // Press Enter to submit
  answerInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      checkAnswer();
    }
  });
});
