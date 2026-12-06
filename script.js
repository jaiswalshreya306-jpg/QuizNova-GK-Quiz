
// =====================================
// QUIZNOVA - DYNAMIC GK QUIZ WEBSITE
// =====================================

// 1. QUIZ SETTINGS

const TOTAL_QUESTIONS = 10;
const TIME_LIMIT = 15;

let selectedQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let timeLeft = TIME_LIMIT;
let timerInterval = null;
let answered = false;
let wrongAnswers = 0;


// 2. HTML ELEMENTS

const homeScreen = document.getElementById("home-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
const homeBtn = document.getElementById("home-btn");
const quitBtn = document.getElementById("quit-btn");

const questionCounter = document.getElementById("question-counter");
const timerElement = document.getElementById("timer");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");
const progressBar = document.getElementById("progress-bar");
const feedback = document.getElementById("answer-feedback");
const answeredCount = document.getElementById("answered-count");

const finalScore = document.getElementById("final-score");
const correctCount = document.getElementById("correct-count");
const wrongCount = document.getElementById("wrong-count");
const percentage = document.getElementById("percentage");

const resultTitle = document.getElementById("result-title");
const resultDescription = document.getElementById("result-description");

const bestScoreHome = document.getElementById("best-score-home");
const bestScoreResult = document.getElementById("best-score-result");


// 3. QUESTION BANK - 110 MEDIUM LEVEL GK QUESTIONS

const questions = [

{
category: "Indian History",
question: "Who founded the Indian National Congress in 1885?",
options: ["Dadabhai Naoroji", "A.O. Hume", "W.C. Banerjee", "Surendranath Banerjee"],
answer: 1
},
{
category: "Indian History",
question: "Who was the first Governor-General of independent India?",
options: ["Lord Mountbatten", "C. Rajagopalachari", "Dr. Rajendra Prasad", "Jawaharlal Nehru"],
answer: 0
},
{
category: "Indian History",
question: "The Battle of Plassey was fought in which year?",
options: ["1757", "1764", "1857", "1773"],
answer: 0
},
{
category: "Indian History",
question: "Who introduced the Permanent Settlement in Bengal?",
options: ["Lord Dalhousie", "Lord Cornwallis", "Lord Curzon", "Lord Wellesley"],
answer: 1
},
{
category: "Indian History",
question: "Who was the founder of the Slave Dynasty in India?",
options: ["Iltutmish", "Balban", "Qutb-ud-din Aibak", "Alauddin Khilji"],
answer: 2
},
{
category: "Indian History",
question: "Who wrote the book 'The Discovery of India'?",
options: ["Mahatma Gandhi", "Jawaharlal Nehru", "B.R. Ambedkar", "Rabindranath Tagore"],
answer: 1
},
{
category: "Indian History",
question: "Who was known as the Iron Man of India?",
options: ["Subhas Chandra Bose", "Sardar Vallabhbhai Patel", "Bhagat Singh", "Lal Bahadur Shastri"],
answer: 1
},
{
category: "Indian History",
question: "Which movement was launched by Mahatma Gandhi in 1942?",
options: ["Non-Cooperation Movement", "Civil Disobedience Movement", "Quit India Movement", "Khilafat Movement"],
answer: 2
},
{
category: "Indian History",
question: "Who was the first Indian woman president of the Indian National Congress?",
options: ["Sarojini Naidu", "Annie Besant", "Vijaya Lakshmi Pandit", "Aruna Asaf Ali"],
answer: 0
},
{
category: "Indian History",
question: "The Jallianwala Bagh massacre took place in which year?",
options: ["1917", "1919", "1921", "1925"],
answer: 1
},

{
category: "Indian Polity",
question: "Which Article of the Indian Constitution deals with the Finance Commission?",
options: ["Article 280", "Article 324", "Article 356", "Article 370"],
answer: 0
},
{
category: "Indian Polity",
question: "Who is the constitutional head of India?",
options: ["Prime Minister", "President", "Chief Justice", "Home Minister"],
answer: 1
},
{
category: "Indian Polity",
question: "How many members can the President nominate to the Rajya Sabha?",
options: ["10", "12", "14", "15"],
answer: 1
},
{
category: "Indian Polity",
question: "Which Article deals with the Right to Constitutional Remedies?",
options: ["Article 14", "Article 19", "Article 21", "Article 32"],
answer: 3
},
{
category: "Indian Polity",
question: "Who appoints the Chief Election Commissioner of India?",
options: ["Prime Minister", "President", "Parliament", "Supreme Court"],
answer: 1
},
{
category: "Indian Polity",
question: "Which amendment added Fundamental Duties to the Constitution?",
options: ["42nd Amendment", "44th Amendment", "52nd Amendment", "61st Amendment"],
answer: 0
},
{
category: "Indian Polity",
question: "What is the minimum age required to become the President of India?",
options: ["25 years", "30 years", "35 years", "40 years"],
answer: 2
},
{
category: "Indian Polity",
question: "Who presides over the Lok Sabha?",
options: ["President", "Vice President", "Speaker", "Prime Minister"],
answer: 2
},
{
category: "Indian Polity",
question: "Which schedule of the Constitution contains the list of official languages?",
options: ["Fifth Schedule", "Sixth Schedule", "Seventh Schedule", "Eighth Schedule"],
answer: 3
},
{
category: "Indian Polity",
question: "Which Article provides for the National Emergency?",
options: ["Article 352", "Article 356", "Article 360", "Article 368"],
answer: 0
},

{
category: "Geography",
question: "Which is the longest river flowing entirely within India?",
options: ["Ganga", "Godavari", "Narmada", "Krishna"],
answer: 1
},
{
category: "Geography",
question: "Which Indian state has the longest coastline?",
options: ["Tamil Nadu", "Andhra Pradesh", "Gujarat", "Maharashtra"],
answer: 2
},
{
category: "Geography",
question: "Which strait separates India and Sri Lanka?",
options: ["Malacca Strait", "Palk Strait", "Bering Strait", "Hormuz Strait"],
answer: 1
},
{
category: "Geography",
question: "Which is the highest peak in the Western Ghats?",
options: ["Doddabetta", "Anamudi", "Mahendragiri", "Kalsubai"],
answer: 1
},
{
category: "Geography",
question: "Which river is known as the Sorrow of Bihar?",
options: ["Ganga", "Kosi", "Son", "Gandak"],
answer: 1
},
{
category: "Geography",
question: "Which Indian state is the largest producer of tea?",
options: ["Kerala", "Assam", "Karnataka", "West Bengal"],
answer: 1
},
{
category: "Geography",
question: "Which soil is best suited for cotton cultivation?",
options: ["Alluvial soil", "Red soil", "Black soil", "Laterite soil"],
answer: 2
},
{
category: "Geography",
question: "Which is the largest freshwater lake in India?",
options: ["Dal Lake", "Wular Lake", "Loktak Lake", "Chilika Lake"],
answer: 1
},
{
category: "Geography",
question: "The Tropic of Cancer passes through how many Indian states?",
options: ["6", "7", "8", "9"],
answer: 2
},
{
category: "Geography",
question: "Which Indian river flows through a rift valley?",
options: ["Godavari", "Narmada", "Yamuna", "Mahanadi"],
answer: 1
},

{
category: "World Geography",
question: "Which country has the largest number of natural lakes?",
options: ["Russia", "Canada", "USA", "Finland"],
answer: 1
},
{
category: "World Geography",
question: "Which is the world's largest peninsula?",
options: ["Indian Peninsula", "Arabian Peninsula", "Iberian Peninsula", "Scandinavian Peninsula"],
answer: 1
},
{
category: "World Geography",
question: "Which river flows through the city of Baghdad?",
options: ["Euphrates", "Tigris", "Jordan", "Nile"],
answer: 1
},
{
category: "World Geography",
question: "Which country is known as the Land of a Thousand Lakes?",
options: ["Norway", "Sweden", "Finland", "Iceland"],
answer: 2
},
{
category: "World Geography",
question: "Which is the smallest independent country in the world?",
options: ["Monaco", "Malta", "Vatican City", "San Marino"],
answer: 2
},
{
category: "World Geography",
question: "Which mountain range separates Europe and Asia?",
options: ["Alps", "Andes", "Ural Mountains", "Rocky Mountains"],
answer: 2
},
{
category: "World Geography",
question: "Which desert is located in Mongolia and China?",
options: ["Sahara", "Gobi", "Kalahari", "Atacama"],
answer: 1
},
{
category: "World Geography",
question: "Which country is home to the ancient city of Petra?",
options: ["Egypt", "Jordan", "Turkey", "Iran"],
answer: 1
},
{
category: "World Geography",
question: "Which is the deepest lake in the world?",
options: ["Lake Superior", "Lake Victoria", "Lake Baikal", "Lake Tanganyika"],
answer: 2
},
{
category: "World Geography",
question: "Which ocean is the Bermuda Triangle located in?",
options: ["Pacific Ocean", "Indian Ocean", "Atlantic Ocean", "Arctic Ocean"],
answer: 2
},

{
category: "Science",
question: "What is the SI unit of electric resistance?",
options: ["Volt", "Ampere", "Ohm", "Watt"],
answer: 2
},
{
category: "Science",
question: "Which scientist discovered the neutron?",
options: ["J.J. Thomson", "James Chadwick", "Ernest Rutherford", "Niels Bohr"],
answer: 1
},
{
category: "Science",
question: "What is the chemical symbol of potassium?",
options: ["P", "Po", "K", "Pt"],
answer: 2
},
{
category: "Science",
question: "Which gas is used in electric bulbs?",
options: ["Oxygen", "Argon", "Hydrogen", "Carbon dioxide"],
answer: 1
},
{
category: "Science",
question: "What is the pH value of pure water at 25°C?",
options: ["5", "6", "7", "8"],
answer: 2
},
{
category: "Science",
question: "Which lens is used to correct myopia?",
options: ["Convex lens", "Concave lens", "Cylindrical lens", "Bifocal lens"],
answer: 1
},
{
category: "Science",
question: "Which phenomenon causes the blue colour of the sky?",
options: ["Reflection", "Refraction", "Scattering of light", "Dispersion"],
answer: 2
},
{
category: "Science",
question: "Which metal is the best conductor of electricity?",
options: ["Copper", "Aluminium", "Silver", "Iron"],
answer: 2
},
{
category: "Science",
question: "What is the speed of light in vacuum approximately?",
options: ["3 × 10⁶ m/s", "3 × 10⁸ m/s", "3 × 10¹⁰ m/s", "3 × 10⁴ m/s"],
answer: 1
},
{
category: "Science",
question: "Which instrument measures atmospheric pressure?",
options: ["Thermometer", "Barometer", "Hygrometer", "Anemometer"],
answer: 1
},

{
category: "Biology",
question: "Which part of the brain controls body balance?",
options: ["Cerebrum", "Cerebellum", "Medulla", "Hypothalamus"],
answer: 1
},
{
category: "Biology",
question: "Which blood cells help in clotting?",
options: ["Red blood cells", "White blood cells", "Platelets", "Plasma"],
answer: 2
},
{
category: "Biology",
question: "Which vitamin is also known as ascorbic acid?",
options: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"],
answer: 2
},
{
category: "Biology",
question: "Which is the functional unit of the kidney?",
options: ["Neuron", "Nephron", "Alveolus", "Villi"],
answer: 1
},
{
category: "Biology",
question: "Which hormone regulates blood sugar levels?",
options: ["Adrenaline", "Insulin", "Thyroxine", "Estrogen"],
answer: 1
},
{
category: "Biology",
question: "Which pigment gives plants their green colour?",
options: ["Haemoglobin", "Melanin", "Chlorophyll", "Carotene"],
answer: 2
},
{
category: "Biology",
question: "What is the largest gland in the human body?",
options: ["Pancreas", "Thyroid", "Liver", "Pituitary"],
answer: 2
},
{
category: "Biology",
question: "Which part of the cell contains genetic material?",
options: ["Cytoplasm", "Nucleus", "Cell membrane", "Ribosome"],
answer: 1
},
{
category: "Biology",
question: "Which blood group is known as the universal plasma donor?",
options: ["O", "A", "B", "AB"],
answer: 3
},
{
category: "Biology",
question: "Which organ produces insulin?",
options: ["Liver", "Kidney", "Pancreas", "Heart"],
answer: 2
},

{
category: "Economics",
question: "Where is the headquarters of the Reserve Bank of India?",
options: ["New Delhi", "Mumbai", "Kolkata", "Chennai"],
answer: 1
},
{
category: "Economics",
question: "Which institution replaced the Planning Commission in India?",
options: ["Finance Commission", "NITI Aayog", "RBI", "SEBI"],
answer: 1
},
{
category: "Economics",
question: "What does GDP stand for?",
options: ["Gross Domestic Product", "General Domestic Price", "Gross Development Plan", "Global Domestic Production"],
answer: 0
},
{
category: "Economics",
question: "Which organisation regulates the securities market in India?",
options: ["RBI", "SEBI", "NABARD", "IRDAI"],
answer: 1
},
{
category: "Economics",
question: "Which tax replaced many indirect taxes in India in 2017?",
options: ["Income Tax", "GST", "Wealth Tax", "Corporate Tax"],
answer: 1
},
{
category: "Economics",
question: "What is the full form of CRR in banking?",
options: ["Cash Reserve Ratio", "Credit Return Rate", "Capital Reserve Rate", "Current Reserve Ratio"],
answer: 0
},
{
category: "Economics",
question: "Which bank is known as the central bank of India?",
options: ["State Bank of India", "Punjab National Bank", "Reserve Bank of India", "Bank of Baroda"],
answer: 2
},
{
category: "Economics",
question: "What does inflation mean?",
options: ["Fall in prices", "Rise in general price level", "Increase in exports", "Decrease in money supply"],
answer: 1
},
{
category: "Economics",
question: "Which organisation publishes the Human Development Report?",
options: ["World Bank", "UNDP", "IMF", "WTO"],
answer: 1
},
{
category: "Economics",
question: "Where is the headquarters of the World Trade Organization?",
options: ["New York", "Paris", "Geneva", "Washington, D.C."],
answer: 2
},

{
category: "World Organisations",
question: "Where is the headquarters of the United Nations located?",
options: ["London", "Geneva", "New York", "Paris"],
answer: 2
},
{
category: "World Organisations",
question: "When was the World Health Organization established?",
options: ["1945", "1946", "1948", "1950"],
answer: 2
},
{
category: "World Organisations",
question: "Where is the headquarters of UNESCO?",
options: ["Rome", "Paris", "Vienna", "Geneva"],
answer: 1
},
{
category: "World Organisations",
question: "Which organisation is responsible for international monetary cooperation?",
options: ["IMF", "UNICEF", "WHO", "UNESCO"],
answer: 0
},
{
category: "World Organisations",
question: "Where is the headquarters of the International Court of Justice?",
options: ["Geneva", "New York", "The Hague", "Brussels"],
answer: 2
},
{
category: "World Organisations",
question: "Which day is celebrated as United Nations Day?",
options: ["21 September", "24 October", "10 December", "5 June"],
answer: 1
},
{
category: "World Organisations",
question: "Where is the headquarters of the International Labour Organization?",
options: ["Geneva", "New York", "London", "Rome"],
answer: 0
},
{
category: "World Organisations",
question: "Which organisation works primarily for children's welfare worldwide?",
options: ["UNICEF", "IMF", "WTO", "ILO"],
answer: 0
},
{
category: "World Organisations",
question: "Where is the headquarters of the World Bank?",
options: ["Geneva", "Washington, D.C.", "Paris", "London"],
answer: 1
},
{
category: "World Organisations",
question: "Which organisation awards the Nobel Peace Prize?",
options: ["Swedish Academy", "Norwegian Nobel Committee", "United Nations", "European Union"],
answer: 1
},

{
category: "Sports",
question: "How many players are there in a standard volleyball team on the court?",
options: ["5", "6", "7", "11"],
answer: 1
},
{
category: "Sports",
question: "The Thomas Cup is associated with which sport?",
options: ["Tennis", "Badminton", "Hockey", "Football"],
answer: 1
},
{
category: "Sports",
question: "Which country hosted the first modern Olympic Games in 1896?",
options: ["France", "Greece", "Italy", "United Kingdom"],
answer: 1
},
{
category: "Sports",
question: "The Durand Cup is associated with which sport?",
options: ["Cricket", "Football", "Hockey", "Tennis"],
answer: 1
},
{
category: "Sports",
question: "How many rings are there in the Olympic symbol?",
options: ["4", "5", "6", "7"],
answer: 1
},
{
category: "Sports",
question: "Which country won the first Cricket World Cup in 1975?",
options: ["Australia", "India", "West Indies", "England"],
answer: 2
},
{
category: "Sports",
question: "The term 'Deuce' is commonly used in which sport?",
options: ["Football", "Tennis", "Cricket", "Basketball"],
answer: 1
},
{
category: "Sports",
question: "Which Indian athlete is known as the Flying Sikh?",
options: ["P.T. Usha", "Milkha Singh", "Neeraj Chopra", "Dhanraj Pillay"],
answer: 1
},
{
category: "Sports",
question: "The Ryder Cup is associated with which sport?",
options: ["Golf", "Tennis", "Polo", "Badminton"],
answer: 0
},
{
category: "Sports",
question: "How many squares are there on a standard chessboard?",
options: ["56", "64", "72", "81"],
answer: 1
},

{
category: "Art and Literature",
question: "Who wrote the novel 'Godan'?",
options: ["Rabindranath Tagore", "Munshi Premchand", "Mulk Raj Anand", "Bankim Chandra Chatterjee"],
answer: 1
},
{
category: "Art and Literature",
question: "Who wrote 'The Guide'?",
options: ["R.K. Narayan", "Khushwant Singh", "Vikram Seth", "Amitav Ghosh"],
answer: 0
},
{
category: "Art and Literature",
question: "Who composed the famous Sanskrit play 'Abhijnanasakuntalam'?",
options: ["Banabhatta", "Kalidasa", "Bhavabhuti", "Bharavi"],
answer: 1
},
{
category: "Art and Literature",
question: "Who painted the famous artwork 'The Starry Night'?",
options: ["Claude Monet", "Vincent van Gogh", "Pablo Picasso", "Salvador Dalí"],
answer: 1
},
{
category: "Art and Literature",
question: "Which language was used for most of Ashoka's inscriptions?",
options: ["Sanskrit", "Prakrit", "Tamil", "Pali"],
answer: 1
},
{
category: "Art and Literature",
question: "Who wrote the book 'Wings of Fire'?",
options: ["A.P.J. Abdul Kalam and Arun Tiwari", "Vikram Sarabhai", "R.K. Narayan", "Chetan Bhagat"],
answer: 0
},
{
category: "Art and Literature",
question: "Which Indian classical dance form originated in Kerala?",
options: ["Bharatanatyam", "Kathak", "Kathakali", "Odissi"],
answer: 2
},
{
category: "Art and Literature",
question: "Which Indian classical music tradition is mainly associated with North India?",
options: ["Carnatic", "Hindustani", "Folk", "Western"],
answer: 1
},
{
category: "Art and Literature",
question: "Who wrote the national song 'Vande Mataram'?",
options: ["Rabindranath Tagore", "Bankim Chandra Chatterjee", "Sarojini Naidu", "Muhammad Iqbal"],
answer: 1
},
{
category: "Art and Literature",
question: "Which monument was built by Shah Jahan in memory of Mumtaz Mahal?",
options: ["Red Fort", "Humayun's Tomb", "Taj Mahal", "Qutub Minar"],
answer: 2
},

{
category: "Technology",
question: "Who is known as the father of the computer?",
options: ["Alan Turing", "Charles Babbage", "Bill Gates", "John von Neumann"],
answer: 1
},
{
category: "Technology",
question: "What does HTTP stand for?",
options: ["HyperText Transfer Protocol", "High Transfer Text Program", "Hyper Transfer Technical Process", "Home Tool Transfer Protocol"],
answer: 0
},
{
category: "Technology",
question: "Which company developed the Android operating system initially?",
options: ["Apple", "Microsoft", "Android Inc.", "IBM"],
answer: 2
},
{
category: "Technology",
question: "What does CPU stand for?",
options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Control Processing User"],
answer: 0
},
{
category: "Technology",
question: "Which number system is used internally by computers?",
options: ["Decimal", "Binary", "Octal only", "Roman"],
answer: 1
},
{
category: "Technology",
question: "Who co-founded Microsoft with Bill Gates?",
options: ["Steve Jobs", "Paul Allen", "Larry Page", "Steve Wozniak"],
answer: 1
},
{
category: "Technology",
question: "What does URL stand for?",
options: ["Uniform Resource Locator", "Universal Record Link", "Unified Reference Location", "User Resource Language"],
answer: 0
},
{
category: "Technology",
question: "Which protocol is primarily used to send emails?",
options: ["FTP", "SMTP", "HTTP", "SSH"],
answer: 1
},
{
category: "Technology",
question: "What does RAM stand for?",
options: ["Read Access Memory", "Random Access Memory", "Rapid Action Module", "Run Active Memory"],
answer: 1
},
{
category: "Technology",
question: "Which company created the Java programming language?",
options: ["Microsoft", "Sun Microsystems", "IBM", "Apple"],
answer: 1
},

{
category: "Environment",
question: "Which layer of the atmosphere contains the ozone layer?",
options: ["Troposphere", "Stratosphere", "Mesosphere", "Thermosphere"],
answer: 1
},
{
category: "Environment",
question: "Which gas is mainly responsible for acid rain?",
options: ["Oxygen", "Sulphur dioxide", "Hydrogen", "Helium"],
answer: 1
},
{
category: "Environment",
question: "What is the main cause of eutrophication in water bodies?",
options: ["Excess nutrients", "Low temperature", "High oxygen", "Excess salt"],
answer: 0
},
{
category: "Environment",
question: "Which international agreement aims to protect the ozone layer?",
options: ["Kyoto Protocol", "Montreal Protocol", "Paris Agreement", "Geneva Convention"],
answer: 1
},
{
category: "Environment",
question: "Which gas is commonly used as a reference for measuring global warming impact?",
options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"],
answer: 1
},
{
category: "Environment",
question: "Which Indian national park is famous for the one-horned rhinoceros?",
options: ["Gir National Park", "Kaziranga National Park", "Ranthambore National Park", "Jim Corbett National Park"],
answer: 1
},
{
category: "Environment",
question: "What is the main source of energy for Earth's climate system?",
options: ["Moon", "Sun", "Volcanoes", "Ocean currents"],
answer: 1
},
{
category: "Environment",
question: "Which movement is associated with the protection of trees in India?",
options: ["Chipko Movement", "Bhoodan Movement", "Swadeshi Movement", "White Revolution"],
answer: 0
},
{
category: "Environment",
question: "Which day is celebrated as World Environment Day?",
options: ["22 April", "5 June", "16 September", "21 March"],
answer: 1
},
{
category: "Environment",
question: "Which gas is released in large quantities by burning fossil fuels?",
options: ["Carbon dioxide", "Helium", "Neon", "Hydrogen"],
answer: 0
}

];


// 4. RANDOM QUESTION AND OPTION SHUFFLING

function shuffleArray(array) {
    const shuffled = [...array];

    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    return shuffled;
}


// Shuffle options without losing the correct answer

function shuffleQuestionOptions(question) {
    const correctAnswer = question.options[question.answer];

    const shuffledOptions = shuffleArray(question.options);

    return {
        ...question,
        options: shuffledOptions,
        answer: shuffledOptions.indexOf(correctAnswer)
    };
}


// 5. BEST SCORE SYSTEM

function getBestScore() {
    return Number(localStorage.getItem("quizNovaBestScore")) || 0;
}

function updateBestScoreDisplay() {
    const best = getBestScore();

    if (bestScoreHome) bestScoreHome.textContent = best;
    if (bestScoreResult) bestScoreResult.textContent = best;
}

updateBestScoreDisplay();


// 6. START QUIZ

function startQuiz() {

    clearInterval(timerInterval);

    score = 0;
    wrongAnswers = 0;
    currentQuestionIndex = 0;

    selectedQuestions = shuffleArray(questions)
        .slice(0, TOTAL_QUESTIONS)
        .map(question => shuffleQuestionOptions(question));

    homeScreen.classList.remove("active");
    resultScreen.classList.remove("active");
    quizScreen.classList.add("active");

    showQuestion();
}


// 7. DISPLAY QUESTION

function showQuestion() {

    clearInterval(timerInterval);

    answered = false;
    timeLeft = TIME_LIMIT;

    const currentQuestion = selectedQuestions[currentQuestionIndex];

    questionCounter.textContent =
        `QUESTION ${currentQuestionIndex + 1} OF ${TOTAL_QUESTIONS}`;

    questionText.textContent = currentQuestion.question;

    document.getElementById("question-category").textContent =
        currentQuestion.category.toUpperCase();

    timerElement.textContent = timeLeft;

    timerElement.parentElement.classList.remove("warning");

    progressBar.style.width =
        `${(currentQuestionIndex / TOTAL_QUESTIONS) * 100}%`;

    feedback.textContent = "";

    answeredCount.textContent =
        `${currentQuestionIndex} answered`;

    optionsContainer.innerHTML = "";

    nextBtn.disabled = true;

    nextBtn.textContent =
        currentQuestionIndex === TOTAL_QUESTIONS - 1
            ? "See Results →"
            : "Next Question →";

    currentQuestion.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "option-btn";

        button.textContent = `${index + 1}. ${option}`;

        button.addEventListener("click", () => {
            selectAnswer(index);
        });

        optionsContainer.appendChild(button);

    });

    startTimer();
}


// 8. TIMER

function startTimer() {

    timerInterval = setInterval(() => {

        timeLeft--;

        timerElement.textContent = timeLeft;

        if (timeLeft <= 5) {
            timerElement.parentElement.classList.add("warning");
        }

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            timeUp();
        }

    }, 1000);

}


// 9. ANSWER SELECTION

function selectAnswer(selectedIndex) {

    if (answered) return;

    answered = true;

    clearInterval(timerInterval);

    const currentQuestion = selectedQuestions[currentQuestionIndex];

    const allOptions = document.querySelectorAll(".option-btn");

    allOptions.forEach((button, index) => {

        button.disabled = true;

        if (index === currentQuestion.answer) {
            button.classList.add("correct");
        }

    });

    if (selectedIndex === currentQuestion.answer) {

        score++;

        feedback.textContent = "✓ Excellent! Correct Answer!";
        feedback.style.color = "#4ade80";

    } else {

        wrongAnswers++;

        allOptions[selectedIndex].classList.add("wrong");

        feedback.textContent =
            `✗ Incorrect! Correct answer: ${currentQuestion.options[currentQuestion.answer]}`;

        feedback.style.color = "#f87171";

    }

    answeredCount.textContent =
        `${currentQuestionIndex + 1} answered`;

    nextBtn.disabled = false;

}


// 10. TIME UP

function timeUp() {

    if (answered) return;

    answered = true;

    wrongAnswers++;

    const currentQuestion = selectedQuestions[currentQuestionIndex];

    const allOptions = document.querySelectorAll(".option-btn");

    allOptions.forEach((button, index) => {

        button.disabled = true;

        if (index === currentQuestion.answer) {
            button.classList.add("correct");
        }

    });

    feedback.textContent =
        `⏰ Time's up! Correct answer: ${currentQuestion.options[currentQuestion.answer]}`;

    feedback.style.color = "#fbbf24";

    answeredCount.textContent =
        `${currentQuestionIndex + 1} answered`;

    nextBtn.disabled = false;

}


// 11. NEXT QUESTION

function nextQuestion() {

    if (!answered) return;

    currentQuestionIndex++;

    if (currentQuestionIndex < TOTAL_QUESTIONS) {

        showQuestion();

    } else {

        showResults();

    }

}


// 12. SHOW RESULTS

function showResults() {

    clearInterval(timerInterval);

    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");

    const accuracy = Math.round((score / TOTAL_QUESTIONS) * 100);

    finalScore.textContent = score;
    correctCount.textContent = score;
    wrongCount.textContent = wrongAnswers;
    percentage.textContent = `${accuracy}%`;

    let best = getBestScore();

    if (score > best) {

        best = score;

        localStorage.setItem("quizNovaBestScore", best);

    }

    updateBestScoreDisplay();

    if (score === 10) {

        resultTitle.textContent = "Perfect Score! 🏆";

        resultDescription.textContent =
            "Outstanding! You answered every question correctly. You are a GK champion!";

    } else if (score >= 8) {

        resultTitle.textContent = "Excellent Work! 🌟";

        resultDescription.textContent =
            "Amazing performance! Your general knowledge is impressive.";

    } else if (score >= 6) {

        resultTitle.textContent = "Great Job! 🎉";

        resultDescription.textContent =
            "You did really well. Keep learning and improving!";

    } else if (score >= 4) {

        resultTitle.textContent = "Good Effort! 💪";

        resultDescription.textContent =
            "You are making progress. Practice more and challenge yourself again!";

    } else {

        resultTitle.textContent = "Keep Practicing! 📚";

        resultDescription.textContent =
            "Every expert starts as a beginner. Learn more and try again!";

    }

}


// 13. BACK TO HOME

function goHome() {

    clearInterval(timerInterval);

    quizScreen.classList.remove("active");
    resultScreen.classList.remove("active");

    homeScreen.classList.add("active");

    updateBestScoreDisplay();

}


// 14. BUTTON EVENTS

startBtn.addEventListener("click", startQuiz);

nextBtn.addEventListener("click", nextQuestion);

restartBtn.addEventListener("click", startQuiz);

homeBtn.addEventListener("click", goHome);

quitBtn.addEventListener("click", () => {

    const confirmExit = confirm(
        "Are you sure you want to exit the quiz? Your current attempt will end."
    );

    if (confirmExit) {
        goHome();
    }

});


// 15. KEYBOARD SHORTCUTS

document.addEventListener("keydown", (event) => {

    if (!quizScreen.classList.contains("active")) return;

    if (answered) return;

    const key = Number(event.key);

    if (key >= 1 && key <= 4) {

        const optionButtons = document.querySelectorAll(".option-btn");

        if (optionButtons[key - 1]) {
            optionButtons[key - 1].click();
        }

    }

});


// =====================================
// QUIZNOVA READY!
// =====================================

console.log("QuizNova loaded successfully!");
console.log("Total questions:", questions.length);
console.log("Questions per attempt:", TOTAL_QUESTIONS);
