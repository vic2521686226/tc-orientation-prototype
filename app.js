const resources = [
  { id: 'aid', title: 'Institutional Aid', detail: 'Explore TC scholarships, grants, fellowships, and assistantships.', url: 'https://www.tc.columbia.edu/admission/financial-aid/aid-at-teachers-college/institutional-aid/' },
  { id: 'registration', title: 'Registration Procedures', detail: 'Learn when to consult your academic advisor about your course selections.', url: 'https://www.tc.columbia.edu/catalog/registration/registration-procedures/' },
  { id: 'degree', title: 'Degree Requirements', detail: 'Review TC degree requirements and find degree audit information.', url: 'https://www.tc.columbia.edu/registrar/students/degree-information--degree-audit/degree-requirements/' }
];
const byId = id => document.getElementById(id);

function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem('tc-orientation:' + key)) ?? fallback; }
  catch { return fallback; }
}

function write(key, value) {
  try {
    localStorage.setItem('tc-orientation:' + key, JSON.stringify(value));
    return true;
  } catch { return false; }
}

function sourceLink(resource) {
  const link = document.createElement('a');
  link.href = resource.url;
  link.textContent = resource.title + ' ↗';
  link.target = '_blank';
  link.rel = 'noopener';
  return link;
}

function ask(question) {
  const log = byId('messages');
  const message = document.createElement('p');
  message.className = 'user-message';
  message.textContent = question;
  log.append(message);

  const answer = document.createElement('div');
  answer.className = 'answer';
  const topics = [];
  if (/scholarship|financial aid|funding|fellowship|grant|奖学金/i.test(question)) {
    topics.push(['Start with Institutional Aid for scholarship and funding options. The Office of Financial Aid can help with eligibility and application questions.', resources[0]]);
  }
  if (/credit|advisor|advising|register|registration|course|schedule|degree|学分|选课/i.test(question)) {
    topics.push(['Ask your academic advisor to review your proposed courses and credit load before registration. Bring your draft schedule and program requirements.', resources[1]]);
    if (/degree|graduat|requirement/i.test(question)) topics.push(['You can also review TC’s published degree requirements.', resources[2]]);
  }
  if (!topics.length) answer.textContent = 'I couldn’t match that question to a resource in this demo. Try asking about scholarships, course planning, or degree requirements.';
  for (const [copy, resource] of topics) {
    const block = document.createElement('p');
    block.textContent = copy;
    block.append(sourceLink(resource));
    answer.append(block);
  }
  log.append(answer);
  log.scrollTop = log.scrollHeight;
}

byId('chat-form').onsubmit = event => {
  event.preventDefault();
  const input = byId('question');
  if (!input.value.trim()) return;
  ask(input.value.trim());
  input.value = '';
  input.focus();
};
for (const button of document.querySelectorAll('[data-question]')) {
  button.onclick = () => ask(button.dataset.question);
}

const college = 'https://www.tc.columbia.edu/';
const library = { title: 'Columbia Libraries', url: 'https://library.columbia.edu/' };
const lessons = [
  {
    title: 'Before You Arrive',
    topic: 'TC History',
    checklist: [
      'Read the TC overview to see how your program fits within the college.',
      'Identify one way your interests connect with education, health, or psychology.',
      'Write down one question to bring to orientation.',
      'Activate your UNI and check your Columbia email and Canvas access.',
      'Check your first-day schedule and route to campus.'
    ],
    copy: 'Teachers College grew out of efforts to improve teacher preparation. Its history connects education with work in psychology and health. As you explore TC, think about how those fields intersect with your own program.',
    links: [{ title: 'About Teachers College', url: college + 'about/' }],
    question: 'A classmate asks how TC’s mission grew beyond teacher preparation. Where would you look for institutional context?',
    choices: ['About Teachers College', 'Registration Procedures', 'Institutional Aid'],
    correct: 0,
    feedback: 'The college overview gives you institutional context you can connect to your own program.'
  },
  {
    title: 'Arriving at TC',
    topic: 'Setting up for Success',
    checklist: [
      'List your first-semester expenses.',
      'Review TC scholarship and institutional aid options.',
      'Ask Financial Aid about any eligibility or application steps you are unsure of.'
    ],
    copy: 'Set aside time to explore funding and prepare for your first semester. TC institutional aid can include scholarships, fellowships, and assistantships. Some opportunities have their own eligibility criteria or application steps.',
    links: [resources[0]],
    question: 'You are planning your first semester budget. Where should you start looking for TC scholarship opportunities?',
    choices: ['Columbia Libraries', 'Office of Financial Aid', 'Office of the Registrar'],
    correct: 1,
    feedback: 'Financial Aid explains institutional funding and can help you identify any additional application steps.'
  },
  {
    title: 'Your Classes Begin',
    topic: 'Understanding Your Academic Journey',
    checklist: [
      'Draft a list of courses and credits for the semester.',
      'Review your degree requirements and discuss your plan with your academic advisor.',
      'Locate the library resources you can use for coursework.'
    ],
    copy: 'Before registering, sketch out your courses and credits. Bring your draft to your academic advisor to make sure it fits your degree requirements and graduation plans.',
    extra: 'For coursework and research, you can also use the',
    links: [library, resources[1], resources[2]],
    question: 'You have drafted your first-semester schedule. Who should review whether the courses and credits fit your degree plan?',
    choices: ['Student Accounts', 'Financial Aid', 'Your academic advisor'],
    correct: 2,
    feedback: 'Your academic advisor can review your proposed course selections against your program requirements before you register.'
  },
  {
    title: 'When Things Get Tricky',
    topic: 'Accountability, Responsibility & Code of Conduct',
    checklist: [
      'Review your instructor’s expectations for citations and collaboration.',
      'Check with your instructor when you are unsure whether something is allowed.',
      'Attribute any material you have permission to use.'
    ],
    copy: 'Before submitting coursework, review citation expectations and your instructor’s guidance on collaboration. When you are unsure whether a particular use of someone else’s work is allowed, ask before submitting.',
    links: [{ title: 'Teachers College Catalog', url: college + 'catalog/' }],
    question: 'Your group wants to reuse an excerpt from another team’s project. What should you do before submitting?',
    choices: ['Include it without attribution', 'Check the assignment rules and ask the instructor', 'Change a few words and submit'],
    correct: 1,
    feedback: 'Check the course guidance, clarify what is allowed, and attribute material you have permission to use.'
  },
  {
    title: 'Finding Your Community',
    topic: 'Getting Connected On-and-Off Campus',
    checklist: [
      'Explore student groups or upcoming activities in TC Engage.',
      'Choose one event or group that fits your interests.',
      'Set aside time to attend or reach out.'
    ],
    copy: 'Build your support network by exploring activities, student groups, and opportunities to meet peers. Pick one event or organization that fits your interests and schedule.',
    links: [{ title: 'TC Engage', url: 'https://tc.columbia.edu/engage/' }],
    question: 'You want to find a student group focused on an interest you share. Where would you look first?',
    choices: ['Institutional Aid', 'Degree Requirements', 'TC Engage'],
    correct: 2,
    feedback: 'TC Engage is a starting point for exploring student organizations and campus activities.'
  },
  {
    title: 'Your TC Story',
    topic: 'What will be your TC Story?',
    checklist: [
      'Write down one goal you want to work toward this semester.',
      'Name a person or resource that can help you take the first step.',
      'Pick a date to reflect on your progress.'
    ],
    copy: 'Reflect on what brought you to Teachers College and what you hope to accomplish. Set one goal, identify a resource or person that can help, and choose a date to check in with yourself.',
    links: [],
    question: 'You want to feel more connected by midsemester. Which plan gives you a way to act and assess your progress?',
    choices: ['Attend one student event this month and reflect on whom I met', 'Wait until the end of the year to see how I feel', 'Set a general goal to meet people'],
    correct: 0,
    feedback: 'A specific action and time frame give you something to try and a way to reflect on what worked.'
  }
];

const course = byId('course');
const checklistState = read('stage-checklists', {});
const completed = new Set(read('completed', []));
const started = new Set(read('started', []));
const answers = read('module-answers', {});
const reflections = read('module-reflections', {});
const savedItems = read('saved-items', []);
for (const id of read('saved', [])) {
  const resource = resources.find(item => item.id === id);
  if (resource && !savedItems.some(item => item.url === resource.url)) {
    savedItems.push({ text: resource.title, url: resource.url, module: null });
  }
}
write('saved-items', savedItems);
write('saved', []);
let currentModule = null;

function setHeading(title) {
  byId('crumb').textContent = title;
  document.title = title + ' · TC Foundations';
}

function moduleName(index) {
  return lessons[index].title;
}

function moduleLink(index) {
  return '#module-' + (index + 1);
}

function renderHome() {
  setHeading('Home');
  course.innerHTML = `
    <section class="redesign" aria-labelledby="redesign-heading">
      <h1 class="banner blue" id="redesign-heading">Explore the Redesign</h1>
      <ol class="redesign-list">
        <li><a href="#modules">Guided journey</a><p>Explore six stages organized around the student experience.</p></li>
        <li><a href="#module-3">Layered information</a><p>Explore topic cards and a Quick Start Checklist, then open Learn More where you need details.</p></li>
        <li><button class="text-button" id="demo-chat" type="button">AI Chatbot</button><p>Open the assistant to ask a question wherever you are in the course.</p></li>
        <li><a href="#module-3/scenario">Scenario-based questions</a><p>Make a choice in a realistic situation and see feedback.</p></li>
        <li><a href="#module-3/save">Save for Later</a><p>Select a sentence or save a link to review it in “My TC Starter Plan”.</p></li>
        <li><a href="#module-3/progress">Progress check</a><p>Mark a stage complete and see your overall progress.</p></li>
        <li><a href="#comparison">Comparison of the Original and Redesigned Orientation</a><p>See six pairs of screens side by side.</p></li>
      </ol>
    </section>
  `;
  byId('demo-chat').onclick = () => setChat(true);
}

const comparisons = [
  ['Guided journey', 'journey', 'The Canvas Home page lists orientation modules by topic.', '#modules',
    'The redesigned journey follows six stages of the student experience.'],
  ['Layered information', 'layered', 'Canvas Module 5 presents alumni resources and employment information as detailed paragraphs, lists, and links.', '#module-5',
    'Topic cards and a Quick Start Checklist highlight what to do first. Each card keeps details under Learn More.'],
  ['AI Chatbot', 'support', 'The Canvas Home page directs students to support channels, including Live Chat with Canvas Support.', '#module-5/chat',
    'Ask TC AI opens alongside the reading, with sample questions and resource links.'],
  ['Scenario-based questions', 'scenario', 'Module 6 asks students to write about their goals in the TC Story activity.', '#module-6/scenario',
    'The redesigned activity asks students to choose a plan, then gives feedback and invites reflection.'],
  ['Save for Later', 'notebook', 'Canvas Notebook explains how students can mark text as Important or Unclear and add a note.', '#module-3/save',
    'Students can select a passage or use Save link beside a resource. Saved items go to My TC Starter Plan.'],
  ['Progress check', 'progress', 'The Canvas Modules page shows Module 6 requirements and completion indicators beside individual items.', '#module-6/progress',
    'A progress check at the end of the stage shows the completion status and overall percentage.']
];

function renderComparison() {
  setHeading('Comparison');
  course.innerHTML = `
    <a class="back-link" href="#home">‹ Explore the Redesign</a>
    <h1>Comparison of the Original and Redesigned Orientation</h1>
    ${comparisons.map(([title, image, before, hash, after], index) => `
      <section class="comparison-pair" aria-labelledby="comparison-${index}">
        <h2 class="banner blue" id="comparison-${index}">${index + 1}. ${title}</h2>
        <div class="comparison-grid">
          <figure>
            <h3>Original orientation</h3>
            <a class="comparison-image" href="comparison/canvas-${image}.jpg" target="_blank" rel="noopener">
              <img src="comparison/canvas-${image}.jpg" alt="${before}" loading="lazy">
            </a>
            <figcaption>${before}</figcaption>
            <a href="comparison/canvas-${image}.jpg" target="_blank" rel="noopener">Enlarge original screenshot ↗</a>
          </figure>
          <figure>
            <h3>Redesigned orientation</h3>
            <iframe src="index.html?preview=comparison&v=journey-progress${hash}" title="Interactive redesigned screen for ${title}"
              loading="lazy" sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"></iframe>
            <figcaption>${after}</figcaption>
            <a href="${hash}">Open full prototype →</a>
          </figure>
        </div>
      </section>
    `).join('')}
  `;
}

const journeySteps = [
  'Set up the essentials before your first day.',
  'Get settled and make a plan for your first semester.',
  'Plan your coursework and find academic support.',
  'Know how to respond when you’re unsure what to do.',
  'Find your people and choose one way to get involved.',
  'Set a goal and decide how you’ll follow up.'
];

function stageStatus(index) {
  if (completed.has(index)) return 'Completed';
  return started.has(index) ? 'In Progress' : 'Not Started';
}

function renderModules() {
  setHeading('Your Orientation Journey');
  const resume = lessons.findIndex((_, index) => started.has(index) && !completed.has(index));
  const next = resume >= 0 ? resume : lessons.findIndex((_, index) => !completed.has(index));
  course.innerHTML = `
    <div class="journey-hero">
      <h1>Start Your TC Journey</h1>
      <p>From preparing for your first day to setting your own goals, follow the six stages at your pace.</p>
      <img src="assets/journey.jpg" width="821" height="142" alt="">
      ${next >= 0 ? `<a class="journey-start" href="${moduleLink(next)}">${resume >= 0 ? 'Resume' : 'Start'} ${lessons[next].title} →</a>` : '<p>✓ All six stages complete</p>'}
    </div>
    <ol class="journey-stages" aria-label="Orientation stages">
      ${lessons.map((lesson, index) => `
        <li><a class="journey-step" href="${moduleLink(index)}">
          <span class="journey-number" aria-hidden="true">${index + 1}</span>
          <span><strong>${lesson.title}</strong><span class="journey-description">${journeySteps[index]}</span></span>
          <span class="journey-status" data-status="${stageStatus(index)}">${stageStatus(index)}</span>
        </a></li>
      `).join('')}
    </ol>
    <div class="journey-links"><a href="#getting-started">Getting Started</a><a href="#evaluation">Course Feedback →</a></div>
  `;
}

function updateSavedCount() {
  byId('saved-count').textContent = savedItems.length ? '(' + savedItems.length + ')' : '';
}

function notify(message, showPlan = true) {
  const status = byId('save-status');
  status.hidden = false;
  byId('save-message').textContent = message;
  byId('view-starter-plan').hidden = !showPlan;
}

function saveItem(item) {
  if (window.parent !== window) {
    window.parent.postMessage({ type: 'tc-save-item', item }, '*');
    return;
  }
  const latest = read('saved-items', savedItems);
  if (latest.some(entry => entry.url === item.url && entry.text === item.text && entry.module === item.module)) {
    notify('Already in My TC Starter Plan.');
    return;
  }
  const updated = [...latest, item];
  if (!write('saved-items', updated)) {
    notify('Couldn’t save this item. Check that browser storage is available.', false);
    return;
  }
  savedItems.splice(0, savedItems.length, ...updated);
  updateSavedCount();
  notify('Saved to My TC Starter Plan.');
}

window.addEventListener('message', event => {
  if (event.data?.type !== 'tc-save-item' || location.hash !== '#comparison' ||
      ![...course.querySelectorAll('.comparison-grid iframe')].some(frame => frame.contentWindow === event.source)) return;
  const item = event.data.item;
  if (!item || typeof item.text !== 'string' || !item.text.trim() ||
      !Number.isInteger(item.module) || !lessons[item.module] ||
      (item.url !== null && (typeof item.url !== 'string' || !/^https?:\/\//i.test(item.url)))) return;
  saveItem({ text: item.text.trim(), url: item.url, module: item.module });
});

function renderNotebook() {
  setHeading('My TC Starter Plan');
  course.innerHTML = '<h1>My TC Starter Plan</h1><div class="banner blue">Saved for Later</div><div id="saved-list"></div>';
  const list = byId('saved-list');
  if (!savedItems.length) list.innerHTML = '<p class="intro">Select a passage or use the Save link button in a module to start your plan.</p>';
  savedItems.forEach((item, index) => {
    const row = document.createElement('article');
    row.className = 'panel resource';
    const details = document.createElement('div');
    if (item.url) details.append(sourceLink({ title: item.text, url: item.url }));
    else {
      const quote = document.createElement('p');
      quote.textContent = item.text;
      details.append(quote);
    }
    if (item.module !== null) {
      const origin = document.createElement('a');
      origin.className = 'saved-origin';
      origin.href = moduleLink(item.module);
      origin.textContent = moduleName(item.module);
      details.append(origin);
    }
    const remove = document.createElement('button');
    remove.textContent = 'Remove';
    remove.setAttribute('aria-label', 'Remove saved item ' + (index + 1));
    remove.onclick = () => {
      savedItems.splice(index, 1);
      write('saved-items', savedItems);
      updateSavedCount();
      renderNotebook();
      (listFocusTarget(index) ?? course).focus();
    };
    row.append(details, remove);
    list.append(row);
  });
}

function listFocusTarget(index) {
  const buttons = byId('saved-list').querySelectorAll('button');
  return buttons[Math.min(index, buttons.length - 1)];
}

function updateProgress(index) {
  const count = lessons.filter((_, position) => completed.has(position)).length;
  const percent = Math.round(count / lessons.length * 100);
  byId('progress-summary').textContent = count + ' of ' + lessons.length + ' stages complete · ' + percent + '%';
  byId('progress-bar').value = count;
  byId('completion-state').textContent = completed.has(index) ? '✓ Completed' : 'In Progress · Mark this stage complete when you finish.';
  byId('complete-module').textContent = completed.has(index) ? 'Undo completion' : 'Mark as Complete';
}

const extraTopics = [
  [
    ['Technology Access', 'Set up your UNI and email.', 'Sign in to Canvas and check that you can reach the orientation and your courses.'],
    ['Academic Basics', 'Know who can help with course planning.', 'Find your program contact and note any questions you want to ask an academic advisor.'],
    ['Safety & Policies', 'Know where to find campus guidance.', 'Locate the college’s safety information and review the expectations for your courses.'],
    ['First-Day Preparation', 'Plan your first trip to campus.', 'Check where you need to be, how you’ll get there, and what you need to bring.']
  ],
  [
    ['First-Week Logistics', 'Find your classrooms and plan your route.', 'Check your timetable and give yourself extra time to find unfamiliar buildings.'],
    ['Budget Questions', 'Write down the costs you still need to confirm.', 'Bring questions about eligibility or application steps to Financial Aid.']
  ],
  [
    ['Connect with Your Advisor', 'Bring a draft course plan.', 'List your planned credits and note any requirements or prerequisites you want to clarify.'],
    ['Research Resources', 'Find a library resource for your first assignment.', 'Start with the libraries’ catalog or ask a librarian which resources fit your topic.']
  ],
  [
    ['Ask Before Submitting', 'Clarify anything the assignment leaves open.', 'Tell your instructor what material you want to use and how you plan to credit it.'],
    ['Work with Classmates', 'Agree on how you will collaborate.', 'Read the course expectations together and make clear who contributed which materials.']
  ],
  [
    ['Alumni Experience', 'Explore one way to connect with TC alumni.', 'Think of one question you could ask an alum about their experience in your field.'],
    ['Employment Opportunities', 'Consider how campus work could fit your schedule.', 'Identify the hours you can commit and the type of experience you want to gain before exploring openings.']
  ],
  [
    ['Support for Your Goal', 'Choose a person or resource to help you take the first step.', 'Write down what you want to ask them and when you plan to reach out.'],
    ['Reflect and Adjust', 'Set a date to check in with yourself.', 'Review what you tried and choose one adjustment if your plan needs to change.']
  ]
];

function renderModule(index) {
  const lesson = lessons[index];
  setHeading(moduleName(index));
  course.innerHTML = `
    <a class="back-link" href="#modules">‹ All Stages</a>
    <p class="stage-position">Stage ${index + 1} of ${lessons.length}</p>
    <div class="stage-hero">
      <div><h1>${moduleName(index)}</h1><p>${journeySteps[index]}</p></div>
      ${index === 0 ? '<img src="assets/before-you-arrive.jpg" alt="Columbia’s lion mascot waving on campus" width="369" height="268">' : ''}
    </div>
    <div id="lesson-reading" class="stage-layout">
      <section class="topic-list" aria-labelledby="topic-heading">
        <h2 id="topic-heading">Explore by Topic</h2>
        ${extraTopics[index].map(([title, summary, detail]) => `
          <article class="topic-card">
            <h3>${title}</h3>
            <p>${summary}</p>
            <details><summary>Learn More <span class="sr-only">about ${title}</span></summary><p>${detail}</p></details>
          </article>
        `).join('')}
        <article class="topic-card">
          <h3>${index === 0 ? 'TC History &amp; Community' : lesson.topic}</h3>
          <p>${lesson.checklist[0]}</p>
          <details id="learn-more" tabindex="-1">
            <summary>Learn More <span class="sr-only">about ${lesson.topic}</span></summary>
            <div class="stage-details">
              <p>${lesson.copy}</p>
              ${lesson.extra ? '<p class="extra-reading"></p>' : ''}
              ${lesson.links.length ? '<div class="quick-links"><h4>Related resources</h4><ol></ol></div>' : ''}
            </div>
          </details>
        </article>
      </section>
      <section class="stage-checklist-panel" aria-labelledby="essentials-heading">
        <h2 class="banner blue" id="essentials-heading" tabindex="-1">Quick Start Checklist</h2>
        <div class="intro stage-essentials">
          <ul class="stage-checklist">
            ${lesson.checklist.map(action => `<li><label><input type="checkbox"><span>${action}</span></label></li>`).join('')}
          </ul>
        </div>
      </section>
    </div>
    <section aria-labelledby="scenario-heading">
      <h2 class="banner blue" id="scenario-heading" tabindex="-1">Scenario-Based Question</h2>
      <div class="panel module-section">
        <form id="scenario-form">
          <fieldset><legend>${lesson.question}</legend>
          ${lesson.choices.map((choice, position) => `<label class="option"><input type="radio" name="choice" value="${position}" required> ${choice}</label>`).join('')}
          </fieldset>
          <div class="actions"><button class="primary">Check Answer</button></div>
          <p id="scenario-feedback" class="feedback" role="status" hidden></p>
        </form>
        <div id="reflection-wrap" class="reflection" hidden>
          <label for="reflection">How would you apply this to your own plans at TC?</label>
          <textarea id="reflection" rows="2" placeholder="Write your next step (optional)"></textarea>
        </div>
      </div>
    </section>
    <section aria-labelledby="completion-heading">
      <h2 class="banner" id="completion-heading" tabindex="-1">Progress Check</h2>
      <div class="panel module-section">
        <p id="completion-state"></p>
        <strong id="progress-summary" role="status"></strong>
        <progress id="progress-bar" max="${lessons.length}" aria-label="Orientation stages completed"></progress>
        <div class="actions"><button id="complete-module" class="primary" type="button"></button>
          <a class="next-module" href="${index + 1 < lessons.length ? moduleLink(index + 1) : '#evaluation'}">${index + 1 < lessons.length ? 'Next Stage →' : 'Course Evaluation →'}</a>
        </div>
      </div>
    </section>
  `;
  const checked = checklistState[index] ?? [];
  for (const [position, checkbox] of course.querySelectorAll('.stage-checklist input').entries()) {
    checkbox.checked = checked[position] === true;
    checkbox.onchange = () => {
      checked[position] = checkbox.checked;
      checklistState[index] = checked;
      write('stage-checklists', checklistState);
    };
  }
  const extra = course.querySelector('.extra-reading');
  if (extra) extra.append(lesson.extra + ' ', sourceLink(library), '.');
  for (const resource of lesson.links) {
    const row = document.createElement('li');
    const save = document.createElement('button');
    save.className = 'save-link';
    save.textContent = 'Save link';
    save.setAttribute('aria-label', 'Save ' + resource.title + ' for later');
    save.onclick = () => saveItem({ text: resource.title, url: resource.url, module: index });
    row.append(sourceLink(resource), save);
    course.querySelector('.quick-links ol').append(row);
  }
  const form = byId('scenario-form');
  function showFeedback(choice) {
    const feedback = byId('scenario-feedback');
    feedback.hidden = false;
    feedback.textContent = (choice === lesson.correct ? 'Correct. ' : 'Try this approach: ') + lesson.feedback;
    byId('reflection-wrap').hidden = false;
  }
  if (Number.isInteger(answers[index])) {
    form.elements.choice[answers[index]].checked = true;
    showFeedback(answers[index]);
  }
  form.onsubmit = event => {
    event.preventDefault();
    const choice = Number(new FormData(form).get('choice'));
    answers[index] = choice;
    write('module-answers', answers);
    showFeedback(choice);
  };
  byId('reflection').value = reflections[index] ?? '';
  byId('reflection').oninput = event => {
    reflections[index] = event.target.value;
    write('module-reflections', reflections);
  };
  byId('complete-module').onclick = () => {
    if (completed.has(index)) completed.delete(index);
    else completed.add(index);
    write('completed', [...completed]);
    updateProgress(index);
  };
  updateProgress(index);
}

const selectionButton = byId('save-selection');
let pendingSelection = null;

function updateSelection() {
  const selection = window.getSelection();
  const reading = byId('lesson-reading');
  const text = selection?.toString().trim();
  if (!reading || !text || !selection.rangeCount || !reading.contains(selection.anchorNode) ||
      !reading.contains(selection.focusNode) || selection.anchorNode.parentElement.closest('button') ||
      selection.focusNode.parentElement.closest('button')) {
    selectionButton.hidden = true;
    pendingSelection = null;
    return;
  }
  const startLink = selection.anchorNode.parentElement.closest('a');
  const endLink = selection.focusNode.parentElement.closest('a');
  const url = startLink && startLink === endLink ? startLink.href : null;
  pendingSelection = { text, url, module: currentModule };
  const rect = selection.getRangeAt(0).getBoundingClientRect();
  selectionButton.hidden = false;
  selectionButton.style.left = Math.max(8, Math.min(rect.left, window.innerWidth - selectionButton.offsetWidth - 8)) + 'px';
  const above = rect.top - selectionButton.offsetHeight - 7;
  selectionButton.style.top = Math.max(8, Math.min(above > 8 ? above : rect.bottom + 7,
    window.innerHeight - selectionButton.offsetHeight - 8)) + 'px';
}

document.addEventListener('selectionchange', updateSelection);
window.addEventListener('resize', updateSelection);
window.addEventListener('scroll', updateSelection, { passive: true });
selectionButton.addEventListener('pointerdown', event => event.preventDefault());
selectionButton.onclick = () => {
  if (!pendingSelection) return;
  saveItem(pendingSelection);
  window.getSelection()?.removeAllRanges();
  selectionButton.hidden = true;
};

const chatToggle = byId('toggle-chat');
function setChat(open, moveFocus = true) {
  byId('chat-panel').hidden = !open;
  chatToggle.setAttribute('aria-expanded', String(open));
  if (moveFocus) (open ? byId('question') : byId('demo-chat') ?? chatToggle).focus();
}
chatToggle.onclick = () => setChat(byId('chat-panel').hidden);
byId('close-chat').onclick = () => setChat(false);
document.querySelector('.chat-dock').addEventListener('keydown', event => {
  if (event.key === 'Escape' && !byId('chat-panel').hidden) setChat(false);
});

function route(moveFocus = false) {
  const hash = location.hash;
  const match = /^#module-([1-6])(?:\/(scenario|save|progress|chat))?$/.exec(hash);
  currentModule = match ? Number(match[1]) - 1 : null;
  const nav = hash === '#notebook' || hash === '#save' ? '#notebook' : hash === '#home' || !hash ? '#home' : '#modules';
  for (const link of document.querySelectorAll('nav a')) {
    if (link.hash === nav) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  selectionButton.hidden = true;
  byId('save-status').hidden = true;
  pendingSelection = null;
  if (currentModule !== null) {
    if (!started.has(currentModule)) {
      started.add(currentModule);
      write('started', [...started]);
    }
    renderModule(currentModule);
    if (match[2] === 'save') byId('learn-more').open = true;
    if (match[2] === 'chat') setChat(true, false);
  }
  else if (hash === '#comparison') renderComparison();
  else if (nav === '#notebook') renderNotebook();
  else if (hash === '#getting-started') {
    setHeading('Getting Started');
    course.innerHTML = '<h1>Getting Started</h1><div class="banner">Welcome to TC Foundations</div><p class="intro">Work through six stages of your TC journey. Start with the checklist in each stage and open Learn More for details.</p><a href="#module-1">Start Before You Arrive →</a>';
  } else if (hash === '#evaluation') {
    setHeading('Course Evaluation');
    course.innerHTML = '<h1>Course Evaluation</h1><div class="banner">Orientation Feedback</div><div class="panel module-section"><label for="evaluation">What helped you prepare for TC? What could be clearer?</label><textarea id="evaluation" rows="4" placeholder="Your feedback is saved on this device."></textarea></div><a href="#modules">‹ All Modules</a>';
    byId('evaluation').value = read('evaluation', '');
    byId('evaluation').oninput = event => write('evaluation', event.target.value);
  } else if (nav === '#home') renderHome();
  else renderModules();
  chatToggle.hidden = nav === '#home' || hash === '#comparison';
  const targets = { scenario: 'scenario-heading', save: 'learn-more', progress: 'completion-heading' };
  const target = match?.[2] ? byId(targets[match[2]]) : null;
  window.scrollTo(0, target ? window.scrollY + target.getBoundingClientRect().top : 0);
  if (moveFocus) (target ?? course).focus({ preventScroll: true });
}

updateSavedCount();
document.body.classList.toggle('comparison-preview', new URLSearchParams(location.search).get('preview') === 'comparison');
window.addEventListener('hashchange', () => route(true));
route();
