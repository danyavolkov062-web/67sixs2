/* ============================================
   Клан DART — Чилзона
   Лаунчер: теми, мова, час, календар, учасники, модалки, анімації
   ============================================ */

/* ---------- Переклади ---------- */
const i18n = {
    uk: {
        'header.title': 'КЛАН DART',
        'header.subtitle': 'Вітаємо у клані Dart',
        'launcher.settings': '⚙️ Налаштування',
        'card.players': 'Гравці',
        'card.rules': 'Правила',
        'card.chill': 'Chill зона',
        'card.clanrules': 'Правила клану',
        'modal.players': 'Ігроки клану',
        'modal.rules': 'Правила сервера Чилзона',
        'modal.chill': 'Chill зона — про сервер',
        'modal.clanrules': 'Правила клану Dart',
        'col.nick': 'Нік', 'col.role': 'Роль', 'col.status': 'Статус', 'col.notes': 'Нотатки', 'col.action': 'Дії',
        'btn.add': 'Додати рядок', 'btn.export': 'Експорт JSON', 'btn.import': 'Імпорт JSON',
        'note.backend': 'Примітка: для миттєвої синхронізації правок у всіх учасників потрібен підключений бекенд або база даних.',
        'note.report': 'Помітили порушення правил? Надішліть /report у грі або створіть тікет.',
        'link.terms': 'Правила та умови (офіційно)',
        'tab.game': 'Правила гри на сервері',
        'tab.global': 'Глобальні правила',
        'settings.title': 'Налаштування', 'settings.close': 'Закрити', 'settings.theme': 'Тема оформлення',
        'preset.yellow': 'Жовта', 'preset.purple': 'Фіолетово-чорна', 'preset.orange': 'Оранжево-базальтова',
        'settings.accent': 'Основний колір акценту', 'settings.bgImage': 'Фон сторінки',
        'bg.sakura': 'Сакура (Minecraft)', 'bg.sunset': 'Теплий закат', 'settings.lang': 'Мова інтерфейсу',
        'status.settings': 'Налаштування', 'status.langUA': 'Мова: UA', 'status.help': 'Допомога',
        'status.online': 'Онлайн: —', 'status.server': 'Сервер: —', 'status.version': 'Версія: —'
    },
    en: {
        'header.title': 'CLAN DART',
        'header.subtitle': 'Welcome to Dart clan',
        'launcher.settings': '⚙️ Settings',
        'card.players': 'Players',
        'card.rules': 'Rules',
        'card.chill': 'Chill zone',
        'card.clanrules': 'Clan rules',
        'modal.players': 'Clan Members',
        'modal.rules': 'Chillzone Server Rules',
        'modal.chill': 'Chill Zone — About Server',
        'modal.clanrules': 'Dart Clan Rules',
        'col.nick': 'Nick', 'col.role': 'Role', 'col.status': 'Status', 'col.notes': 'Notes', 'col.action': 'Action',
        'btn.add': 'Add row', 'btn.export': 'Export JSON', 'btn.import': 'Import JSON',
        'note.backend': 'Note: instant sync of edits among all members requires a connected backend or database.',
        'note.report': 'Noticed a rule violation? Send /report in-game or create a ticket.',
        'link.terms': 'Rules and terms (official)',
        'tab.game': 'Game rules on the server',
        'tab.global': 'Global rules',
        'settings.title': 'Settings', 'settings.close': 'Close', 'settings.theme': 'Theme appearance',
        'preset.yellow': 'Yellow', 'preset.purple': 'Purple-black', 'preset.orange': 'Orange-basalt',
        'settings.accent': 'Main accent color', 'settings.bgImage': 'Page background',
        'bg.sakura': 'Sakura (Minecraft)', 'bg.sunset': 'Warm sunset', 'settings.lang': 'Interface language',
        'status.settings': 'Settings', 'status.langUA': 'Lang: EN', 'status.help': 'Help',
        'status.online': 'Online: —', 'status.server': 'Server: —', 'status.version': 'Version: —'
    }
};

let currentLang = localStorage.getItem('dart-lang') || 'uk';
let currentTheme = localStorage.getItem('dart-theme') || 'yellow';
let animationsEnabled = localStorage.getItem('dart-animations') !== 'false';

document.documentElement.lang = currentLang;

if (!animationsEnabled || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.body.classList.add('no-animations');
}

/* ---------- Мова ---------- */
function applyLanguage(lang) {
    currentLang = lang;
    document.documentElement.lang = lang;
    localStorage.setItem('dart-lang', lang);
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (i18n[lang] && i18n[lang][key]) el.textContent = i18n[lang][key];
    });
    document.querySelectorAll('.lang-btn, .lang-switch').forEach(b => {
        b.classList.toggle('active', b.getAttribute('data-lang') === lang);
    });
}
document.querySelectorAll('.lang-btn, .lang-switch').forEach(btn => {
    btn.addEventListener('click', () => applyLanguage(btn.getAttribute('data-lang')));
});

/* ---------- Теми ---------- */
const presets = {
    yellow: { p: '#FACC15', pd: '#EAB308', name: 'yellow' },
    purple: { p: '#a855f7', pd: '#7e22ce', name: 'purple' },
    orange: { p: '#f97316', pd: '#c2410c', name: 'orange' }
};

function applyPreset(name) {
    const pr = presets[name];
    if (!pr) return;
    document.documentElement.setAttribute('data-theme', name);
    document.getElementById('colorAccent').value = pr.p;
    document.getElementById('colorBg').value = '#0a0a0a';
    updateCSSVars();
    localStorage.setItem('dart-theme', name);
    currentTheme = name;
    document.querySelectorAll('.preset').forEach(b => b.classList.toggle('active', b.getAttribute('data-preset') === name));
}

function updateCSSVars() {
    const accent = document.getElementById('colorAccent').value;
    document.documentElement.style.setProperty('--accent', accent);
    document.documentElement.style.setProperty('--accent-dark', shadeColor(accent, -25));
    document.documentElement.style.setProperty('--border', hexWithAlpha(accent, 0.35));
}

function shadeColor(hex, percent) {
    const num = parseInt(hex.replace('#',''),16);
    let r = (num >> 16) & 255, g = (num >> 8) & 255, b = num & 255;
    r = clamp(Math.round(r * (100 + percent) / 100),0,255);
    g = clamp(Math.round(g * (100 + percent) / 100),0,255);
    b = clamp(Math.round(b * (100 + percent) / 100),0,255);
    return `#${((1<<24)+(r<<16)+(g<<8)+b).toString(16).slice(1)}`;
}
function clamp(v,min,max){return Math.max(min,Math.min(max,v));}
function hexWithAlpha(hex, a){
    const r=parseInt(hex.slice(1,3),16),g=parseInt(hex.slice(3,5),16),b=parseInt(hex.slice(5,7),16);
    return `rgba(${r},${g},${b},${a})`;
}

document.querySelectorAll('.preset').forEach(btn => {
    btn.addEventListener('click', () => applyPreset(btn.getAttribute('data-preset')));
});
document.getElementById('colorAccent').addEventListener('input', updateCSSVars);

/* ---------- Пелюстки сакури (Canvas) ---------- */
const canvas = document.getElementById('petalCanvas');
const ctx = canvas.getContext('2d');
let width, height;
let petals = [];
let animLoop;

function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

class Petal {
    constructor() { this.reset(); }
    reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * -height;
        this.size = Math.random() * 6 + 4;
        this.speedY = Math.random() * 2 + 0.5;
        this.speedX = (Math.random() - 0.5) * 0.5;
        this.sway = Math.random() * 1.5 + 0.5;
        this.swayOffset = Math.random() * Math.PI * 2;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = (Math.random() - 0.5) * 1.5;
        this.opacity = Math.random() * 0.5 + 0.15;
    }
    update() {
        this.y += this.speedY;
        this.x += Math.sin(Date.now() * 0.0015 + this.swayOffset) * this.sway + this.speedX;
        this.rotation += this.rotationSpeed;
        if (this.y > height + 10) this.reset();
        if (this.x < -20) this.x = width + 20;
        if (this.x > width + 20) this.x = -20;
    }
    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation * Math.PI / 180);
        ctx.globalAlpha = this.opacity;
        ctx.fillStyle = '#ffb6c1';
        ctx.beginPath();
        ctx.ellipse(0, 0, this.size / 2, this.size / 3, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

for (let i = 0; i < 30; i++) petals.push(new Petal());

function petalLoop() {
    if (!animationsEnabled) return;
    ctx.clearRect(0, 0, width, height);
    petals.forEach(p => { p.update(); p.draw(); });
    animLoop = requestAnimationFrame(petalLoop);
}
if (animationsEnabled) petalLoop();

/* ---------- Фон та перемикач ---------- */
document.querySelectorAll('.bg-opt').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.bg-opt').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const layer = document.getElementById('bgLayer');
        layer.className = 'bg ' + btn.getAttribute('data-bg');
        localStorage.setItem('dart-bg', btn.getAttribute('data-bg'));
    });
});
const savedBg = localStorage.getItem('dart-bg');
if (savedBg) {
    const opt = document.querySelector(`.bg-opt[data-bg="${savedBg}"]`);
    if (opt) opt.click();
}

const savedTheme = localStorage.getItem('dart-theme');
if (savedTheme && presets[savedTheme]) applyPreset(savedTheme);
else updateCSSVars();

/* ---------- Панель налаштувань ---------- */
const settingsPanel = document.getElementById('settingsPanel');
document.getElementById('openSettings').addEventListener('click', () => settingsPanel.classList.add('open'));
document.getElementById('closeSettings').addEventListener('click', () => settingsPanel.classList.remove('open'));
document.getElementById('footerSettings').addEventListener('click', () => settingsPanel.classList.add('open'));
settingsPanel.addEventListener('click', e => { if (e.target === settingsPanel) settingsPanel.classList.remove('open'); });

/* Перемикач анімацій */
const animToggle = document.getElementById('animToggle');
animToggle.checked = animationsEnabled;
animToggle.addEventListener('change', (e) => {
    animationsEnabled = e.target.checked;
    document.body.classList.toggle('no-animations', !animationsEnabled);
    localStorage.setItem('dart-animations', animationsEnabled);
    if (animationsEnabled) petalLoop();
});

/* ---------- Годинник ---------- */
function updateClock() {
    const now = new Date();
    document.getElementById('liveClock').textContent = now.toLocaleTimeString([], { hour12: false });
}
setInterval(updateClock, 1000);
updateClock();

/* ---------- Вхідна анімація (stagger) ---------- */
document.addEventListener('DOMContentLoaded', () => {
    const items = document.querySelectorAll('.entry-item');
    items.forEach((el, i) => {
        el.style.transitionDelay = (i * 70) + 'ms';
    });
    // невелика затримка для відображення
    requestAnimationFrame(() => {
        items.forEach(el => el.classList.add('entry-visible'));
    });
});

/* ---------- Календар ---------- */
let calDate = new Date();
const monthsUK = ['Січень','Лютий','Березень','Квітень','Травень','Червень','Липень','Серпень','Вересень','Жовтень','Листопад','Грудень'];
const monthsEN = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const daysUK = ['Пн','Вт','Ср','Чт','Пт','Сб','Нд'];
const daysEN = ['Mo','Tu','We','Th','Fr','Sa','Su'];

function renderCalendar() {
    const year = calDate.getFullYear(), month = calDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const isUk = currentLang === 'uk';

    document.getElementById('calMonth').textContent = (isUk ? monthsUK : monthsEN)[month] + ' ' + year;

    const cal = document.getElementById('calendar');
    cal.innerHTML = '';

    (isUk ? daysUK : daysEN).forEach(d => {
        const div = document.createElement('div');
        div.className = 'cal-day';
        div.textContent = d;
        cal.appendChild(div);
    });

    const startOffset = (firstDay + 6) % 7;
    for (let i = 0; i < startOffset; i++) {
        const div = document.createElement('div');
        div.className = 'cal-date muted empty';
        cal.appendChild(div);
    }

    const today = new Date();
    for (let d = 1; d <= daysInMonth; d++) {
        const div = document.createElement('div');
        div.className = 'cal-date';
        div.textContent = d;
        if (d === today.getDate() && month === today.getMonth() && year === today.getFullYear()) {
            div.classList.add('today');
        }
        cal.appendChild(div);
    }
}
document.getElementById('calPrev').addEventListener('click', () => {
    calDate = new Date(calDate.getFullYear(), calDate.getMonth() - 1, 1);
    renderCalendar();
});
document.getElementById('calNext').addEventListener('click', () => {
    calDate = new Date(calDate.getFullYear(), calDate.getMonth() + 1, 1);
    renderCalendar();
});
renderCalendar();

/* ---------- Учасники ---------- */
const defaultMembers = [
    { nick: 'zxckot285', role: 'Власник', status: 'Активний', notes: '' },
    { nick: 'loxrose', role: 'Зам власника', status: 'Активний', notes: '' },
    { nick: '.Shmidt2065', role: 'Інвайтер', status: 'Активний', notes: '' },
    { nick: 'Marloww4591', role: 'Гравець', status: 'Активний', notes: '' }
];
let members = JSON.parse(localStorage.getItem('dart-members')) || defaultMembers.map(m => ({...m}));

function renderMembers(tableId, bodyId) {
    const tbody = document.getElementById(bodyId);
    tbody.innerHTML = '';
    members.forEach((m, idx) => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><input type="text" value="${escapeHtml(m.nick)}" class="cell-input" data-field="nick" data-idx="${idx}"></td>
            <td><input type="text" value="${escapeHtml(m.role)}" class="cell-input" data-field="role" data-idx="${idx}"></td>
            <td><input type="text" value="${escapeHtml(m.status)}" class="cell-input" data-field="status" data-idx="${idx}"></td>
            <td><input type="text" value="${escapeHtml(m.notes)}" class="cell-input" data-field="notes" data-idx="${idx}"></td>
            <td><button class="btn-del" data-idx="${idx}" data-action="del">Видалити</button></td>
        `;
        tbody.appendChild(tr);
    });
    tbody.querySelectorAll('.cell-input').forEach(inp => {
        inp.addEventListener('input', e => {
            const idx = +e.target.dataset.idx, field = e.target.dataset.field;
            members[idx][field] = e.target.value;
            localStorage.setItem('dart-members', JSON.stringify(members));
        });
    });
    tbody.querySelectorAll('[data-action="del"]').forEach(btn => {
        btn.addEventListener('click', e => {
            const idx = +e.target.dataset.idx;
            members.splice(idx, 1);
            localStorage.setItem('dart-members', JSON.stringify(members));
            renderMembers('membersTable','membersBody');
            renderMembers('modalMembersTable','modalMembersBody');
        });
    });
}
renderMembers('membersTable','membersBody');
renderMembers('modalMembersTable','modalMembersBody');

function addMemberRow() {
    members.push({ nick: 'Новий гравець', role: 'Гравець', status: 'Активний', notes: '' });
    localStorage.setItem('dart-members', JSON.stringify(members));
    renderMembers('membersTable','membersBody');
    renderMembers('modalMembersTable','modalMembersBody');
    // анімація нового рядка виконується CSS через клас row-added, який додається при першому рендері
    // Оскільки рендер повний, клас додається через CSS animation на всі нові рядки — достатньо для вигляду.
}

document.getElementById('btnAddRow').addEventListener('click', addMemberRow);
document.getElementById('modalBtnAdd').addEventListener('click', addMemberRow);

document.getElementById('btnExportJson').addEventListener('click', exportJSON);
document.getElementById('modalBtnExport').addEventListener('click', exportJSON);

function exportJSON() {
    const blob = new Blob([JSON.stringify(members, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = 'dart-clan-members.json'; a.click(); URL.revokeObjectURL(url);
}

document.getElementById('btnImportJson').addEventListener('click', () => document.getElementById('fileJson').click());
document.getElementById('modalBtnImport').addEventListener('click', () => document.getElementById('modalFileJson').click());

function handleImport(inputId) {
    return e => {
        const file = e.target.files[0]; if (!file) return;
        const reader = new FileReader();
        reader.onload = ev => {
            try {
                const parsed = JSON.parse(ev.target.result);
                if (Array.isArray(parsed)) {
                    members = parsed;
                    localStorage.setItem('dart-members', JSON.stringify(members));
                    renderMembers('membersTable','membersBody');
                    renderMembers('modalMembersTable','modalMembersBody');
                    alert('Імпорт успішний');
                } else {
                    alert('Невірний формат JSON (потрібен масив)');
                }
            } catch (err) { alert('Помилка JSON: ' + err.message); }
        };
        reader.readAsText(file);
    };
}
document.getElementById('fileJson').addEventListener('change', handleImport('fileJson'));
document.getElementById('modalFileJson').addEventListener('change', handleImport('modalFileJson'));

function escapeHtml(text){const d=document.createElement('div');d.textContent=text;return d.innerHTML;}

/* ---------- Модальні вікна ---------- */
function openModal(id) { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.modal').forEach(m => m.classList.remove('open'));
    });
});
document.querySelectorAll('.modal').forEach(m => {
    m.addEventListener('click', e => { if (e.target === m) m.classList.remove('open'); });
});

// Картки навігації
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => {
        const target = card.getAttribute('data-target');
        openModal('modal' + target.charAt(0).toUpperCase() + target.slice(1));
    });
});

/* ---------- Правила сервера ---------- */
const rulesGame = [
    { t: '0. Основні положення', txt: 'Команда сервера може коригувати покарання в межах цих правил і застосовувати їх за аналогією; правила можуть змінюватися без попередження, актуальна версія — на офіційних ресурсах сервера. Незнання правил не звільняє від відповідальності; свідмі співучасники порушень караються так само, як і основні порушники.' },
    { t: '1.1 Образи', txt: 'Заборонені образливі висловлювання або поведінка щодо інших учасників. Покарання: мут 1–72 год залежно від тяжкості, при повторенні можливий довічний мут.' },
    { t: '1.2 Рашизм, нацизм, расизм або антисемітизм', txt: 'Поширення чи підтримка рашистських, нацистських, расистських або антисемітських ідеологій. Покарання: довічний бан.' },
    { t: '1.3 Російська символіка або виправдання дій РФ', txt: 'Будь-яке використання російської символіки чи спроби виправдати дії країни-агресора. Покарання: довічний бан.' },
    { t: '1.4 Булінг', txt: 'Систематичне приниження або цькування гравців. Покарання: бан 1 день; при повторенні — довічний.' },
    { t: '1.5 Жебрацтво', txt: 'Нав\'язливі, багаторазові прохання речей чи ресурсів. Покарання: мут від 1 год з підвищенням строку при повторенні.' },
    { t: '1.6 Неприпустимі скіни', txt: 'Скіни з провокативним, образливим або неприйнятним змістом. Покарання: бан 1–3 год з вимогою змінити скін. Якщо є нацистська символіка — правило 1.2.' },
    { t: '1.7 Масовий спам дізрепами', txt: 'Цілеспрямований масовий спам скаргами (disrep). Покарання: довічний бан після підтвердження.' },
    { t: '1.8 Неприпустимі нікнейми / кланові назви та теги', txt: 'За неприйнятний нікнейм — довічний бан. За неприйнятну назву або тег клану — спочатку видалення клану та варн; при повторенні — довічний бан.' },
    { t: '2.1 Перешкоджання геймплею інших гравців', txt: 'Дії, що навмисно заважають нормальній грі інших (блокування проходів, забудова, штовхання в прірву поза PVP тощо). Покарання: бан 1 день; при повторенні — довічний.' },
    { t: '2.2 Гріферство', txt: 'Навмисне знищення або крадіжка чужих блоків. Незначний обсяг — бан 2–3 дні, суттєвий — довічний бан. В обох випадках обов\'язковий відкат.' },
    { t: '2.3 Непристойні споруди або висловлювання', txt: 'За будівництво непристойного — відкат + бан 3 дні, за масове — довічний бан. За подібні висловлювання — мут 1 год із підвищенням строку при повторенні.' },
    { t: '2.4 Лаг-машини та подібне', txt: 'Навмисні конструкції або дії, що створюють лаги. Покарання: довічний бан.' },
    { t: '2.5 Глибокі ями або стовпи', txt: 'Без трапки/гріферства — бан 3 дні + відкат; при повторенні — довічний бан. Із трапкою — довічний бан + відкат.' },
    { t: '2.6 Обман гравців (окрім анархії)', txt: 'Будь-які шахрайські дії щодо інших користувачів, крім режимів анархії. Покарання: довічний бан.' },
    { t: '2.7 Торгівля за реальні гроші поза магазином', txt: 'Заборонено продавати або купувати статуси, речі, валюти та інші ігрові цінності за реальні гроші поза офіційним магазином сервера. Покарання: довічний бан усім учасникам угоди, можливе видалення отриманих предметів.' },
    { t: '2.8 Обман з донатом та платіжні маніпуляції', txt: 'Заборонені фейкові чеки/скріншоти оплати, вимагання донату та погрози чарджбеком. Покарання: бан 7 днів–довічний, можливе видалення бонусів.' },
    { t: '3.1 Чіти, експлоїти, автоклікери, стороннє ПЗ...', txt: 'Заборонені чіти, макроси, автоклікери, заборонена мінімапа на суперанархії та Terranova, експлоїти, свідоме використання багів і кастомні предмети на CREATIVE X, що дають перевагу. Покарання: автоклік — бан 3 дні, повторно довічний; решта — довічний бан, можливий відкат ресурсів.' },
    { t: '3.2 Аб\'юз рефералів', txt: 'Маніпулювання реферальною системою. Покарання: довічний бан.' },
    { t: '3.3 Мультиакаунтинг (понад 2 акаунти на одного гравця)', txt: 'Понад два акаунти на одного гравця або обхід бану через інші акаунти. Покарання: довічний бан усіх пов\'язаних акаунтів.' },
    { t: '3.4 Анти-АФК машини', txt: 'Механізми або конструкції для обходу системи AFK. Покарання: бан 3 дні + відкат REDCoin; повторне порушення — довічний бан.' },
    { t: '3.5 Накрутка рівня, статистики, KDR клану...', txt: 'Накрутка через AFK, автоклік, купівлю у гравців, додаткові акаунти тощо. Покарання: перший бан 3 дні, далі — довічний.' },
    { t: '3.6 Договірні матчі та нечесний геймплей у Duelix', txt: 'Будь-які договірні матчі або навмисно нечесний геймплей. Покарання: довічний бан усім учасникам.' }
];

const rulesGlobal = [
    { t: '1.10 Порушення правил Discord', txt: 'Дотримуйтесь правил спільноти Discord та TOS Discord.' },
    { t: '1.11 Реклама', txt: 'Реклама сторонніх ресурсів без дозволу команди сервера заборонена.' },
    { t: '1.12 Виправдання дій РФ', txt: 'Виправдання чи підтримка дій росії-агресора заборонені.' },
    { t: '1.13 Неприпустимі нікнейми', txt: 'Провокативні, образливі або неприйнятні нікнейми заборонені.' },
    { t: '1.14 Образи та провокації', txt: 'Заборонені образи, провокації та розпалювання конфліктів.' },
    { t: '1.15 Обман, скам та дезінформація', txt: 'Заборонені скам, навмисний обман і поширення фейкової інформації, у тому числі в особистих повідомленнях.' },
    { t: '1.16 Неповага до команди сервера', txt: 'Заборонена будь-яка неповага до команди сервера в будь-якій формі.' },
    { t: '1.17 Посилання в профілі', txt: 'Зовнішні посилання в профілі заборонені; за відмову прибрати посилання можливий бан.' },
    { t: '1.18 Прийняття правил', txt: 'Користуючись сервером, ви приймаєте ці правила та правила й умови: https://join.chillzone.space/terms' },
    { t: '1.19 Флуд, спам і КАПС', txt: 'Флуд, спам, дублювання повідомлень і надмірний КАПС заборонені.' },
    { t: '1.20 Беззмістовні згадки', txt: 'Заборонено безпідставно пінгувати користувачів або ролі.' },
    { t: '1.21 Перешкоджання спілкуванню', txt: 'Будь-які дії, що заважають нормальному спілкуванню в каналах, заборонені.' },
    { t: '1.22 Стороннє ПЗ у голосових каналах', txt: 'Сторонні програми у голосових каналах, що заважають спілкуванню (надто гучні ефекти, змінений до невпізнання голос), заборонені.' },
    { t: '1.23 Доксинг та персональні дані', txt: 'Доксинг і публічне розповсюдження чужої персональної інформації без згоди заборонені.' },
    { t: '1.24 Погрози та заклики до насильства', txt: 'Погрози, цькування та заклики до насильства щодо будь-кого заборонені.' },
    { t: '1.25 Публічний NSFW та 18+ контент', txt: 'Публічний NSFW/18+ контент (у каналах, ніках, аватарках, банерах, статусах) заборонений.' },
    { t: '1.26 Зловживання тікетами та скаргами', txt: 'Флуд, дублювання або тролінг через тікети чи скарги заборонені.' },
    { t: '1.27 Публічні «драми» навколо покарань', txt: 'Публічні «драми» та обговорення покарань у чатах заборонені; питання щодо покарань вирішуються через tíкети або особисті контакти з командою.' },
    { t: '1.28 Імперсонація адміністрації', txt: 'Будь-яка спроба видати себе за адміністрацію (нік, аватар, статус, опис) заборонена.' }
];

function renderRules() {
    const tg = document.getElementById('tabGame');
    const tl = document.getElementById('tabGlobal');
    tg.innerHTML = rulesGame.map(r => `<div class="rule-block"><h4>${escapeHtml(r.t)}</h4><p>${escapeHtml(r.txt)}</p></div>`).join('');
    tl.innerHTML = rulesGlobal.map(r => `<div class="rule-block"><h4>${escapeHtml(r.t)}</h4><p>${escapeHtml(r.txt)}</p></div>`).join('');
}
renderRules();

document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
        const tab = btn.dataset.tab;
        document.getElementById('tab' + tab.charAt(0).toUpperCase() + tab.slice(1)).classList.add('active');
    });
});

/* ---------- Підказка про логотип ---------- */
console.log('%c Клан DART — Чилзона', 'color:#FACC15;font-size:16px;font-weight:bold;');
console.log('Щоб вставити логотип, замініть вміст <div id="logoSlot"> на <img src="ваше-зображення.png" alt="Логотип DART">.');