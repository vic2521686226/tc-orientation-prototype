const resources = [
  { id: 'aid', title: 'Institutional Aid', detail: 'Explore TC scholarships, grants, fellowships, and assistantships.', url: 'https://www.tc.columbia.edu/admission/financial-aid/aid-at-teachers-college/institutional-aid/' },
  { id: 'registration', title: 'Registration Procedures', detail: 'Learn when to consult your academic advisor about your course selections.', url: 'https://www.tc.columbia.edu/catalog/registration/registration-procedures/' },
  { id: 'degree', title: 'Degree Requirements', detail: 'Review TC degree requirements and find degree audit information.', url: 'https://www.tc.columbia.edu/registrar/students/degree-information--degree-audit/degree-requirements/' }
];
const scenarios = [
  {
    title: 'Finding scholarship opportunities',
    story: 'You are planning how to pay for your first year at TC. You want to find scholarships and learn whether any require a separate application.',
    question: 'Where would you start?',
    choices: ['Office of the Registrar', 'Office of Financial Aid', 'Alumni Relations'],
    correct: 1,
    why: 'The Office of Financial Aid explains TC funding options and can help you identify any additional application steps.',
    apply: 'What eligibility question would you ask before applying?',
    resource: resources[0]
  },
  {
    title: 'Checking your credit plan',
    story: 'You have drafted a schedule for your first semester. You want to check whether the courses and credits fit your program requirements and graduation timeline.',
    question: 'Who should review your plan before you register?',
    choices: ['Student Accounts', 'Office of Financial Aid', 'Your academic advisor'],
    correct: 2,
    why: 'Your academic advisor can review your proposed course selections against your program requirements before you register.',
    apply: 'Which course or credit question would you bring to your advisor?',
    resource: resources[1]
  }
];
const modules = [
  'TC History', 'Setting up for Success', 'Understanding Your Academic Journey',
  'Accountability, Responsibility & Code of Conduct', 'Getting Connected On-and-Off Campus',
  'What will your TC story be?'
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

const navLinks = [...document.querySelectorAll('nav a')];
function route() {
  const active = navLinks.find(link => link.hash === location.hash) ?? navLinks[0];
  for (const link of navLinks) {
    const selected = link === active;
    byId(link.hash.slice(1)).hidden = !selected;
    if (selected) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  byId('crumb').textContent = active.textContent;
  document.title = active.textContent + ' · TC Foundations';
}
window.addEventListener('hashchange', route);
route();

const saved = new Set(read('saved', []));
let savedOnly = false;
function renderResources(focusId) {
  const list = byId('resources');
  const visible = resources.filter(resource => !savedOnly || saved.has(resource.id));
  list.replaceChildren();
  byId('all-resources').setAttribute('aria-pressed', String(!savedOnly));
  byId('saved-resources').setAttribute('aria-pressed', String(savedOnly));
  byId('saved-resources').textContent = 'Saved (' + saved.size + ')';
  if (!visible.length) list.innerHTML = '<div class="panel">Your saved resources will appear here. Browse All Resources to add one.</div>';

  for (const resource of visible) {
    const card = document.createElement('article');
    card.className = 'panel resource';
    card.innerHTML = '<div><h2></h2><p></p></div><button type="button"></button>';
    card.querySelector('h2').textContent = resource.title;
    card.querySelector('p').textContent = resource.detail;
    card.firstElementChild.append(sourceLink(resource));
    const button = card.querySelector('button');
    const isSaved = saved.has(resource.id);
    button.id = 'bookmark-' + resource.id;
    button.textContent = isSaved ? '✓ Saved' : 'Save for Later';
    button.setAttribute('aria-label', (isSaved ? 'Remove saved resource: ' : 'Save for later: ') + resource.title);
    button.setAttribute('aria-pressed', String(isSaved));
    button.onclick = () => {
      if (isSaved) saved.delete(resource.id);
      else saved.add(resource.id);
      write('saved', [...saved]);
      renderResources(resource.id);
      byId('save-status').textContent = resource.title + (isSaved ? ' removed.' : ' saved.');
    };
    list.append(card);
  }
  if (focusId) (byId('bookmark-' + focusId) ?? list.querySelector('button') ?? byId('saved-resources')).focus();
}
byId('all-resources').onclick = () => { savedOnly = false; renderResources(); };
byId('saved-resources').onclick = () => { savedOnly = true; renderResources(); };
renderResources();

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

let scenarioIndex = 0;
const responses = read('scenarios', {});
const notes = read('scenario-notes', {});
function renderScenario(moveFocus = false) {
  const scenario = scenarios[scenarioIndex];
  const activity = byId('activity');
  activity.innerHTML = `
    <p class="muted">Scenario ${scenarioIndex + 1} of ${scenarios.length}</p>
    <h2 tabindex="-1">${scenario.title}</h2>
    <p>${scenario.story}</p>
    <form>
      <fieldset><legend>${scenario.question}</legend>
        ${scenario.choices.map((choice, index) => `<label class="option"><input type="radio" name="choice" value="${index}" required> ${choice}</label>`).join('')}
      </fieldset>
      <div id="scenario-feedback" role="status"></div>
      <div class="actions">
        <button class="primary">Check Answer</button>
        <button type="button" id="other-scenario">${scenarioIndex === 0 ? 'Next Scenario →' : '← Previous Scenario'}</button>
      </div>
    </form>
    <div class="feedback" id="apply" hidden><label for="scenario-note">${scenario.apply}</label><textarea id="scenario-note" rows="2" placeholder="Write your next step (optional)"></textarea></div>
  `;
  function showFeedback(choice) {
    const feedback = byId('scenario-feedback');
    feedback.className = 'feedback';
    feedback.textContent = (choice === scenario.correct ? 'Correct. ' : 'A better starting point is ' + scenario.choices[scenario.correct] + '. ') + scenario.why + ' ';
    feedback.append(sourceLink(scenario.resource));
    byId('apply').hidden = false;
  }
  if (responses[scenarioIndex] !== undefined) {
    activity.querySelectorAll('input')[responses[scenarioIndex]].checked = true;
    showFeedback(responses[scenarioIndex]);
  }
  activity.querySelector('form').onsubmit = event => {
    event.preventDefault();
    const choice = Number(new FormData(event.currentTarget).get('choice'));
    responses[scenarioIndex] = choice;
    write('scenarios', responses);
    showFeedback(choice);
  };
  byId('scenario-note').value = notes[scenarioIndex] ?? '';
  byId('scenario-note').oninput = event => {
    notes[scenarioIndex] = event.target.value;
    write('scenario-notes', notes);
  };
  byId('other-scenario').onclick = () => {
    scenarioIndex = 1 - scenarioIndex;
    renderScenario(true);
  };
  if (moveFocus) activity.querySelector('h2').focus();
}
renderScenario();

const completed = new Set(read('completed', []));
function updateProgress() {
  const count = modules.filter((_, index) => completed.has(index)).length;
  byId('progress-summary').textContent = count + ' of ' + modules.length + ' modules completed · ' + Math.round(count / modules.length * 100) + '%';
  byId('progress-bar').value = count;
  const next = modules.findIndex((_, index) => !completed.has(index));
  byId('next-step').textContent = next < 0 ? 'All orientation modules are marked complete.' : 'Up next: Module ' + (next + 1) + ' · ' + modules[next];
}
modules.forEach((title, index) => {
  const label = document.createElement('label');
  const checkbox = document.createElement('input');
  label.className = 'module';
  checkbox.type = 'checkbox';
  checkbox.checked = completed.has(index);
  checkbox.onchange = () => {
    if (checkbox.checked) completed.add(index);
    else completed.delete(index);
    write('completed', [...completed]);
    updateProgress();
  };
  label.append(checkbox, 'Module ' + (index + 1) + ': ' + title);
  byId('modules').append(label);
});
byId('reflection').value = read('reflection', '');
byId('reflection').oninput = event => write('reflection', event.target.value);
updateProgress();
