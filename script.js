// Demo data. "out" marks messages sent by you, "from" names the sender in groups.
// "day" applies to every demo message in the chat and becomes a real date below.
const demoChats = [
  { name: 'Alex Smith', image: 'img1.jpg', day: 'Today', unread: 1, messages: [
    { text: 'How to make whatsapp clone using HTML & CSS', time: '10:56' }
  ] },
  { name: 'Design Team', group: 'group-a', members: 'Sara, Tom, You', day: 'Today', unread: 2, messages: [
    { text: 'Any news about the icons?', time: '09:02', out: true },
    { text: 'Almost done', time: '09:10', from: 'Tom', reply: { name: 'You', text: 'Any news about the icons?' } },
    { text: 'The new icons are ready', time: '09:12', from: 'Sara', reaction: '❤️' }
  ] },
  { name: 'Jim Street', image: 'img2.jpg', day: 'Today', messages: [
    { text: 'Hi Jim, are you there?', time: '05:24', out: true },
    { text: 'Hello', time: '05:26' }
  ] },
  { name: 'Georgia Hagi', image: 'img3.jpg', day: 'Yesterday', unread: 5, messages: [
    { text: 'Is the order ready?', time: '16:02', out: true },
    { text: 'Yes, it is', time: '16:10' },
    { text: 'I checked the list', time: '16:10' },
    { text: 'Everything is there', time: '16:11' },
    { text: 'I will share the file', time: '16:12' },
    { text: 'Send for processing', time: '16:12' }
  ] },
  { name: 'Elon Musk', image: 'img4.jpg', day: 'Yesterday', messages: [
    { text: 'Talk to you later', time: '14:30', out: true },
    { text: 'Bye', time: '14:31' }
  ] },
  { name: 'Weekend Football', group: 'group-b', members: 'Ben, Leo, You', day: '03/01/2027', messages: [
    { text: 'Who is in for Sunday?', time: '19:40', from: 'Leo' },
    { text: 'Count me in', time: '19:45', out: true }
  ] },
  { name: 'Mark Zuckerberg', image: 'img5.jpg', day: '03/01/2027', messages: [
    { text: 'Is the page loading?', time: '11:15', out: true },
    { text: 'please wait...', time: '11:16' }
  ] },
  { name: 'Jeff Bezos', image: 'img6.jpg', day: '02/01/2027', messages: [
    { text: 'Hi. I found you on justdial', time: '09:40' }
  ] },
  { name: 'Maximus', image: 'img7.jpg', day: '02/01/2027', messages: [
    { text: 'I caught a cold, staying home today', time: '08:20', out: true },
    { text: 'oh okay, hope get better soon', time: '08:25' }
  ] },
  { name: 'Ivan Ivanov', image: 'img8.jpg', day: '01/01/2027', messages: [
    { text: 'I passed the exam!', time: '18:03', out: true },
    { text: 'congrats', time: '18:07' }
  ] },
  { name: 'José Mourinho', image: 'img9.jpg', day: '01/01/2027', messages: [
    { text: 'Happy Birthday', time: '00:01' }
  ] }
];

const demoStatuses = [
  { name: 'Elon Musk', image: 'img4.jpg', time: 'Just now', slides: [
    { text: 'Good morning! ☀️', color: '#00639b' },
    { text: 'Working on something new today', color: '#5b3fa8' }
  ] },
  { name: 'Mark Zuckerberg', image: 'img5.jpg', time: '45 minutes ago', slides: [
    { text: 'Weekend plans: long walk, good coffee ☕', color: '#7a2f7a' }
  ] },
  { name: 'Jeff Bezos', image: 'img6.jpg', time: 'Yesterday, 21:16', seen: true, slides: [
    { text: 'What a sunset 🌅', color: '#a33b12' },
    { text: 'See you tomorrow', color: '#4d5a10' }
  ] },
  { name: 'Maximus', image: 'img7.jpg', time: 'Yesterday, 05:45', seen: true, slides: [
    { text: 'Early run done 🏃', color: '#2b338f' }
  ] }
];

const emojis = [...new Intl.Segmenter().segment(
  '😀😂🤣😊😍😘😎🤔😅😉😋🤗😴😢😭😡😱🥳🤯🙄👍👎👏🙏💪👋🤝👌✌️🔥❤️💚💙💔✨🎉🎂🎁⚽🏆☕🍕🌍☀️🌙⭐✅❌'
)].map(part => part.segment);
const reactions = ['👍', '❤️', '😂', '😮', '😢', '🙏'];

const $ = (selector, root = document) => root.querySelector(selector);
const app = $('.app');
const chatPane = $('.chat');
const chatList = $('.chat-list');
const messageList = $('.messages');
const composer = $('.composer');
const input = $('input', composer);
const search = $('.search input');
const wideScreen = matchMedia('(min-width: 769px)');

let chats = [];
let statuses = [];
let activeChat = null;
let replyTo = null;
let filter = 'all';

function el(tag, className, ...children) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  node.append(...children);
  return node;
}

function icon(name, className = '', label = '') {
  const node = el('ion-icon', className);
  node.setAttribute('name', name);
  if (label) {
    node.setAttribute('role', 'img');
    node.setAttribute('aria-label', label);
  }
  return node;
}

// Messages from the demo data count as read, new ones stay at "sent"
// because there is nobody on the other side.
const ticks = message => message.sent
  ? icon('checkmark-outline', 'tick', 'Sent')
  : icon('checkmark-done-outline', 'tick read', 'Read');

/* ---------- Dates ---------- */

// Days are stored as "YYYY-MM-DD", so a saved "Today" turns into "Yesterday" tomorrow.
const pad = number => String(number).padStart(2, '0');
const isoDay = date => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

function daysAgo(count) {
  const date = new Date();
  date.setDate(date.getDate() - count);
  return isoDay(date);
}

function dayLabel(day) {
  if (day === daysAgo(0)) return 'Today';
  if (day === daysAgo(1)) return 'Yesterday';
  return day.split('-').reverse().join('/');
}

function dayFromLabel(label) {
  if (label === 'Today') return daysAgo(0);
  if (label === 'Yesterday') return daysAgo(1);
  return label.split('/').reverse().join('-');
}

/* ---------- Saved data (this browser only) ---------- */

const storageKey = 'whatsapp-ui-clone';

function loadDemo() {
  chats = structuredClone(demoChats);
  for (const chat of chats) {
    chat.day = dayFromLabel(chat.day);
    for (const message of chat.messages) message.day = chat.day;
  }
  statuses = structuredClone(demoStatuses);
}

function loadSaved() {
  loadDemo();
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (!saved) return;
    const known = saved.chats.filter(item => chats.some(chat => chat.name === item.name));
    const restored = known.map(item => ({
      ...chats.find(chat => chat.name === item.name),
      day: item.day,
      unread: item.unread,
      messages: item.messages.map(message => ({ ...message, text: String(message.text) }))
    }));
    const added = chats.filter(chat => !known.some(item => item.name === chat.name));
    for (const status of statuses) status.seen = saved.seen.includes(status.name);
    chats = [...restored, ...added];
  } catch {
    loadDemo();   // blocked storage or unreadable data
  }
}

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify({
      chats: chats.map(({ name, day, unread, messages }) => ({ name, day, unread, messages })),
      seen: statuses.filter(status => status.seen).map(status => status.name)
    }));
  } catch { /* storage can be blocked, the page works without it */ }
}

/* ---------- Popups ---------- */

// Every popup remembers the button that opened it.
const popupOwner = new Map();

function openPopup(popup, button) {
  closePopups();
  popup.hidden = false;
  popupOwner.set(popup, button);
  button.setAttribute('aria-expanded', 'true');
}

function closePopups() {
  for (const [popup, button] of popupOwner) {
    popup.hidden = true;
    button.setAttribute('aria-expanded', 'false');
  }
  popupOwner.clear();
}

function togglePopup(popup, button) {
  if (popup.hidden) openPopup(popup, button);
  else closePopups();
}

document.addEventListener('click', event => {
  const inside = [...popupOwner].some(([popup, button]) =>
    popup.contains(event.target) || button.contains(event.target));
  if (!inside) closePopups();
});
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !popupOwner.size) return;
  const [button] = popupOwner.values();
  closePopups();
  button.focus();
});

/* ---------- Theme and main menu ---------- */

const systemDark = matchMedia('(prefers-color-scheme: dark)');
let theme = 'system';
try {
  theme = localStorage.getItem('theme') || 'system';
} catch { /* storage can be blocked, the default still works */ }

function applyTheme() {
  const dark = theme === 'dark' || (theme === 'system' && systemDark.matches);
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  $('meta[name="theme-color"]').content = dark ? '#161717' : '#ffffff';
}

const menuToggle = $('.menu-toggle');
const menuList = $('.menu-list');

menuToggle.addEventListener('click', () => togglePopup(menuList, menuToggle));
menuList.addEventListener('change', event => {
  theme = event.target.value;
  try { localStorage.setItem('theme', theme); } catch { /* not saved */ }
  applyTheme();
});
systemDark.addEventListener('change', applyTheme);

$('.reset').addEventListener('click', () => {
  closePopups();
  if (!confirm('Reset all chats? The messages you wrote will be deleted.')) return;
  const openName = activeChat?.name;
  loadDemo();
  renderStatuses();
  if (openName) openChat(chats.find(chat => chat.name === openName));
  else renderList();
  save();
});

/* ---------- Tabs ---------- */

function showTab(id) {
  for (const tab of document.querySelectorAll('.tab')) tab.hidden = tab.id !== id;
  for (const item of document.querySelectorAll('.nav-item')) {
    if (item.dataset.tab === id) item.setAttribute('aria-current', 'page');
    else item.removeAttribute('aria-current');
  }
  $('.top h1').textContent = id === 'chats' ? 'WhatsApp' : id[0].toUpperCase() + id.slice(1);
  const fabIcons = { chats: 'add', updates: 'camera', communities: 'people', calls: 'call' };
  $('.fab ion-icon').setAttribute('name', fabIcons[id]);
}

$('.nav').addEventListener('click', event => {
  const item = event.target.closest('.nav-item');
  if (item) showTab(item.dataset.tab);
});

/* ---------- Chat list ---------- */

// Ignore case and accents, so "jose" finds "José".
const normalize = text => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();

function avatar(chat) {
  if (chat.group) return el('span', `avatar ${chat.group}`, icon('people'));
  const image = el('img');
  image.src = chat.image;
  image.alt = '';
  return el('span', 'avatar', image);
}

function chatRow(chat) {
  const last = chat.messages.at(-1);   // undefined once every message is deleted
  const label = dayLabel(last?.day || chat.day);
  const preview = el('span', 'sub');
  if (last?.out) preview.append(ticks(last));
  if (last) preview.append(last.from ? `${last.from}: ${last.text}` : last.text);

  const end = el('span', 'end', el('span', 'time', last && label === 'Today' ? last.time : label));
  if (chat.unread) {
    const badge = el('b', 'badge', String(chat.unread));
    badge.setAttribute('aria-label', `${chat.unread} unread`);
    end.append(badge);
  }

  const button = el('button', 'row', avatar(chat),
    el('span', 'details', el('span', 'name', chat.name), preview), end);
  button.type = 'button';
  button.classList.toggle('unread', Boolean(chat.unread));
  if (chat === activeChat) button.setAttribute('aria-current', 'true');
  button.addEventListener('click', () => {
    if (!wideScreen.matches) history.pushState({ view: 'chat', name: chat.name }, '');
    openChat(chat);
    (wideScreen.matches ? input : $('.back')).focus();
  });
  return el('li', '', button);
}

function renderList() {
  const query = normalize(search.value.trim());
  const visible = chats.filter(chat => normalize(chat.name).includes(query) && (
    filter === 'all' ||
    (filter === 'groups' && chat.group) ||
    // The open chat stays listed although opening it marked it as read.
    (filter === 'unread' && (chat.unread || chat === activeChat))
  ));
  chatList.replaceChildren(...visible.map(chatRow));
  $('.empty').textContent = visible.length ? '' : 'No chats found';

  const unreadChats = chats.filter(chat => chat.unread).length;
  const badge = $('.nav .badge');
  badge.textContent = unreadChats;
  badge.hidden = !unreadChats;
}

search.addEventListener('input', renderList);

$('.filters').addEventListener('click', event => {
  const chip = event.target.closest('button');
  if (!chip) return;
  filter = chip.dataset.filter;
  for (const other of chip.parentElement.children) {
    other.setAttribute('aria-pressed', other === chip);
  }
  renderList();
});

/* ---------- Conversation ---------- */

function quote({ name, text }) {
  return el('span', 'quote', el('b', '', name), el('span', '', text));
}

function messageBubble(message) {
  const bubble = el('div', message.out ? 'message out' : 'message');
  if (message.from) bubble.append(el('span', 'from', message.from));
  if (message.reply) bubble.append(quote(message.reply));

  const more = el('button', 'more', icon('chevron-down'));
  more.type = 'button';
  more.setAttribute('aria-label', 'Message actions');
  more.setAttribute('aria-expanded', 'false');
  more.addEventListener('click', () => openMessageMenu(message, more));

  const meta = el('span', 'time', message.time);
  if (message.out) meta.append(ticks(message));
  bubble.append(el('span', 'text', message.text), more, meta);

  if (message.reaction) {
    bubble.classList.add('reacted');
    bubble.append(el('span', 'reaction', message.reaction));
  }
  return bubble;
}

function renderMessages(keepScroll = false) {
  const scroll = messageList.scrollTop;
  messageList.replaceChildren();
  let shownDay = null;
  for (const message of activeChat.messages) {
    if (message.day !== shownDay) {
      messageList.append(el('div', 'day', dayLabel(message.day)));
      shownDay = message.day;
    }
    messageList.append(messageBubble(message));
  }
  messageList.scrollTop = keepScroll ? scroll : messageList.scrollHeight;
}

// Show a send icon while there is text, a microphone otherwise.
function updateSendButton() {
  const hasText = input.value.trim() !== '';
  $('.send ion-icon').setAttribute('name', hasText ? 'send' : 'mic');
  $('.send').setAttribute('aria-label', hasText ? 'Send' : 'Voice message');
}

function openChat(chat) {
  if (chat !== activeChat) input.value = '';
  closePopups();
  setReply(null);
  activeChat = chat;
  chat.unread = 0;
  $('.chat-avatar').replaceChildren(avatar(chat));
  $('.name', chatPane).textContent = chat.name;
  $('.sub', chatPane).textContent = chat.members || 'Online';
  app.classList.add('chat-open');
  updateSendButton();
  renderMessages();
  renderList();
  save();
}

function closeChat() {
  if (!activeChat) return;
  const { name } = activeChat;
  closePopups();
  activeChat = null;
  app.classList.remove('chat-open');
  renderList();
  const row = [...chatList.querySelectorAll('.row')]
    .find(item => $('.name', item).textContent === name);
  row?.focus({ focusVisible: false });
}

// Opening a chat on a phone adds a history entry, so the device's
// back button returns to the list instead of leaving the page.
$('.back').addEventListener('click', () => {
  if (history.state?.view === 'chat') history.back();
  else closeChat();
});

addEventListener('popstate', event => {
  if (viewer.open) {
    viewer.close();
    return;
  }
  const chat = event.state?.view === 'chat' && chats.find(item => item.name === event.state.name);
  if (chat) openChat(chat);
  else if (!wideScreen.matches) closeChat();
});

input.addEventListener('input', updateSendButton);

composer.addEventListener('submit', event => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  const now = new Date();
  const message = { text, time: `${pad(now.getHours())}:${pad(now.getMinutes())}`, day: isoDay(now), out: true, sent: true };
  if (replyTo) message.reply = replyTo;
  activeChat.messages.push(message);
  chats.unshift(...chats.splice(chats.indexOf(activeChat), 1));

  input.value = '';
  updateSendButton();
  setReply(null);
  renderMessages();
  renderList();
  $('#chats').scrollTop = 0;
  save();
});

/* ---------- Emoji ---------- */

const emojiPanel = $('.emoji-panel');
const emojiToggle = $('.emoji-toggle');

function emojiButton(emoji, onClick) {
  const button = el('button', '', emoji);
  button.type = 'button';
  button.addEventListener('click', onClick);
  return button;
}

emojiPanel.append(...emojis.map(emoji => emojiButton(emoji, () => {
  input.setRangeText(emoji, input.selectionStart, input.selectionEnd, 'end');
  updateSendButton();
})));

emojiToggle.addEventListener('click', () => togglePopup(emojiPanel, emojiToggle));

/* ---------- Message actions ---------- */

const messageMenu = $('.message-menu');
let menuMessage = null;

function setReply(reply) {
  replyTo = reply;
  $('.reply-bar').hidden = !reply;
  if (reply) $('.reply-bar .quote').replaceChildren(...quote(reply).childNodes);
}

function openMessageMenu(message, button) {
  if (popupOwner.get(messageMenu) === button) {
    closePopups();
    return;
  }
  menuMessage = message;
  openPopup(messageMenu, button);
  for (const item of $('.reactions').children) {
    item.setAttribute('aria-pressed', item.textContent === message.reaction);
  }
  // Below the button, or above it when there is no room, always inside the window.
  const anchor = button.getBoundingClientRect();
  const { offsetWidth: width, offsetHeight: height } = messageMenu;
  const top = anchor.bottom + height + 12 > innerHeight ? anchor.top - height - 4 : anchor.bottom + 4;
  messageMenu.style.top = `${Math.max(8, top)}px`;
  messageMenu.style.left = `${Math.min(Math.max(8, anchor.right - width), innerWidth - width - 8)}px`;
  $('button', messageMenu).focus({ focusVisible: false });
}

$('.reactions').append(...reactions.map(emoji => emojiButton(emoji, () => {
  if (menuMessage.reaction === emoji) delete menuMessage.reaction;
  else menuMessage.reaction = emoji;
  finishAction();
})));

function finishAction() {
  closePopups();
  renderMessages(true);
  renderList();
  save();
  messageList.focus({ focusVisible: false });
}

$('[data-action="reply"]').addEventListener('click', () => {
  closePopups();
  const name = menuMessage.out ? 'You' : menuMessage.from || activeChat.name;
  setReply({ name, text: menuMessage.text });
  input.focus();
});

$('[data-action="delete"]').addEventListener('click', () => {
  activeChat.messages.splice(activeChat.messages.indexOf(menuMessage), 1);
  setReply(null);   // the reply could be to the deleted message
  finishAction();
});

$('.reply-cancel').addEventListener('click', () => {
  setReply(null);
  input.focus();
});

messageList.addEventListener('scroll', () => {
  if (!messageMenu.hidden) closePopups();
});

/* ---------- Status viewer ---------- */

const viewer = $('.viewer');
const progress = $('.progress');
let viewedStatus = null;
let slideIndex = 0;

function renderStatuses() {
  const section = (title, items) => items.length ? [
    el('h2', '', title),
    el('ul', 'list', ...items.map(status => {
      const image = avatar(status);
      image.classList.add(status.seen ? 'seen' : 'unseen');
      const button = el('button', 'row', image,
        el('span', 'details', el('span', 'name', status.name), el('span', 'sub', status.time)));
      button.type = 'button';
      button.addEventListener('click', () => openStatus(status));
      return el('li', '', button);
    }))
  ] : [];
  $('.statuses').replaceChildren(
    ...section('Recent updates', statuses.filter(status => !status.seen)),
    ...section('Viewed updates', statuses.filter(status => status.seen))
  );
}

function openStatus(status) {
  viewedStatus = status;
  $('.viewer-avatar').replaceChildren(avatar(status));
  $('.name', viewer).textContent = status.name;
  $('.sub', viewer).textContent = status.time;
  progress.replaceChildren(...status.slides.map(() => el('span', '', el('i'))));
  history.pushState({ view: 'status' }, '');
  viewer.showModal();
  showSlide(0);
}

function showSlide(index) {
  if (index >= viewedStatus.slides.length) {
    closeStatus();
    return;
  }
  slideIndex = Math.max(0, index);
  const slide = viewedStatus.slides[slideIndex];
  viewer.style.backgroundColor = slide.color;
  $('.viewer-text').textContent = slide.text;
  [...progress.children].forEach((bar, i) => {
    // A fresh element restarts the animation when going back to the first slide.
    bar.replaceChildren(el('i'));
    bar.className = i < slideIndex ? 'done' : i === slideIndex ? 'running' : '';
  });
}

// Going back in history closes the viewer through the popstate handler.
function closeStatus() {
  if (history.state?.view === 'status') history.back();
  else viewer.close();
}

// The progress bar is a CSS animation, its end moves to the next slide.
progress.addEventListener('animationend', () => showSlide(slideIndex + 1));
$('.viewer-next').addEventListener('click', () => showSlide(slideIndex + 1));
$('.viewer-prev').addEventListener('click', () => showSlide(slideIndex - 1));
$('.viewer-close').addEventListener('click', closeStatus);
viewer.addEventListener('cancel', event => {
  event.preventDefault();
  closeStatus();
});
viewer.addEventListener('keydown', event => {
  if (event.key === 'ArrowRight') showSlide(slideIndex + 1);
  if (event.key === 'ArrowLeft') showSlide(slideIndex - 1);
});
viewer.addEventListener('close', () => {
  progress.replaceChildren();
  viewedStatus.seen = true;
  renderStatuses();
  save();
});

/* ---------- Start ---------- */

loadSaved();
applyTheme();
$(`input[name="theme"][value="${theme}"]`, menuList).checked = true;
showTab('chats');
renderStatuses();

// After a refresh on a phone the open chat is still in the history entry.
const reopened = history.state?.view === 'chat' && chats.find(chat => chat.name === history.state.name);
// Wide screens have room for a conversation, phones start at the list.
if (reopened) openChat(reopened);
else if (wideScreen.matches) openChat(chats[0]);
else renderList();
