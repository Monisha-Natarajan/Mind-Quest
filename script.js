const questions = [
  { q: "What does HTML stand for?", options: ["Hyperlinks and Text Markup Language","Home Tool Markup Language","Hyper Text Markup Language","Hyperlinking Text Management Language"], answer: 2 },
  { q: "Which HTML tag is used to create a hyperlink?", options: ["&lt;link&gt;","&lt;a&gt;","&lt;href&gt;","&lt;url&gt;"], answer: 1 },
  { q: "Which attribute is used in the &lt;img&gt; tag to specify the image source?", options: ["src","href","link","path"], answer: 0 },
  { q: "Which CSS property is used to change the text color of an element?", options: ["color","font-color","text-color","background-color"], answer: 0 },
  { q: "Which of the following is the correct way to apply an external CSS file?", options: ["&lt;css src='style.css'&gt;","&lt;link rel='stylesheet' href='style.css'&gt;","&lt;style src='style.css'&gt;","&lt;stylesheet&gt;style.css&lt;/stylesheet&gt;"], answer: 1 },
  { q: "In CSS, what does the 'z-index' property control?", options: ["Font size","Stacking order of elements","Transparency","Spacing between elements"], answer: 1 },
  { q: "Which HTML element is used to play video files?", options: ["&lt;media&gt;","&lt;video&gt;","&lt;movie&gt;","&lt;play&gt;"], answer: 1 },
  { q: "Which CSS property is used to make text bold?", options: ["font-style","text-decoration","font-weight","font-bold"], answer: 2 },
  { q: "Which tag is used to create an unordered list in HTML?", options: ["&lt;ul&gt;","&lt;ol&gt;","&lt;li&gt;","&lt;list&gt;"], answer: 0 },
  { q: "Which CSS property is used to control the space between lines of text?", options: ["line-height","letter-spacing","text-spacing","word-spacing"], answer: 0 }
];

let current = 0, score = 0;
let answers = Array(questions.length).fill(null);
let skippedIndexes = [];
let reviewingSkipped = false;
let username = "";
let timer;
let timeLeft = 15;

function login() {
  const nameInput = document.getElementById("username").value.trim();
  if (nameInput === "") {
    alert("Please enter your name!");
    return;
  }
  username = nameInput;
  document.getElementById("login-screen").style.display = "none";
  document.getElementById("start-screen").style.display = "block";
  document.getElementById("playerName").textContent = username;
}

function startQuiz() {
  document.getElementById("start-screen").style.display = 'none';
  document.getElementById("quiz").style.display = 'block';
  showQuestion(current);
}

function showQuestion(index) {
  const q = questions[index];
  document.getElementById("reminder").textContent = `Question ${index + 1} of ${questions.length}`;
  document.getElementById("question").textContent = `${index + 1}. ${q.q}`;
  document.getElementById("options").innerHTML = q.options.map((opt, i) => `
    <label id="option-${i}" onclick="selectAnswer(${i})">
      <input type="radio" name="option" value="${i}"> ${opt}
    </label>
  `).join('');
  updateProgress();
  resetTimer();
}

function updateProgress() {
  const progress = ((current + 1) / questions.length) * 100;
  document.getElementById("progress").style.width = progress + "%";
}

function resetTimer() {
  clearInterval(timer);
  timeLeft = 15;
  document.getElementById("timer").textContent = `Time left: ${timeLeft}s`;
  timer = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").textContent = `Time left: ${timeLeft}s`;
    if (timeLeft <= 0) {
      clearInterval(timer);
      skipQuestion();
    }
  }, 1000);
}

function selectAnswer(i) {
  document.querySelectorAll('label').forEach(l => l.classList.remove('selected'));
  document.getElementById(`option-${i}`).classList.add('selected');
  document.querySelector(`input[name="option"][value="${i}"]`).checked = true;
}

function nextQuestion() {
  clearInterval(timer);
  const sel = document.querySelector('input[name="option"]:checked');
  if (sel) answers[current] = parseInt(sel.value);
  else if (!reviewingSkipped) skippedIndexes.push(current);

  if (reviewingSkipped) {
    if (skippedIndexes.length) {
      current = skippedIndexes.shift();
      showQuestion(current);
    } else {
      document.getElementById("quiz").style.display = 'none';
      document.getElementById("submit-skipped").style.display = 'block';
    }
  } else {
    current++;
    if (current >= questions.length) {
      if (skippedIndexes.length) {
        document.getElementById("quiz").style.display = 'none';
        document.getElementById("review-options").style.display = 'block';
      } else submitQuiz();
    } else showQuestion(current);
  }
}

function skipQuestion() {
  clearInterval(timer);
  skippedIndexes.push(current);
  current++;
  if (current >= questions.length) {
    document.getElementById("quiz").style.display = 'none';
    document.getElementById("review-options").style.display = 'block';
  } else showQuestion(current);
}

function reviewSkippedQuestions() {
  reviewingSkipped = true;
  current = skippedIndexes.shift();
  document.getElementById("review-options").style.display = 'none';
  document.getElementById("quiz").style.display = 'block';
  showQuestion(current);
}

function submitQuiz() {
  clearInterval(timer);
  score = answers.reduce((acc, ans, idx) => ans === questions[idx].answer ? acc + 1 : acc, 0);
  document.getElementById("quiz").style.display = 'none';
  document.getElementById("review-options").style.display = 'none';
  document.getElementById("submit-skipped").style.display = 'none';
  document.getElementById("result").textContent = `${username}, your score is ${score} out of ${questions.length}`;
  let percentage = Math.round((score / questions.length) * 100);
  let msg = score >= 4 ? "🏆 Great job!"
          : score >= 2 ? "👍 Keep practicing!"
          : "💡 Try again and do better!";
  document.getElementById("message").textContent = `You scored ${percentage}%. ${msg}`;
}
