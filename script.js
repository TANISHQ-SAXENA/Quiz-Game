const Data = [
            {
                question: "Who built Python?",
                options: ["James Gosling", "Bjarne Stroustrup", "Guido Van Rossum", "Mark Twain"],
                answer: "Guido Van Rossum"
            },
            {
                question: "What is the full form of XML?",
                options: ["Extendable Markup Language", "Extensible Markup Language", "Extense Markup Language", "Extended Markup Language"],
                answer: "Extensible Markup Language"
            },
            {
                question: "Who was developed CSS?",
                options: ["Dennis Ritchie", "Bjarne Stroustrup", "Mark Twain", "Håkon Wium Lie"],
                answer: "Håkon Wium Lie"
            },
            {
                question: "What is the full form of SNMP in Computer Network?",
                options: ["Simple Network Management Protocol", "Simple Network Monitor Protocol", "Simple Network Manage Protocol", "Simplify Network Management Protocol"],
                answer: "Simple Network Management Protocol"
            },
            {
                question: "Who was developed javascript?",
                options: ["Guido Van Rossum", "James Gosling", "Tim Berners-Lee", "Brendan Eich"],
                answer: "Brendan Eich"
            },
            {
                question: "Who was developed HTML?",
                options: ["Tim Berners-Lee", "James Gosling", "Håkon Wium Lie", "Brendan Eich"],
                answer: "Tim Berners-Lee"
            },
            {
                question: "CSS stands for?",
                options: ["Cascading Styling Sheets", "Cascade Style Sheets", "Cascading Style Sheets", "Cascade Styling Sheets"],
                answer: "Cascading Style Sheets"
            },
            {
                question: "When was JavaScript developed?",
                options: ["1996", "1990", "1994", "1995"],
                answer: "1995"
            },
            {
                question: "When was HTML developed?",
                options: ["1996", "1990", "1993", "1995"],
                answer: "1993"
            },
        ];

        let currentQuestion = 0;
        let score = 0;
        let timeLeft = 30;
        let timerInterval;
        const timerEl = document.getElementById('time');
        const questionEl = document.querySelector('.question');
        const optionsEl = document.querySelector('.options');
        const resultEl = document.querySelector('.result');
        const scoreEl = document.getElementById('score');
        const restartBtn = document.querySelector('.restartBtn');


        function loadQuestion() {
            if (currentQuestion >= Data.length) {
                endQuiz();
                return;
            }
            clearInterval(timerInterval);
            timeLeft = 30;
            timerEl.textContent = timeLeft;
            startTimer();
            const currentQuiz = Data[currentQuestion];
            questionEl.textContent = currentQuiz.question;
            optionsEl.innerHTML = '';
            currentQuiz.options.forEach(option => {
                const button = document.createElement('button');
                button.classList.add('option');
                button.textContent = option;
                button.onclick = () => checkAnswer(option);
                optionsEl.appendChild(button);
            });
        }

        function checkAnswer(selectedOption) {
            if (selectedOption === Data[currentQuestion].answer) {
                score++;
            }
            currentQuestion++;
            loadQuestion();
        }

        function startTimer() {
            timerInterval = setInterval(() => {
                timeLeft--;
                timerEl.textContent = timeLeft;
                if (timeLeft <= 0) {
                    clearInterval(timerInterval);
                    endQuiz();
                }
            }, 1000);
        }

        function endQuiz() {
            clearInterval(timerInterval);
            questionEl.style.display = 'none';
            optionsEl.style.display = 'none';
            resultEl.style.display = 'block';
            scoreEl.textContent = score;
            restartBtn.style.display = 'block';
        }

        restartBtn.addEventListener('click', () => {
            currentQuestion = 0;
            score = 0;
            timeLeft = 30;
            timerEl.textContent = timeLeft;

            questionEl.style.display = 'block';
            optionsEl.style.display = 'flex';
            resultEl.style.display = 'none';
            restartBtn.style.display = 'none';

            loadQuestion();
        });
loadQuestion();