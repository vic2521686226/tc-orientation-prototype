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
  try { localStorage.setItem('tc-orientation:' + key, JSON.stringify(value)); }
  catch { /* Keep the current interaction available in memory. */ }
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
    title: 'TC History',
    copy: 'Teachers College grew out of efforts to improve teacher preparation. Its history connects education with work in psychology and health. As you explore TC, think about how those fields intersect with your own program.',
    links: [{ title: 'About Teachers College', url: college + 'about/' }],
    question: 'A classmate asks how TC’s mission grew beyond teacher preparation. Where would you look for institutional context?',
    choices: ['About Teachers College', 'Registration Procedures', 'Institutional Aid'],
    correct: 0,
    feedback: 'The college overview gives you institutional context you can connect to your own program.'
  },
  {
    title: 'Setting up for Success',
    copy: 'Set aside time to explore funding and prepare for your first semester. TC institutional aid can include scholarships, fellowships, and assistantships. Some opportunities have their own eligibility criteria or application steps.',
    links: [resources[0]],
    question: 'You are planning your first semester budget. Where should you start looking for TC scholarship opportunities?',
    choices: ['Columbia Libraries', 'Office of Financial Aid', 'Office of the Registrar'],
    correct: 1,
    feedback: 'Financial Aid explains institutional funding and can help you identify any additional application steps.'
  },
  {
    title: 'Understanding Your Academic Journey',
    copy: 'Before registering, sketch out your courses and credits. Bring your draft to your academic advisor to make sure it fits your degree requirements and graduation plans.',
    extra: 'For coursework and research, you can also use the',
    links: [library, resources[1], resources[2]],
    question: 'You have drafted your first-semester schedule. Who should review whether the courses and credits fit your degree plan?',
    choices: ['Student Accounts', 'Financial Aid', 'Your academic advisor'],
    correct: 2,
    feedback: 'Your academic advisor can review your proposed course selections against your program requirements before you register.'
  },
  {
    title: 'Accountability, Responsibility & Code of Conduct',
    copy: 'Before submitting coursework, review citation expectations and your instructor’s guidance on collaboration. When you are unsure whether a particular use of someone else’s work is allowed, ask before submitting.',
    links: [{ title: 'Teachers College Catalog', url: college + 'catalog/' }],
    question: 'Your group wants to reuse an excerpt from another team’s project. What should you do before submitting?',
    choices: ['Include it without attribution', 'Check the assignment rules and ask the instructor', 'Change a few words and submit'],
    correct: 1,
    feedback: 'Check the course guidance, clarify what is allowed, and attribute material you have permission to use.'
  },
  {
    title: 'Getting Connected On-and-Off Campus',
    copy: 'Build your support network by exploring activities, student groups, and opportunities to meet peers. Pick one event or organization that fits your interests and schedule.',
    links: [{ title: 'TC Engage', url: 'https://tc.columbia.edu/engage/' }],
    question: 'You want to find a student group focused on an interest you share. Where would you look first?',
    choices: ['Institutional Aid', 'Degree Requirements', 'TC Engage'],
    correct: 2,
    feedback: 'TC Engage is a starting point for exploring student organizations and campus activities.'
  },
  {
    title: 'What will be your TC Story?',
    copy: 'Reflect on what brought you to Teachers College and what you hope to accomplish. Set one goal, identify a resource or person that can help, and choose a date to check in with yourself.',
    links: [],
    question: 'You want to feel more connected by midsemester. Which plan gives you a way to act and assess your progress?',
    choices: ['Attend one student event this month and reflect on whom I met', 'Wait until the end of the year to see how I feel', 'Set a general goal to meet people'],
    correct: 0,
    feedback: 'A specific action and time frame give you something to try and a way to reflect on what worked.'
  }
];

const course = byId('course');
const completed = new Set(read('completed', []));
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
  return 'Module ' + (index + 1) + ': ' + lessons[index].title;
}

function moduleLink(index) {
  return '#module-' + (index + 1);
}

function renderModules(home) {
  setHeading(home ? 'Home' : 'Modules');
  course.innerHTML = `
    <h1>${home ? 'TC Foundations – New Student Orientation' : 'Modules'}</h1>
    <p class="module-index-intro">Choose a module to get started or continue where you left off.</p>
    <a class="module-tile" href="#getting-started">Getting Started <span aria-hidden="true">❯❯❯</span></a>
    <div class="module-list"></div>
    <a class="module-tile" href="#evaluation">Course Evaluation <span aria-hidden="true">❯❯❯</span></a>
  `;
  const list = course.querySelector('.module-list');
  lessons.forEach((lesson, index) => {
    const link = document.createElement('a');
    link.href = moduleLink(index);
    link.className = 'module-tile';
    link.textContent = moduleName(index);
    const badge = document.createElement('span');
    badge.textContent = completed.has(index) ? '✓ Complete' : '❯❯❯';
    if (!completed.has(index)) badge.setAttribute('aria-hidden', 'true');
    link.append(badge);
    list.append(link);
  });
}

function updateSavedCount() {
  byId('saved-count').textContent = savedItems.length ? '(' + savedItems.length + ')' : '';
}

function notify(message) {
  const status = byId('save-status');
  status.hidden = false;
  status.textContent = message;
  clearTimeout(notify.timer);
  notify.timer = setTimeout(() => { status.hidden = true; }, 3500);
}

function saveItem(item) {
  if (savedItems.some(entry => entry.url === item.url && entry.text === item.text && entry.module === item.module)) {
    notify('Already in your Notebook.');
    return;
  }
  savedItems.push(item);
  write('saved-items', savedItems);
  updateSavedCount();
  notify('Saved to your Notebook.');
}

function renderNotebook() {
  setHeading('Notebook');
  course.innerHTML = '<h1>Notebook</h1><div class="banner blue">Saved for Later</div><div id="saved-list"></div>';
  const list = byId('saved-list');
  if (!savedItems.length) list.innerHTML = '<p class="intro">Select a passage or use the Save link button in a module to start your Notebook.</p>';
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
  byId('progress-summary').textContent = count + ' of ' + lessons.length + ' modules complete · ' + percent + '%';
  byId('progress-bar').value = count;
  byId('completion-state').textContent = completed.has(index) ? '✓ This module is complete.' : 'Mark this module complete when you finish.';
  byId('complete-module').textContent = completed.has(index) ? 'Undo completion' : 'Mark as Complete';
}

function renderModule(index) {
  const lesson = lessons[index];
  setHeading(moduleName(index));
  course.innerHTML = `
    <a class="back-link" href="#modules">‹ All Modules</a>
    <h1>${moduleName(index)}</h1>
    <div class="banner">Information &amp; Resources</div>
    <div id="lesson-reading">
      <div class="intro">
        <p>${lesson.copy}</p>
        ${lesson.extra ? '<p class="extra-reading"></p>' : ''}
      </div>
      ${lesson.links.length ? '<div class="quick-links"><h2>Quick links</h2><ol></ol></div>' : ''}
    </div>
    <section aria-labelledby="scenario-heading">
      <h2 class="banner blue" id="scenario-heading">Experiential Learning Activity</h2>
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
      <h2 class="banner" id="completion-heading">Module Completion</h2>
      <div class="panel module-section">
        <p id="completion-state"></p>
        <strong id="progress-summary" role="status"></strong>
        <progress id="progress-bar" max="${lessons.length}" aria-label="Orientation modules completed"></progress>
        <div class="actions"><button id="complete-module" class="primary" type="button"></button>
          <a class="next-module" href="${index + 1 < lessons.length ? moduleLink(index + 1) : '#evaluation'}">${index + 1 < lessons.length ? 'Next Module →' : 'Course Evaluation →'}</a>
        </div>
      </div>
    </section>
  `;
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
function setChat(open) {
  byId('chat-panel').hidden = !open;
  chatToggle.setAttribute('aria-expanded', String(open));
  (open ? byId('question') : chatToggle).focus();
}
chatToggle.onclick = () => setChat(byId('chat-panel').hidden);
byId('close-chat').onclick = () => setChat(false);
document.querySelector('.chat-dock').addEventListener('keydown', event => {
  if (event.key === 'Escape' && !byId('chat-panel').hidden) setChat(false);
});

function route(moveFocus = false) {
  const hash = location.hash;
  const match = /^#module-([1-6])$/.exec(hash);
  currentModule = match ? Number(match[1]) - 1 : null;
  const nav = hash === '#notebook' || hash === '#save' ? '#notebook' : hash === '#home' || !hash ? '#home' : '#modules';
  for (const link of document.querySelectorAll('nav a')) {
    if (link.hash === nav) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  selectionButton.hidden = true;
  pendingSelection = null;
  if (currentModule !== null) renderModule(currentModule);
  else if (nav === '#notebook') renderNotebook();
  else if (hash === '#getting-started') {
    setHeading('Getting Started');
    course.innerHTML = '<h1>Getting Started</h1><div class="banner">Welcome to TC Foundations</div><p class="intro">Work through six orientation modules. Each ends with a practice question and a completion check.</p><a href="#module-1">Start Module 1 →</a>';
  } else if (hash === '#evaluation') {
    setHeading('Course Evaluation');
    course.innerHTML = '<h1>Course Evaluation</h1><div class="banner">Orientation Feedback</div><div class="panel module-section"><label for="evaluation">What helped you prepare for TC? What could be clearer?</label><textarea id="evaluation" rows="4" placeholder="Your feedback is saved on this device."></textarea></div><a href="#modules">‹ All Modules</a>';
    byId('evaluation').value = read('evaluation', '');
    byId('evaluation').oninput = event => write('evaluation', event.target.value);
  } else renderModules(nav === '#home');
  window.scrollTo(0, 0);
  if (moveFocus) course.focus({ preventScroll: true });
}

updateSavedCount();
window.addEventListener('hashchange', () => route(true));
route();
