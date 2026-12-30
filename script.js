// Demo data. "out" marks messages sent by you, "from" names the sender in groups.
// "day" applies to every message in the chat until you send a new one.
const chats = [
  { name: 'Alex Smith', image: 'img1.jpg', day: 'Today', unread: 1, messages: [
    { text: 'How to make whatsapp clone using HTML & CSS', time: '10:56' }
  ] },
  { name: 'Design Team', group: 'group-a', members: 'Sara, Tom, You', day: 'Today', unread: 2, messages: [
    { text: 'Any news about the icons?', time: '09:02', out: true },
    { text: 'Almost done', time: '09:10', from: 'Tom' },
    { text: 'The new icons are ready', time: '09:12', from: 'Sara' }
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
  { name: 'Weekend Football', group: 'group-b', members: 'Ben, Leo, You', day: '06/11/2022', messages: [
    { text: 'Who is in for Sunday?', time: '19:40', from: 'Leo' },
    { text: 'Count me in', time: '19:45', out: true }
  ] },
  { name: 'Mark Zuckerberg', image: 'img5.jpg', day: '05/11/2022', messages: [
    { text: 'Is the page loading?', time: '11:15', out: true },
    { text: 'please wait...', time: '11:16' }
  ] },
  { name: 'Jeff Bezos', image: 'img6.jpg', day: '03/11/2022', messages: [
    { text: 'Hi. I found you on justdial', time: '09:40' }
  ] },
  { name: 'Maximus', image: 'img7.jpg', day: '25/10/2022', messages: [
    { text: 'I caught a cold, staying home today', time: '08:20', out: true },
    { text: 'oh okay, hope get better soon', time: '08:25' }
  ] },
  { name: 'Ivan Ivanov', image: 'img8.jpg', day: '24/10/2022', messages: [
    { text: 'I passed the exam!', time: '18:03', out: true },
    { text: 'congrats', time: '18:07' }
  ] },
  { name: 'José Mourinho', image: 'img9.jpg', day: '13/10/2022', messages: [
    { text: 'Happy Birthday', time: '00:01' }
  ] }
];

const $ = (selector, root = document) => root.querySelector(selector);
const app = $('.app');
const chatPane = $('.chat');
const chatList = $('.chat-list');
const messageList = $('.messages');
const composer = $('.composer');
const input = $('input', composer);
const search = $('.search input');
const wideScreen = matchMedia('(min-width: 769px)');

let activeChat = null;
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

/* ---------- Theme ---------- */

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

function toggleMenu(open) {
  menuList.hidden = !open;
  menuToggle.setAttribute('aria-expanded', open);
}

menuToggle.addEventListener('click', () => toggleMenu(menuList.hidden));
document.addEventListener('click', event => {
  if (!event.target.closest('.menu')) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !menuList.hidden) {
    toggleMenu(false);
    menuToggle.focus();
  }
});
menuList.addEventListener('change', event => {
  theme = event.target.value;
  try { localStorage.setItem('theme', theme); } catch { /* not saved */ }
  applyTheme();
});
systemDark.addEventListener('change', applyTheme);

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
  const node = el('span', 'avatar', image);
  node.dataset.initials = chat.name.split(' ').map(word => word[0]).join('');
  return node;
}

function chatRow(chat) {
  const last = chat.messages.at(-1);
  const day = last.day || chat.day;
  const preview = el('span', 'sub');
  if (last.out) preview.append(ticks(last));
  preview.append(last.from ? `${last.from}: ${last.text}` : last.text);

  const end = el('span', 'end', el('span', 'time', day === 'Today' ? last.time : day));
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

function renderMessages() {
  messageList.replaceChildren();
  let shownDay = null;
  for (const message of activeChat.messages) {
    const day = message.day || activeChat.day;
    if (day !== shownDay) {
      messageList.append(el('div', 'day', day));
      shownDay = day;
    }
    const meta = el('span', 'time', message.time);
    if (message.out) meta.append(ticks(message));
    const bubble = el('div', message.out ? 'message out' : 'message');
    if (message.from) bubble.append(el('span', 'from', message.from));
    bubble.append(el('span', 'text', message.text), meta);
    messageList.append(bubble);
  }
  messageList.scrollTop = messageList.scrollHeight;
}

// Show a send icon while there is text, a microphone otherwise.
function updateSendButton() {
  const hasText = input.value.trim() !== '';
  $('.send ion-icon').setAttribute('name', hasText ? 'send' : 'mic');
  $('.send').setAttribute('aria-label', hasText ? 'Send' : 'Voice message');
}

function openChat(chat) {
  if (chat !== activeChat) input.value = '';
  activeChat = chat;
  chat.unread = 0;
  $('.chat-avatar').replaceChildren(avatar(chat));
  $('.name', chatPane).textContent = chat.name;
  $('.sub', chatPane).textContent = chat.members || 'Online';
  app.classList.add('chat-open');
  updateSendButton();
  renderMessages();
  renderList();
}

$('.back').addEventListener('click', () => {
  const index = chats.indexOf(activeChat);
  activeChat = null;
  app.classList.remove('chat-open');
  renderList();
  const row = [...chatList.querySelectorAll('.row')]
    .find(item => $('.name', item).textContent === chats[index].name);
  row?.focus({ focusVisible: false });
});

input.addEventListener('input', updateSendButton);

composer.addEventListener('submit', event => {
  event.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  const now = new Date();
  const time = [now.getHours(), now.getMinutes()].map(n => String(n).padStart(2, '0')).join(':');
  activeChat.messages.push({ text, time, day: 'Today', out: true, sent: true });
  chats.unshift(...chats.splice(chats.indexOf(activeChat), 1));

  input.value = '';
  updateSendButton();
  renderMessages();
  renderList();
  $('#chats').scrollTop = 0;
});

/* ---------- Start ---------- */

applyTheme();
$(`input[name="theme"][value="${theme}"]`, menuList).checked = true;
showTab('chats');
// Wide screens have room for a conversation, phones start at the list.
if (wideScreen.matches) openChat(chats[0]);
else renderList();
