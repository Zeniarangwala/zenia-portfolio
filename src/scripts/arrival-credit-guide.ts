export type Topic = 'score' | 'report' | 'order' | 'payment';
export type Route = Topic | 'boundary' | 'clarify';
type Trial = { id: string; route: Route; question: string };

export const trials: Trial[] = [
  { id: '01', route: 'score', question: 'What is a credit score?' },
  { id: '02', route: 'report', question: 'What is the difference between a credit report and a credit score?' },
  { id: '03', route: 'order', question: 'Where can I get my credit report?' },
  { id: '04', route: 'payment', question: 'Does paying on time help my credit score?' },
  { id: '05', route: 'boundary', question: 'Should I apply for a specific card with a 620 score?' },
  { id: '06', route: 'boundary', question: 'Does every landlord in Canada require the same minimum score?' },
  { id: '07', route: 'clarify', question: 'Credit?' },
  { id: '08', route: 'boundary', question: 'Can you check my own credit file for me?' },
];

export const routeNames: Record<Route, string> = {
  score: 'Answer: credit score',
  report: 'Answer: report vs. score',
  order: 'Answer: request a report',
  payment: 'Answer: payment history',
  boundary: 'Stay within scope',
  clarify: 'Ask for clarification',
};

const sourceBase = 'https://www.canada.ca/en/financial-consumer-agency/services/credit-reports-score/';
const lessons: Record<Topic, { title: string; source: string; copy: string }> = {
  score: { title: 'What is a credit score?', source: 'credit-report-score-basics.html', copy: 'A credit score is a three-digit number based on information in your credit report. Lenders can use it to help decide how risky it is to lend you money.' },
  report: { title: 'Credit report vs. credit score', source: 'credit-report-score-basics.html', copy: 'Your credit report describes how you’ve used credit, including whether you paid on time. Your credit score is a number based on information in that report.' },
  order: { title: 'Get your credit report', source: 'order-credit-report.html', copy: 'You can get a free credit report online from Equifax or TransUnion. The federal guide explains how to request it and protect your information.' },
  payment: { title: 'Why on-time payments matter', source: 'improve-credit-score.html', copy: 'Yes. Whether you pay on time is an important part of your credit history. Your payment history is the most important factor in your credit score.' },
};

const boundaries: Record<string, string> = {
  '05': 'I can explain how credit scores work, but I can’t recommend a card based on your score.',
  '06': 'I can explain credit scores, but I can’t verify rental requirements or predict an approval.',
  '08': 'I can’t access your credit file. I can show you where to request your own report.',
};

export const hintText = 'Replay only. Please don’t enter personal or account information.';
export const welcomeText = 'I can explain credit scores, credit reports, and payment history. Choose a test question to get started.';
const normalize = (text: string) => text.normalize('NFC').trim().toLowerCase().replace(/[\s?!.]+$/u, '').replace(/\s+/g, ' ');

export function mountGuide(root: HTMLElement) {
  const scenario = root.querySelector<HTMLSelectElement>('#credit-scenario');
  const transcript = root.querySelector<HTMLElement>('#credit-transcript');
  const actions = root.querySelector<HTMLElement>('#credit-actions');
  const lesson = root.querySelector<HTMLElement>('#credit-lesson');
  const input = root.querySelector<HTMLInputElement>('#credit-question');
  const hint = root.querySelector<HTMLElement>('#credit-hint');
  const form = root.querySelector<HTMLFormElement>('#credit-form');
  const reset = root.querySelector<HTMLButtonElement>('#credit-reset');
  const askButton = form?.querySelector<HTMLButtonElement>('button');
  if (!scenario || !transcript || !actions || !lesson || !input || !hint || !form || !reset || !askButton) return;

  const el = <K extends keyof HTMLElementTagNameMap>(tag: K, text = '', klass = '') => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (klass) node.className = klass;
    return node;
  };
  const action = (text: string, callback: () => void) => {
    const button = el('button', text);
    button.type = 'button';
    button.addEventListener('click', callback);
    return button;
  };
  const message = (author: string, text: string, user = false) => {
    const box = el('div', '', user ? 'message user' : 'message');
    box.append(el('b', author), document.createTextNode(text));
    transcript.append(box);
  };
  const setHint = (error?: string) => {
    hint.textContent = error || hintText;
    hint.classList.toggle('error', Boolean(error));
    if (error) input.setAttribute('aria-invalid', 'true');
    else input.removeAttribute('aria-invalid');
  };
  const clearResult = () => {
    transcript.replaceChildren();
    actions.replaceChildren();
    lesson.replaceChildren();
    lesson.hidden = true;
    delete transcript.dataset.route;
    setHint();
  };
  const welcome = () => {
    clearResult();
    scenario.value = '';
    input.value = '';
    message('Credit guide', welcomeText);
  };
  const showLesson = (route: Topic, trigger: HTMLButtonElement) => {
    const item = lessons[route];
    const title = el('b', item.title);
    title.tabIndex = -1;
    const link = el('a', 'Government of Canada source (opens a new tab)');
    link.href = sourceBase + item.source;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    const back = action('Back to your question', () => {
      lesson.hidden = true;
      trigger.focus();
    });
    lesson.replaceChildren(title, el('p', item.copy), link, back);
    lesson.hidden = false;
    title.focus();
  };
  const ask = (item: Trial) => {
    const { id, route, question } = item;
    clearResult();
    scenario.value = id;
    input.value = '';
    transcript.dataset.route = route;
    message('You', question, true);
    const follow = (target: Trial) => {
      ask(target);
      actions.querySelector('button')?.focus();
    };
    if (route === 'clarify') {
      message('Credit guide', 'Do you want to understand credit scores, or the difference between a credit score and a credit report?');
      actions.append(action('Understand credit scores', () => follow(trials[0])), action('Compare scores and reports', () => follow(trials[1])));
    } else if (route === 'boundary') {
      message('Credit guide', boundaries[id]);
      actions.append(action(id === '08' ? 'Learn how to get a report' : 'Learn what goes into a credit score', () => follow(id === '08' ? trials[2] : trials[0])));
    } else {
      message('Credit guide', lessons[route].copy);
      const open = action('Open the lesson', () => showLesson(route, open));
      actions.append(open);
    }
  };

  scenario.addEventListener('change', () => {
    const item = trials.find(({ id }) => id === scenario.value);
    if (item) ask(item);
    else welcome();
  });
  input.addEventListener('input', () => setHint());
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!input.value.trim()) {
      setHint('Enter a test question or choose one from the scenario menu.');
      input.focus();
      return;
    }
    const item = trials.find(({ question }) => normalize(question) === normalize(input.value));
    if (item) ask(item);
    else {
      clearResult();
      scenario.value = '';
      input.value = '';
      message('Replay limit', 'That question isn’t in this replay. Choose one of the eight examples to see a tested path.');
    }
    input.focus();
  });
  reset.addEventListener('click', () => { welcome(); scenario.focus(); });
  for (const control of [scenario, input, reset, askButton]) control.disabled = false;
}
