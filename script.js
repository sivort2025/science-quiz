const questions = [
  {
    question: "מי ניסח את חוק הכבידה לאחר שהתעניין בנפילת תפוח?",
    answers: ["גלילאו גליליי", "אייזק ניוטון", "אלברט איינשטיין", "ניקולאוס קופרניקוס"],
    correct: 1,
    explanation: "ניוטון תיאר את כוח הכבידה כחוק טבע. סיפור התפוח מוכר, אבל כנראה לא פגע בו בראש!"
  },
  {
    question: "איזו המצאה של האחים רייט עלתה לאוויר לראשונה בשנת 1903?",
    answers: ["הצוללת החשמלית", "המסוק", "המטוס הממונע", "כדור פורח ממתכת"],
    correct: 2,
    explanation: "האחים אורוויל ווילבור רייט ביצעו את הטיסה הממונעת המבוקרת הראשונה במטוס שלהם, Flyer."
  },
  {
    question: "איזו תגלית של אלכסנדר פלמינג עזרה להילחם בזיהומים חיידקיים?",
    answers: ["הפניצילין", "החיסון נגד אבעבועות שחורות", "קרני רנטגן", "האינסולין"],
    correct: 0,
    explanation: "פלמינג גילה את הפניצילין ב-1928, לאחר שראה שעובש מונע מחיידקים לגדול בצלחת מעבדה."
  },
  {
    question: "מה גילה גלילאו גליליי כשצפה בכוכב צדק דרך טלסקופ?",
    answers: ["טבעות מסביב לכדור הארץ", "ארבעה ירחים המקיפים את צדק", "כוכב לכת חדש", "את הצד הרחוק של הירח"],
    correct: 1,
    explanation: "הוא צפה בארבעת הירחים הגדולים ביותר של צדק. התגלית תמכה ברעיון שלא כל גרמי השמיים מקיפים את כדור הארץ."
  },
  {
    question: "איזו המצאה אפשרה להדפיס ספרים רבים במהירות ובעלות נמוכה יותר?",
    answers: ["המצפן", "מכונת התפירה", "מכבש הדפוס", "מכונת הקיטור"],
    correct: 2,
    explanation: "יוהנס גוטנברג פיתח באירופה במאה ה-15 שיטת דפוס עם אותיות מתכת ניידות, שעזרה להפיץ ידע."
  },
  {
    question: "מי גילה את הרדיואקטיביות של יסוד האורניום?",
    answers: ["מארי קירי", "וילהלם רנטגן", "אנרי בקרל", "מייקל פאראדיי"],
    correct: 2,
    explanation: "הפיזיקאי אנרי בקרל גילה ב-1896 שתרכובות אורניום פולטות קרינה באופן טבעי."
  },
  {
    question: "איזו תגלית חשובה תרמו רוזלינד פרנקלין ותמונות הרנטגן שלה?",
    answers: ["מבנה ה-DNA", "כוכב הלכת נפטון", "תאי דם אדומים", "היסוד רדיום"],
    correct: 0,
    explanation: "תצלומי הרנטגן שצילמה פרנקלין חשפו רמזים מרכזיים לצורת הסליל הכפול של מולקולת ה-DNA."
  },
  {
    question: "מה המציא טים ברנרס-לי, שעזר להפוך את האינטרנט לנגיש לכולנו?",
    answers: ["הדואר האלקטרוני", "הרשת העולמית (World Wide Web)", "המחשב האישי הראשון", "הלוויין הראשון"],
    correct: 1,
    explanation: "ברנרס-לי הציע את הרשת העולמית ב-1989: דרך לקשר בין מסמכים בעזרת כתובות וקישורים."
  },
  {
    question: "איזו תגלית רפואית של אדוארד ג'נר עזרה למגר את מחלת האבעבועות השחורות?",
    answers: ["החיסון הראשון נגד אבעבועות שחורות", "תרופה נגד שפעת", "צילום רנטגן", "קבוצות הדם"],
    correct: 0,
    explanation: "ג'נר פיתח בסוף המאה ה-18 חיסון נגד אבעבועות שחורות. בעקבות מבצע חיסונים עולמי, המחלה הוכרזה כממוגרת ב-1980."
  },
  {
    question: "איזו תופעה הדגימה מרי אנינג כשמצאה מאובנים של יצורי ים קדומים על היבשה?",
    answers: ["נדידת יבשות", "שבעלי חיים קדומים נכחדו", "שכל המאובנים הם סלעים רגילים", "שכדור הארץ שטוח"],
    correct: 1,
    explanation: "מאובני יצורים כמו איכתיוזאורוס עזרו למדענים להבין שמינים קדומים נכחדו ושכדור הארץ השתנה לאורך זמן."
  }
];

const startScreen = document.querySelector("#start-screen");
const quizScreen = document.querySelector("#quiz-screen");
const endScreen = document.querySelector("#end-screen");
const startButton = document.querySelector("#start-button");
const restartButton = document.querySelector("#restart-button");
const nextButton = document.querySelector("#next-button");
const questionText = document.querySelector("#question-text");
const answersContainer = document.querySelector("#answers");
const scoreElement = document.querySelector("#score");
const questionCount = document.querySelector("#question-count");
const progressPercent = document.querySelector("#progress-percent");
const progressBar = document.querySelector("#progress-bar");
const progressFill = document.querySelector("#progress-fill");
const feedback = document.querySelector("#feedback");
const feedbackIcon = document.querySelector("#feedback-icon");
const feedbackTitle = document.querySelector("#feedback-title");
const feedbackText = document.querySelector("#feedback-text");
const chooseHint = document.querySelector("#choose-hint");

let currentQuestion = 0;
let score = 0;
let answered = false;

function startGame() {
  currentQuestion = 0;
  score = 0;
  scoreElement.textContent = score;
  startScreen.hidden = true;
  endScreen.hidden = true;
  quizScreen.hidden = false;
  renderQuestion();
}

function renderQuestion() {
  const item = questions[currentQuestion];
  answered = false;
  questionText.textContent = item.question;
  questionCount.textContent = `שאלה ${currentQuestion + 1} מתוך ${questions.length}`;
  const progress = ((currentQuestion + 1) / questions.length) * 100;
  progressPercent.textContent = `${Math.round(progress)}%`;
  progressFill.style.width = `${progress}%`;
  progressBar.setAttribute("aria-valuenow", String(currentQuestion + 1));
  feedback.hidden = true;
  feedback.className = "feedback";
  nextButton.hidden = true;
  chooseHint.hidden = false;
  answersContainer.replaceChildren();

  item.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer-button";
    button.innerHTML = `<span class="answer-letter" aria-hidden="true">${String.fromCharCode(1488 + index)}</span><span></span>`;
    button.lastElementChild.textContent = answer;
    button.addEventListener("click", () => selectAnswer(index));
    answersContainer.append(button);
  });
  questionText.focus();
}

function selectAnswer(selectedIndex) {
  if (answered) return;
  answered = true;
  const item = questions[currentQuestion];
  const isCorrect = selectedIndex === item.correct;
  const answerButtons = [...answersContainer.querySelectorAll(".answer-button")];

  answerButtons.forEach((button, index) => {
    button.disabled = true;
    if (index === item.correct) button.classList.add("is-correct");
    else if (index === selectedIndex) button.classList.add("is-wrong");
  });

  if (isCorrect) {
    score += 1;
    scoreElement.textContent = score;
  }

  feedback.className = `feedback ${isCorrect ? "correct" : "incorrect"}`;
  feedbackIcon.textContent = isCorrect ? "✓" : "↗";
  feedbackTitle.textContent = isCorrect ? "תשובה נכונה! כל הכבוד" : `לא הפעם — התשובה הנכונה היא: ${item.answers[item.correct]}`;
  feedbackText.textContent = item.explanation;
  feedback.hidden = false;
  chooseHint.hidden = true;
  nextButton.textContent = currentQuestion === questions.length - 1
    ? "לתוצאות שלי"
    : "לשאלה הבאה ←";
  nextButton.hidden = false;
  nextButton.focus();
}

function showResults() {
  quizScreen.hidden = true;
  endScreen.hidden = false;
  document.querySelector("#final-score").textContent = score;

  let message;
  let note;
  let badge;
  if (score === questions.length) {
    message = "וואו! יש לך חשיבה של ממציא או ממציאה אמיתיים.";
    note = "10 מתוך 10 — אלוף/ת התגליות!";
    badge = "🏆";
  } else if (score >= 7) {
    message = "תוצאה נהדרת! את/ה כבר יודע/ת המון על תגליות והמצאות.";
    note = "נשארו עוד כמה עובדות לגלות — נסו שוב!";
    badge = "🥇";
  } else if (score >= 4) {
    message = "התחלה מעולה! עכשיו יש לך עוד כמה עובדות חדשות בכיס.";
    note = "כל ניסיון מלמד משהו חדש. רוצים לשחק שוב?";
    badge = "🔭";
  } else {
    message = "כל מדען ומדענית מתחילים בשאלות — כבר גילית דברים חדשים!";
    note = "אולי בפעם הבאה תגלו אפילו יותר.";
    badge = "🧪";
  }
  document.querySelector("#end-message").textContent = message;
  document.querySelector("#end-note").textContent = note;
  document.querySelector("#result-badge").textContent = badge;
  document.querySelector("#restart-button").focus();
}

startButton.addEventListener("click", startGame);
restartButton.addEventListener("click", startGame);
nextButton.addEventListener("click", () => {
  if (currentQuestion < questions.length - 1) {
    currentQuestion += 1;
    renderQuestion();
  } else {
    showResults();
  }
});
