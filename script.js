// Quiz app - simple, self-contained
const questions = [
	{ question: 'What is the capital city of France?', options: ['Berlin', 'Madrid', 'Paris', 'Rome'], answer: 2 },
	{ question: 'Which planet is the largest in our solar system?', options: ['Earth', 'Jupiter', 'Saturn', 'Neptune'], answer: 1 },
	{ question: 'What is H2O commonly known as?', options: ['Salt', 'Oxygen', 'Water', 'Hydrogen'], answer: 2 },
	{ question: "Who wrote the novel '1984'?", options: ['Aldous Huxley', 'George Orwell', 'Ray Bradbury', 'J.R.R. Tolkien'], answer: 1 },
	{ question: 'What is the currency of Japan?', options: ['Yen', 'Won', 'Dollar', 'Euro'], answer: 0 },
	{ question: 'What is the fastest land animal?', options: ['Lion', 'Cheetah', 'Horse', 'Gazelle'], answer: 1 },
	{ question: 'Which element has the chemical symbol O?', options: ['Osmium', 'Oxygen', 'Gold', 'Silver'], answer: 1 },
	{ question: 'Who painted the Mona Lisa?', options: ['Pablo Picasso', 'Claude Monet', 'Vincent van Gogh', 'Leonardo da Vinci'], answer: 3 },
	{ question: 'What is the smallest prime number?', options: ['1', '2', '3', '5'], answer: 1 },
	{ question: 'What unit is commonly used to measure the distance from the Earth to the Sun?', options: ['Light year', 'Kilometer', 'Parsec', 'Astronomical unit'], answer: 3 },
	{ question: 'Which is the hardest natural substance?', options: ['Diamond', 'Graphite', 'Quartz', 'Topaz'], answer: 0 },
	{ question: 'Who discovered penicillin?', options: ['Marie Curie', 'Alexander Fleming', 'Louis Pasteur', 'Isaac Newton'], answer: 1 },
	{ question: 'Which language has the most native speakers worldwide?', options: ['Spanish', 'English', 'Mandarin Chinese', 'Hindi'], answer: 2 },
	{ question: 'How many continents are there on Earth?', options: ['5', '6', '7', '8'], answer: 2 },
	{ question: 'Which is commonly cited as the longest river in the world?', options: ['Amazon', 'Nile', 'Yangtze', 'Mississippi'], answer: 1 },
	{ question: 'Who was the first human to walk on the Moon?', options: ['Yuri Gagarin', 'Buzz Aldrin', 'Neil Armstrong', 'Michael Collins'], answer: 2 },
	{ question: 'What is the currency of the United Kingdom?', options: ['Euro', 'Dollar', 'Pound sterling', 'Franc'], answer: 2 },
	{ question: 'What is the chemical symbol for gold?', options: ['Ag', 'Au', 'Gd', 'Go'], answer: 1 },
	{ question: 'Which ocean is the largest on Earth?', options: ['Atlantic', 'Indian', 'Arctic', 'Pacific'], answer: 3 },
	{ question: 'What process do plants use to convert light into energy?', options: ['Respiration', 'Fermentation', 'Photosynthesis', 'Transpiration'], answer: 2 },
	{ question: 'What is the SI unit of force?', options: ['Joule', 'Watt', 'Pascal', 'Newton'], answer: 3 },
	{ question: 'Which is the tallest mountain in the world (above sea level)?', options: ['K2', 'Kangchenjunga', 'Mount Everest', 'Lhotse'], answer: 2 },
	{ question: "Who wrote the play 'Hamlet'?", options: ['Charles Dickens', 'William Shakespeare', 'Jane Austen', 'Mark Twain'], answer: 1 },
	{ question: 'Which gas do plants take in for photosynthesis?', options: ['Oxygen', 'Nitrogen', 'Carbon dioxide', 'Hydrogen'], answer: 2 },
	{ question: 'What is the capital of Australia?', options: ['Sydney', 'Melbourne', 'Canberra', 'Perth'], answer: 2 },
	{ question: 'Which language is used to style web pages?', options: ['HTML', 'Python', 'Java', 'CSS'], answer: 3 },
	{ question: 'How many degrees are in a full circle?', options: ['90', '180', '360', '720'], answer: 2 },
	{ question: 'How often are the modern Olympic Games held?', options: ['Every 2 years', 'Every 4 years', 'Every year', 'Every 6 years'], answer: 1 },
	{ question: 'Approximately how fast does light travel in a vacuum?', options: ['300 km/s', '300,000 km/s', '3,000 km/s', '30,000 km/s'], answer: 1 },
	{ question: 'Who developed the theory of relativity?', options: ['Isaac Newton', 'Nikola Tesla', 'Albert Einstein', 'Galileo Galilei'], answer: 2 },
	{ question: 'Which are the traditional primary colors for pigments?', options: ['Red, Green, Blue', 'Red, Yellow, Blue', 'Cyan, Magenta, Yellow', 'Red, Blue, White'], answer: 1 },
	{ question: 'Which is the smallest continent by land area?', options: ['Europe', 'Australia', 'Antarctica', 'South America'], answer: 1 },
	{ question: 'What is the largest organ of the human body?', options: ['Liver', 'Skin', 'Heart', 'Lungs'], answer: 1 },
	{ question: "Who painted 'The Starry Night'?", options: ['Claude Monet', 'Vincent van Gogh', 'Pablo Picasso', 'Edvard Munch'], answer: 1 },
	{ question: 'What does the abbreviation WWW stand for?', options: ['Wide World Web', 'Web Wide World', 'World Wide Web', 'Worldwide Web Works'], answer: 2 }
];

let currentIndex = 0;
const totalQuestions = questions.length;
const selections = new Array(totalQuestions).fill(null);
const TIME_PER_QUESTION = 20; // seconds
let timerInterval = null;
let timeLeft = TIME_PER_QUESTION;

// Cached elements
let questionEl, optionsEl, nextBtn, progressEl, resultEl, cardEl;

function init() {
	questionEl = document.getElementById('question');
	optionsEl = document.getElementById('options');
	nextBtn = document.getElementById('nextBtn');
	progressEl = document.getElementById('progress');
	resultEl = document.getElementById('result');
	cardEl = document.getElementById('card');
	timerEl = document.getElementById('timer');
	progressFillEl = document.getElementById('progressFill');

	if (!questionEl || !optionsEl || !nextBtn || !progressEl || !resultEl || !cardEl) {
		console.error('Missing DOM elements. Check IDs in index.html');
		return;
	}

	nextBtn.addEventListener('click', handleNext);

	// keyboard shortcut: N for next
	document.addEventListener('keydown', (e) => {
		if ((e.key === 'n' || e.key === 'N') && !nextBtn.disabled) nextBtn.click();
	});

	renderQuestion();
}

function renderQuestion() {
	const q = questions[currentIndex];
	progressEl.textContent = `Question ${currentIndex + 1} / ${totalQuestions}`;
	questionEl.textContent = q.question;

	optionsEl.innerHTML = '';
	q.options.forEach((opt, i) => {
		const div = document.createElement('div');
		div.className = 'option';
		div.tabIndex = 0;
		div.setAttribute('data-index', i);

		const label = document.createElement('div');
		label.className = 'label';
		label.textContent = String.fromCharCode(65 + i) + '.';

		const text = document.createElement('div');
		text.className = 'text';
		text.textContent = opt;

		div.appendChild(label);
		div.appendChild(text);

		if (selections[currentIndex] === i) div.classList.add('selected');

		div.addEventListener('click', () => selectOption(i));
		div.addEventListener('keydown', (e) => {
			if (e.key === 'Enter' || e.key === ' ') {
				e.preventDefault();
				selectOption(i);
			}
		});

		optionsEl.appendChild(div);
	});

	nextBtn.disabled = selections[currentIndex] === null;
	nextBtn.textContent = currentIndex === totalQuestions - 1 ? 'Finish' : 'Next';
	// update progress bar fill
	const pct = Math.round(((currentIndex) / (totalQuestions)) * 100);
	if (progressFillEl) progressFillEl.style.width = pct + '%';
	// reset and start timer
	resetTimer();
	startTimer();
}

function selectOption(index) {
	selections[currentIndex] = index;
	Array.from(optionsEl.children).forEach((child) => child.classList.remove('selected'));
	const chosen = optionsEl.querySelector(`[data-index='${index}']`);
	if (chosen) chosen.classList.add('selected');
	nextBtn.disabled = false;
}

function handleNext() {
	stopTimer();
	if (selections[currentIndex] === null) return;
	if (currentIndex < totalQuestions - 1) {
		currentIndex += 1;
		renderQuestion();
		window.scrollTo({ top: 0, behavior: 'smooth' });
	} else {
		showResult();
	}
}

function startTimer() {
	stopTimer();
	timeLeft = TIME_PER_QUESTION;
	updateTimerDisplay();
	timerInterval = setInterval(() => {
		timeLeft -= 1;
		updateTimerDisplay();
		if (timeLeft <= 0) {
			stopTimer();
			handleTimeout();
		}
	}, 1000);
}

function stopTimer() {
	if (timerInterval) {
		clearInterval(timerInterval);
		timerInterval = null;
	}
}

function resetTimer() {
	stopTimer();
	timeLeft = TIME_PER_QUESTION;
	updateTimerDisplay();
}

function updateTimerDisplay() {
	if (!timerEl) return;
	timerEl.textContent = `${timeLeft}s`;
	if (timeLeft <= 5) timerEl.classList.add('low'); else timerEl.classList.remove('low');
}

function handleTimeout() {
	// move forward when time's up; unanswered stays null (counts wrong)
	if (currentIndex < totalQuestions - 1) {
		currentIndex += 1;
		renderQuestion();
		window.scrollTo({ top: 0, behavior: 'smooth' });
	} else {
		showResult();
	}
}

function showResult() {
	stopTimer();
	const score = selections.reduce((acc, sel, i) => acc + (sel === questions[i].answer ? 1 : 0), 0);
	cardEl.style.display = 'none';
	resultEl.style.display = 'block';

	const pct = Math.round((score / totalQuestions) * 100);
	// build detailed results list
	let listHtml = '';
	questions.forEach((q, i) => {
		const user = selections[i];
		const isCorrect = user === q.answer;
		let opts = '';
		q.options.forEach((o, idx) => {
			const cls = idx === q.answer ? 'correct' : (idx === user ? 'wrong' : '');
			opts += `<div class="option ${cls}"><div class="label">${String.fromCharCode(65+idx)}.</div><div class="text">${o}</div></div>`;
		});
		listHtml += `<div class="question-item"><div class="q-text">${i+1}. ${q.question}</div><div class="options">${opts}</div><div style="margin-top:8px"><span class="status ${isCorrect? 'correct':'wrong'}">${isCorrect? 'Correct':'Wrong'}</span></div></div>`;
	});

	resultEl.innerHTML = `
		<div class="summary">
			<div class="score">${score} / ${totalQuestions}<small>${pct}%</small></div>
			<div class="small">Thank you for taking the quiz!</div>
		</div>
		<div class="results-list">${listHtml}</div>
		<div style="display:flex;justify-content:center"><button class="btn restart" id="restartBtn">Restart Quiz</button></div>
	`;

	document.getElementById('restartBtn').addEventListener('click', restartQuiz);
}

function restartQuiz() {
	for (let i = 0; i < selections.length; i++) selections[i] = null;
	currentIndex = 0;
	cardEl.style.display = 'block';
	resultEl.style.display = 'none';
	renderQuestion();
}

// Ensure initialization when page is ready
window.onload = init;

