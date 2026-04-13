const slidesData = [
  // --- TITLE LANDING PAGE ---
  {
    type: "Welcome",
    title: "First Conditionals",
    description: "Welcome to the First Conditionals interactive exercises! Click 'Next' to begin.",
    customRender: `
      <div style="text-align: center; margin-top: 2rem;">
        <p style="font-size: 1.2rem; line-height: 1.8;">Prepare yourself for the activities covering sentence completion, matching challenges, and predictive construction.</p>
      </div>
    `,
    answers: []
  },

  // --- ACTIVITY 1: Complete the Sentence (Grammar Warm-up) ---
  {
    type: "Activity 1: Complete the Sentence",
    title: "Grammar Warm-up",
    description: "Present Simple in the 'if' clause, 'will' in the result.",
    questions: [
      "1. If she <span class='blank'></span> (finish) work early, she <span class='blank'></span> (come) to the party.",
      "2. We <span class='blank'></span> (miss) the train if we <span class='blank'></span> (not leave) now.",
      "3. They <span class='blank'></span> (get) wet if they <span class='blank'></span> (not bring) an umbrella.",
      "4. I <span class='blank'></span> (pass) the exam if I <span class='blank'></span> (study) hard.",
      "5. He <span class='blank'></span> (feel) better if he <span class='blank'></span> (take) the medicine."
    ],
    answers: [
      "1. If she <span class='highlight'>finishes</span> work early, she <span class='highlight'>will come</span> to the party.",
      "2. We <span class='highlight'>will miss</span> the train if we <span class='highlight'>don't leave</span> now.",
      "3. They <span class='highlight'>will get</span> wet if they <span class='highlight'>don't bring</span> an umbrella.",
      "4. I <span class='highlight'>will pass</span> the exam if I <span class='highlight'>study</span> hard.",
      "5. He <span class='highlight'>will feel</span> better if he <span class='highlight'>takes</span> the medicine."
    ]
  },
  {
    type: "Activity 1: Complete the Sentence",
    title: "Grammar Warm-up (Part 2)",
    questions: [
      "6. If it <span class='blank'></span> (snow) tomorrow, we <span class='blank'></span> (make) a snowman.",
      "7. You <span class='blank'></span> (be) tired if you <span class='blank'></span> (not go) to bed early.",
      "8. If I <span class='blank'></span> (see) Marco, I <span class='blank'></span> (tell) him about the meeting.",
      "9. My parents <span class='blank'></span> (be) angry if I <span class='blank'></span> (not clean) my room.",
      "10. If we <span class='blank'></span> (go) to the supermarket, we <span class='blank'></span> (buy) some milk."
    ],
    answers: [
      "6. If it <span class='highlight'>snows</span> tomorrow, we <span class='highlight'>will make</span> a snowman.",
      "7. You <span class='highlight'>will be</span> tired if you <span class='highlight'>don't go</span> to bed early.",
      "8. If I <span class='highlight'>see</span> Marco, I <span class='highlight'>will tell</span> him about the meeting.",
      "9. My parents <span class='highlight'>will be</span> angry if I <span class='highlight'>don't clean</span> my room.",
      "10. If we <span class='highlight'>go</span> to the supermarket, we <span class='highlight'>will buy</span> some milk."
    ]
  },

  // --- ACTIVITY 2: The Matching Challenge ---
  {
    type: "Activity 2: The Matching Challenge",
    title: "Daily Life",
    customRender: `
      <div class="match-grid">
        <div class="match-col">
          <div class="match-item">1. If I miss the bus...</div>
          <div class="match-item">2. If we go to the beach...</div>
          <div class="match-item">3. If you give her a gift...</div>
          <div class="match-item">4. If he saves his money...</div>
          <div class="match-item">5. If they don't hurry...</div>
        </div>
        <div class="match-col"></div>
        <div class="match-col">
          <div class="match-item">A. she will be very happy.</div>
          <div class="match-item">B. I will walk to school.</div>
          <div class="match-item">C. he will buy a new phone.</div>
          <div class="match-item">D. we will swim in the sea.</div>
          <div class="match-item">E. they will be late for class.</div>
        </div>
      </div>
    `,
    answers: [
      "1. If I miss the bus... <span class='highlight'>B. I will walk to school.</span>",
      "2. If we go to the beach... <span class='highlight'>D. we will swim in the sea.</span>",
      "3. If you give her a gift... <span class='highlight'>A. she will be very happy.</span>",
      "4. If he saves his money... <span class='highlight'>C. he will buy a new phone.</span>",
      "5. If they don't hurry... <span class='highlight'>E. they will be late for class.</span>"
    ]
  },
  {
    type: "Activity 2: The Matching Challenge",
    title: "School & Exams",
    customRender: `
      <div class="match-grid">
        <div class="match-col">
          <div class="match-item">1. If you study every day...</div>
          <div class="match-item">2. If the teacher is tired...</div>
          <div class="match-item">3. If I go to the library...</div>
          <div class="match-item">4. If we forget our pens...</div>
          <div class="match-item">5. If they talk in class...</div>
        </div>
        <div class="match-col"></div>
        <div class="match-col">
          <div class="match-item">A. I will borrow a book.</div>
          <div class="match-item">B. you will pass the exam.</div>
          <div class="match-item">C. she will give us less homework.</div>
          <div class="match-item">D. the teacher will be angry.</div>
          <div class="match-item">E. we won't be able to write.</div>
        </div>
      </div>
    `,
    answers: [
      "1. If you study every day... <span class='highlight'>B. you will pass the exam.</span>",
      "2. If the teacher is tired... <span class='highlight'>C. she will give us less homework.</span>",
      "3. If I go to the library... <span class='highlight'>A. I will borrow a book.</span>",
      "4. If we forget our pens... <span class='highlight'>E. we won't be able to write.</span>",
      "5. If they talk in class... <span class='highlight'>D. the teacher will be angry.</span>"
    ]
  },
  {
    type: "Activity 2: The Matching Challenge",
    title: "Food & Health",
    customRender: `
      <div class="match-grid">
        <div class="match-col">
          <div class="match-item">1. If you eat too much candy...</div>
          <div class="match-item">2. If I drink a lot of water...</div>
          <div class="match-item">3. If she cooks dinner...</div>
          <div class="match-item">4. If you don't wear a jacket...</div>
          <div class="match-item">5. If we exercise today...</div>
        </div>
        <div class="match-col"></div>
        <div class="match-col">
          <div class="match-item">A. you will feel cold.</div>
          <div class="match-item">B. your teeth will hurt.</div>
          <div class="match-item">C. I will be very healthy.</div>
          <div class="match-item">D. it will taste delicious.</div>
          <div class="match-item">E. we will sleep better tonight.</div>
        </div>
      </div>
    `,
    answers: [
      "1. If you eat too much candy... <span class='highlight'>B. your teeth will hurt.</span>",
      "2. If I drink a lot of water... <span class='highlight'>C. I will be very healthy.</span>",
      "3. If she cooks dinner... <span class='highlight'>D. it will taste delicious.</span>",
      "4. If you don't wear a jacket... <span class='highlight'>A. you will feel cold.</span>",
      "5. If we exercise today... <span class='highlight'>E. we will sleep better tonight.</span>"
    ]
  },
  {
    type: "Activity 2: The Matching Challenge",
    title: "Technology",
    customRender: `
      <div class="match-grid">
        <div class="match-col">
          <div class="match-item">1. If the Wi-Fi doesn't work...</div>
          <div class="match-item">2. If I find my camera...</div>
          <div class="match-item">3. If you press that button...</div>
          <div class="match-item">4. If your battery dies...</div>
          <div class="match-item">5. If you make a mistake...</div>
        </div>
        <div class="match-col"></div>
        <div class="match-col">
          <div class="match-item">A. I will take a photo.</div>
          <div class="match-item">B. you will lose the game.</div>
          <div class="match-item">C. I won't watch YouTube.</div>
          <div class="match-item">D. the computer will turn off.</div>
          <div class="match-item">E. your phone will stop working.</div>
        </div>
      </div>
    `,
    answers: [
      "1. If the Wi-Fi doesn't work... <span class='highlight'>C. I won't watch YouTube.</span>",
      "2. If I find my camera... <span class='highlight'>A. I will take a photo.</span>",
      "3. If you press that button... <span class='highlight'>D. the computer will turn off.</span>",
      "4. If your battery dies... <span class='highlight'>E. your phone will stop working.</span>",
      "5. If you make a mistake... <span class='highlight'>B. you will lose the game.</span>"
    ]
  },
  {
    type: "Activity 2: The Matching Challenge",
    title: "Weekend Plans",
    customRender: `
      <div class="match-grid">
        <div class="match-col">
          <div class="match-item">1. If it rains on Saturday...</div>
          <div class="match-item">2. If my friend calls me...</div>
          <div class="match-item">3. If the sun shines...</div>
          <div class="match-item">4. If she is tired...</div>
          <div class="match-item">5. If we have time...</div>
        </div>
        <div class="match-col"></div>
        <div class="match-col">
          <div class="match-item">A. we will go to the cinema.</div>
          <div class="match-item">B. we will go to the park.</div>
          <div class="match-item">C. she will stay in bed.</div>
          <div class="match-item">D. we will talk for hours.</div>
          <div class="match-item">E. we will play video games.</div>
        </div>
      </div>
    `,
    answers: [
      "1. If it rains on Saturday... <span class='highlight'>A. we will go to the cinema.</span>",
      "2. If my friend calls me... <span class='highlight'>D. we will talk for hours.</span>",
      "3. If the sun shines... <span class='highlight'>B. we will go to the park.</span>",
      "4. If she is tired... <span class='highlight'>C. she will stay in bed.</span>",
      "5. If we have time... <span class='highlight'>E. we will play video games.</span>"
    ]
  },

  // --- ACTIVITY 3: Predict the Future ---
  {
    type: "Activity 3: Predict the Future",
    title: "Sentence Completion",
    description: "Students must finish the sentences with their own ideas.",
    questions: [
      "1. If I win the lottery, I...",
      "2. If it is very hot this summer, we...",
      "3. If my friends come to my house, we...",
      "4. If I don't have homework tonight, I...",
      "5. If I find a wallet on the street, I..."
    ],
    answers: [
      "(Sample Answer) 1. If I win the lottery, I <span class='highlight'>will buy a big house.</span>",
      "(Sample Answer) 2. If it is very hot this summer, we <span class='highlight'>will go to the beach every day.</span>",
      "(Sample Answer) 3. If my friends come to my house, we <span class='highlight'>will play video games.</span>",
      "(Sample Answer) 4. If I don't have homework tonight, I <span class='highlight'>will watch a movie.</span>",
      "(Sample Answer) 5. If I find a wallet on the street, I <span class='highlight'>will take it to the police.</span>"
    ]
  },
  {
    type: "Activity 3: Predict the Future",
    title: "Sentence Completion (Part 2)",
    questions: [
      "6. If I learn to speak English perfectly, I...",
      "7. If I go to a restaurant, I...",
      "8. If my cat speaks to me, I...",
      "9. If I lose my keys, I...",
      "10. If I see a famous person, I..."
    ],
    answers: [
      "(Sample Answer) 6. If I learn to speak English perfectly, I <span class='highlight'>will travel the world.</span>",
      "(Sample Answer) 7. If I go to a restaurant, I <span class='highlight'>will order pizza.</span>",
      "(Sample Answer) 8. If my cat speaks to me, I <span class='highlight'>will faint!</span>",
      "(Sample Answer) 9. If I lose my keys, I <span class='highlight'>will call my parents.</span>",
      "(Sample Answer) 10. If I see a famous person, I <span class='highlight'>will ask for an autograph.</span>"
    ]
  },
  {
    type: "Activity 3: Predict the Future",
    title: "Sentence Completion (Part 3)",
    questions: [
      "11. If we have a long holiday, we...",
      "12. If I eat a lot of pizza, I...",
      "13. If the teacher cancels the test, we...",
      "14. If I buy a new car, I...",
      "15. If it rains during the football match, they..."
    ],
    answers: [
      "(Sample Answer) 11. If we have a long holiday, we <span class='highlight'>will go to the mountains.</span>",
      "(Sample Answer) 12. If I eat a lot of pizza, I <span class='highlight'>will feel sick.</span>",
      "(Sample Answer) 13. If the teacher cancels the test, we <span class='highlight'>will celebrate.</span>",
      "(Sample Answer) 14. If I buy a new car, I <span class='highlight'>will drive my friends around.</span>",
      "(Sample Answer) 15. If it rains during the football match, they <span class='highlight'>will get very dirty.</span>"
    ]
  },
  {
    type: "Activity 3: Predict the Future",
    title: "Sentence Completion (Part 4)",
    questions: [
      "16. If you wake up late tomorrow, you...",
      "17. If she visits Madrid, she...",
      "18. If he doesn't use a map, he...",
      "19. If we go to the party, we...",
      "20. If I feel bored this weekend, I..."
    ],
    answers: [
      "(Sample Answer) 16. If you wake up late tomorrow, you <span class='highlight'>will miss breakfast.</span>",
      "(Sample Answer) 17. If she visits Madrid, she <span class='highlight'>will eat churros.</span>",
      "(Sample Answer) 18. If he doesn't use a map, he <span class='highlight'>will get lost.</span>",
      "(Sample Answer) 19. If we go to the party, we <span class='highlight'>will have fun.</span>",
      "(Sample Answer) 20. If I feel bored this weekend, I <span class='highlight'>will read a new book.</span>"
    ]
  },

  // --- ACTIVITY 4: Sentence Unscrambling ---
  {
    type: "Activity 4: Sentence Unscrambling",
    title: "Unscramble the words",
    description: "Put the words in the correct order to form a conditional sentence.",
    customRender: `
      <p style="margin: 0 0 0.5rem 0;">1.</p>
      <div class="scramble-words">
        <div class="scramble-word">cloudy</div><div class="scramble-word">,</div><div class="scramble-word">If</div><div class="scramble-word">it</div><div class="scramble-word">is</div><div class="scramble-word">later</div><div class="scramble-word">.</div><div class="scramble-word">will</div><div class="scramble-word">it</div><div class="scramble-word">rain</div>
      </div>
      <p style="margin: 1.5rem 0 0.5rem 0;">2.</p>
      <div class="scramble-words">
        <div class="scramble-word">will</div><div class="scramble-word">fast</div><div class="scramble-word">.</div><div class="scramble-word">win</div><div class="scramble-word">He</div><div class="scramble-word">the</div><div class="scramble-word">he</div><div class="scramble-word">runs</div><div class="scramble-word">race</div><div class="scramble-word">if</div>
      </div>
      <p style="margin: 1.5rem 0 0.5rem 0;">3.</p>
      <div class="scramble-words">
        <div class="scramble-word">When</div><div class="scramble-word">cold</div><div class="scramble-word">I</div><div class="scramble-word">outside</div><div class="scramble-word">,</div><div class="scramble-word">gloves</div><div class="scramble-word">.</div><div class="scramble-word">wear</div><div class="scramble-word">it</div><div class="scramble-word">is</div><div class="scramble-word">will</div>
      </div>
      <p style="margin: 1.5rem 0 0.5rem 0;">4.</p>
      <div class="scramble-words">
        <div class="scramble-word">proud</div><div class="scramble-word">She</div><div class="scramble-word">when</div><div class="scramble-word">puzzle</div><div class="scramble-word">.</div><div class="scramble-word">she</div><div class="scramble-word">finishes</div><div class="scramble-word">the</div><div class="scramble-word">will</div><div class="scramble-word">be</div>
      </div>
      <p style="margin: 1.5rem 0 0.5rem 0;">5.</p>
      <div class="scramble-words">
        <div class="scramble-word">lose</div><div class="scramble-word">If</div><div class="scramble-word">my</div><div class="scramble-word">I</div><div class="scramble-word">phone</div><div class="scramble-word">,</div><div class="scramble-word">sad</div><div class="scramble-word">.</div><div class="scramble-word">I'll</div><div class="scramble-word">be</div>
      </div>
      <p style="margin: 1.5rem 0 0.5rem 0;">6.</p>
      <div class="scramble-words">
        <div class="scramble-word">home</div><div class="scramble-word">.</div><div class="scramble-word">will</div><div class="scramble-word">go</div><div class="scramble-word">gets</div><div class="scramble-word">If</div><div class="scramble-word">it</div><div class="scramble-word">late</div><div class="scramble-word">,</div><div class="scramble-word">we</div>
      </div>
    `,
    answers: [
      "1. <span class='highlight'>If it is cloudy, it will rain later. (or: It will rain later if it is cloudy.)</span>",
      "2. <span class='highlight'>He will win the race if he runs fast. (or: If he runs fast, he will win the race.)</span>",
      "3. <span class='highlight'>When it is cold outside, I will wear gloves. (or: I will wear gloves when it is cold outside.)</span>",
      "4. <span class='highlight'>She will be proud when she finishes the puzzle. (or: When she finishes the puzzle, she will be proud.)</span>",
      "5. <span class='highlight'>If I lose my phone, I'll be sad. (or: I'll be sad if I lose my phone.)</span>",
      "6. <span class='highlight'>If it gets late, we will go home. (or: We will go home if it gets late.)</span>"
    ]
  }
];

let currentSlideIndex = 0;

const slideContainer = document.getElementById('slide-container');
const progressIndicator = document.getElementById('slide-progress');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const btnShowAnswer = document.getElementById('btn-show-answer');

const answerModal = document.getElementById('answer-modal');
const btnCloseModal = document.getElementById('btn-close-modal');
const answerContent = document.getElementById('answer-content');

function renderSlide(index) {
  const slide = slidesData[index];
  
  // Fade out effect
  slideContainer.style.opacity = '0';
  
  setTimeout(() => {
    let htmlContent = `
      <div class="slide-content">
        <div class="slide-type">${slide.type}</div>
        <h2 class="slide-title">${slide.title}</h2>
    `;
    
    if (slide.description) {
      htmlContent += `<p style="margin-bottom: 2rem; color: var(--text-muted);">${slide.description}</p>`;
    }

    if (slide.customRender) {
      htmlContent += slide.customRender;
    } else if (slide.questions) {
      htmlContent += `<ul style="list-style: none; padding: 0;">`;
      slide.questions.forEach(q => {
        htmlContent += `<li class="question-item">${q}</li>`;
      });
      htmlContent += `</ul>`;
    }

    htmlContent += `</div>`;
    slideContainer.innerHTML = htmlContent;
    
    // Update progress
    progressIndicator.innerText = `Slide ${index + 1} / ${slidesData.length}`;
    
    // Button states
    btnPrev.disabled = index === 0;
    btnNext.disabled = index === slidesData.length - 1;
    
    // Hide Show Answer button if no answers (e.g. Landing Page)
    if (!slide.answers || slide.answers.length === 0) {
      btnShowAnswer.style.display = 'none';
    } else {
      btnShowAnswer.style.display = 'flex';
    }
    
    // Fade in
    slideContainer.style.opacity = '1';
  }, 300);
}

function showAnswerKey() {
  const slide = slidesData[currentSlideIndex];
  
  let html = '<ul class="answer-list">';
  slide.answers.forEach(ans => {
    html += `<li>${ans}</li>`;
  });
  html += '</ul>';
  
  answerContent.innerHTML = html;
  answerModal.classList.remove('hidden');
}

function hideAnswerKey() {
  answerModal.classList.add('hidden');
}

// Event Listeners
btnPrev.addEventListener('click', () => {
  if (currentSlideIndex > 0) {
    currentSlideIndex--;
    renderSlide(currentSlideIndex);
  }
});

btnNext.addEventListener('click', () => {
  if (currentSlideIndex < slidesData.length - 1) {
    currentSlideIndex++;
    renderSlide(currentSlideIndex);
  }
});

btnShowAnswer.addEventListener('click', showAnswerKey);
btnCloseModal.addEventListener('click', hideAnswerKey);
answerModal.addEventListener('click', (e) => {
  if (e.target === answerModal) {
    hideAnswerKey();
  }
});

// Initialize
renderSlide(currentSlideIndex);
