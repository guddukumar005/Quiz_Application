const ALL_QUESTIONS = [
  { q: "What is the capital of France?",             opts: ["Paris","London","Berlin","Madrid"],        ans: 0, exp: "Paris has been the capital of France since 987 AD." },
  { q: "How many continents are there on Earth?",    opts: ["7","5","6","8"],                           ans: 0, exp: "The seven continents are Africa, Antarctica, Asia, Australia, Europe, North America, and South America." },
  { q: "Who painted the Mona Lisa?",                 opts: ["Leonardo da Vinci","Michelangelo","Raphael","Van Gogh"], ans: 0, exp: "Leonardo da Vinci painted the Mona Lisa between 1503 and 1519." },
  { q: "What is the chemical symbol for gold?",      opts: ["Au","Ag","Fe","Pb"],                       ans: 0, exp: "Au comes from the Latin word 'Aurum', meaning gold." },
  { q: "Which planet is the largest in our solar system?", opts: ["Jupiter","Saturn","Neptune","Uranus"], ans: 0, exp: "Jupiter is so large that all other planets could fit inside it." },
  { q: "How many days are in a leap year?",          opts: ["366","365","364","367"],                   ans: 0, exp: "A leap year has 366 days — February gets an extra day every 4 years." },
  { q: "What is the longest river in the world?",    opts: ["Nile","Amazon","Yangtze","Mississippi"],   ans: 0, exp: "The Nile stretches approximately 6,650 km through northeastern Africa." },
  { q: "In which country was the game of chess invented?", opts: ["India","China","Persia","Greece"],   ans: 0, exp: "Chess originated in India during the Gupta Empire around the 6th century." },
  { q: "What gas makes up most of Earth's atmosphere?", opts: ["Nitrogen","Oxygen","Argon","Carbon dioxide"], ans: 0, exp: "Nitrogen makes up about 78% of Earth's atmosphere." },
  { q: "Who wrote Romeo and Juliet?",                opts: ["William Shakespeare","Charles Dickens","Jane Austen","Homer"], ans: 0, exp: "Shakespeare wrote Romeo and Juliet around 1594–1596." },
  { q: "How many sides does a hexagon have?",        opts: ["6","5","7","8"],                           ans: 0, exp: "A hexagon has six sides and six angles." },
  { q: "What is the smallest country in the world?", opts: ["Vatican City","Monaco","San Marino","Liechtenstein"], ans: 0, exp: "Vatican City covers just 0.44 km² within Rome, Italy." },
  { q: "Which element has the atomic number 1?",     opts: ["Hydrogen","Helium","Lithium","Carbon"],    ans: 0, exp: "Hydrogen is the lightest and most abundant element in the universe." },
  { q: "What is the hardest natural substance on Earth?", opts: ["Diamond","Quartz","Topaz","Corundum"], ans: 0, exp: "Diamond scores 10 on the Mohs hardness scale — the maximum." },
  { q: "Which ocean is the largest?",                opts: ["Pacific","Atlantic","Indian","Arctic"],    ans: 0, exp: "The Pacific Ocean covers more than 165 million km² — about 46% of Earth's water surface." },
  { q: "Who was the first person to walk on the Moon?", opts: ["Neil Armstrong","Buzz Aldrin","Yuri Gagarin","Alan Shepard"], ans: 0, exp: "Neil Armstrong stepped onto the Moon on July 20, 1969." },
  { q: "How many bones are in the adult human body?", opts: ["206","208","196","212"],                  ans: 0, exp: "Adults have 206 bones; babies are born with around 270 that fuse over time." },
  { q: "What is the currency of Japan?",             opts: ["Yen","Won","Ringgit","Baht"],              ans: 0, exp: "The Japanese Yen (¥) has been Japan's official currency since 1871." },
  { q: "Which is the tallest mountain in the world?", opts: ["Mount Everest","K2","Kangchenjunga","Lhotse"], ans: 0, exp: "Mount Everest stands at 8,848.86 metres above sea level." },
  { q: "What year did the Berlin Wall fall?",        opts: ["1989","1991","1987","1993"],               ans: 0, exp: "The Berlin Wall fell on November 9, 1989, ending the division of Germany." },
];

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function prepareQuestions(pool) {
  return shuffle(pool).slice(0, 5).map(item => {
    const correctText = item.opts[item.ans];
    const wrongOpts = shuffle(item.opts.filter((_, i) => i !== item.ans));
    const insertAt = Math.floor(Math.random() * 4);
    const opts = [...wrongOpts];
    opts.splice(insertAt, 0, correctText);
    return { q: item.q, opts, ans: insertAt, exp: item.exp };
  });
}

let questions = [], idx = 0, score = 0, answers = [];
const LETTERS = ['A','B','C','D'];

function render(html) {
  document.getElementById('app').innerHTML = html;
}

function showHome() {
  render(`
    <div class="home-icon">🧠</div>
    <h1>GK Quiz</h1>
    <p class="sub">5 general knowledge questions.<br>Pick the right answer and see how you score.</p>
    <button class="btn" style="display:block" onclick="startQuiz()">Start quiz →</button>
  `);
}

function startQuiz() {
  questions = prepareQuestions(ALL_QUESTIONS);
  idx = 0; score = 0; answers = [];
  showQuestion();
}

function showQuestion() {
  const q = questions[idx];
  const pct = (idx / 5) * 100;
  render(`
    <div class="progress-row">
      <span>Question ${idx + 1} of 5</span>
      <span>Score: ${score}</span>
    </div>
    <div class="track"><div class="fill" style="width:${pct}%"></div></div>
    <p class="q-text">${q.q}</p>
    <div class="options">
      ${q.opts.map((o, i) => `
        <button class="opt" id="opt-${i}" onclick="answer(${i})">
          <span class="opt-letter">${LETTERS[i]}</span>${o}
        </button>`).join('')}
    </div>
    <div class="feedback" id="feedback"></div>
    <button class="btn" id="next-btn" onclick="next()">
      ${idx === 4 ? 'See results →' : 'Next question →'}
    </button>
  `);
}

function answer(chosen) {
  const q = questions[idx];
  const correct = chosen === q.ans;
  if (correct) score++;
  answers.push({ q: q.q, chosen, correct, ans: q.ans, opts: q.opts, exp: q.exp });

  document.querySelectorAll('.opt').forEach(b => b.disabled = true);
  document.querySelectorAll('.opt').forEach((b, i) => {
    if (i === q.ans) b.classList.add('correct');
    else if (i === chosen) b.classList.add('wrong');
  });

  const fb = document.getElementById('feedback');
  fb.className = 'feedback ' + (correct ? 'ok' : 'err');
  fb.style.display = 'block';
  fb.innerHTML = correct
    ? `<strong>Correct!</strong> ${q.exp}`
    : `<strong>Wrong.</strong> The answer is <strong>${q.opts[q.ans]}</strong>. ${q.exp}`;

  document.getElementById('next-btn').style.display = 'block';
}

function next() {
  idx++;
  if (idx >= 5) showResults();
  else showQuestion();
}

function showResults() {
  const pct = Math.round((score / 5) * 100);
  const grades = [
    [5, "Perfect score! 🏆"],
    [4, "Excellent! 🎉"],
    [3, "Well done! 👍"],
    [2, "Good effort! 💪"],
    [0, "Keep learning! 📚"]
  ];
  const grade = grades.find(([min]) => score >= min)[1];

  const reviewHTML = answers.map((a, i) => `
    <div class="ri ${a.correct ? 'ok' : 'err'}">
      <div class="ri-q">${i+1}. ${a.q}</div>
      <div class="ri-a">
        ${a.correct
          ? `<b>✓ ${a.opts[a.ans]}</b>`
          : `<s>${a.chosen >= 0 ? a.opts[a.chosen] : 'No answer'}</s> → <b>${a.opts[a.ans]}</b>`}
      </div>
    </div>`).join('');

  render(`
    <div class="score-big">${score}/5</div>
    <div class="score-label">${pct}% correct</div>
    <p class="grade">${grade}</p>
    <hr class="divider">
    <div class="review">${reviewHTML}</div>
    <div class="btn-row">
      <button class="btn-solid" onclick="startQuiz()">Play again</button>
    </div>
  `);
}

showHome();