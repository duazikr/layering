const notes = [
  {
    slug: "vanilla",
    name: "Ваниль",
    accusative: "ваниль",
    card: "Смягчает резкие ноты, согревает сухие аккорды и добавляет аромату уют.",
    intro:
      "Ваниль легко подружить с другими ароматами: она округляет острые края и согревает сухие ноты. Главное — не переборщить со сладостью.",
    best: ["Миндаль", "Ром и коньяк", "Кокос", "Табак", "Сандал", "Цветы"],
    hard: ["Мята", "Морские ноты"],
    tip:
      "Нанесите ваниль первой и дайте ей минуту раскрыться. Сверху добавьте более сухой или свежий аромат — так ваниль станет мягким фоном, а не будет перетягивать внимание.",
    color: "rgba(176, 97, 30, 0.17)",
  },
  {
    slug: "oud",
    name: "Уд",
    accusative: "уд",
    card: "Глубокая древесная нота раскрывается мягче рядом с пряностями и фруктами.",
    intro:
      "Уд звучит смолисто, дымно и глубоко. Светлые фруктовые акценты придают ему объём, а тёплые пряности делают звучание особенно цельным.",
    best: ["Табак", "Роза", "Ваниль", "Шафран", "Амбра", "Слива"],
    hard: ["Морские ноты", "Зелёные аккорды"],
    tip:
      "Начните с одного лёгкого распыления уда, а второй аромат нанесите рядом, не поверх. Для повседневного звучания выбирайте розу или цитрус.",
    color: "rgba(131, 72, 37, 0.19)",
  },
  {
    slug: "tobacco",
    name: "Табак",
    accusative: "табак",
    card: "Тёплый, чуть дымный аккорд особенно хорош с пряностями и мягкой сладостью.",
    intro:
      "Табачная нота может быть сухой, листовой или сладкой, как трубочный табак. Пряные и древесные партнёры подчёркивают её характер, не скрывая глубины.",
    best: ["Ваниль", "Корица", "Уд", "Кофе", "Какао", "Мёд"],
    hard: ["Огурец", "Морские ноты"],
    tip:
      "Чтобы табак не стал слишком тяжёлым, сочетайте его с лёгкой цитрусовой нотой или наносите второй аромат на другую точку пульса.",
    color: "rgba(134, 83, 43, 0.17)",
  },
  {
    slug: "musk",
    name: "Мускус",
    accusative: "мускус",
    card: "Чистая и телесная нота связывает композицию и красиво держится на коже.",
    intro:
      "Мускус бывает чистым, пудровым или тёплым, почти кожаным. Он работает как мягкая вуаль: соединяет отдельные ноты и помогает аромату звучать ближе к коже.",
    best: ["Кокос", "Ваниль", "Роза", "Цитрусы", "Ирис", "Морская соль"],
    hard: ["Уд", "Очень дымные ноты"],
    tip:
      "Мускус удобно наносить последним — так он смягчит композицию. Попробуйте начать с одного распыления: многие мускусные ароматы заметно раскрываются в течение дня.",
    color: "rgba(144, 117, 78, 0.15)",
  },
  {
    slug: "rose",
    name: "Роза",
    accusative: "розу",
    card: "От прозрачной и зелёной до бархатной: роза любит контраст и текстуру.",
    intro:
      "Роза — не только про нежность. В зависимости от окружения она становится дымной, прохладной или пряной. Контрастные ноты помогают подчеркнуть её характер.",
    best: ["Уд", "Ладан", "Розовый перец", "Пачули", "Мускус", "Цитрусы"],
    hard: ["Слишком сладкая гурманика", "Мята"],
    tip:
      "Роза отлично звучит вместе с чем-то неожиданным: нанесите её рядом с удом или пачули, а не слоями друг на друга, чтобы сохранить ясность обоих ароматов.",
    color: "rgba(143, 57, 57, 0.17)",
  },
  {
    slug: "amber",
    name: "Амбра",
    accusative: "амбру",
    card: "Тёплая смолистая нота добавляет композиции мягкость и долгий шлейф.",
    intro:
      "Амбра создаёт ощущение тепла и глубины. Она может быть сладкой и смолистой или сухой, почти минеральной — удачные сочетания зависят от её оттенка.",
    best: ["Ваниль", "Табак", "Сандал", "Корица", "Роза", "Бензоин"],
    hard: ["Резкие зелёные ноты", "Альдегиды"],
    tip:
      "Если амбра кажется слишком плотной, добавьте сверху лёгкий цитрус. Наносите партнёра на соседнюю точку пульса, чтобы не перегрузить шлейф.",
    color: "rgba(175, 112, 42, 0.18)",
  },
  {
    slug: "citrus",
    name: "Цитрус",
    accusative: "цитрус",
    card: "Бергамот, лимон и мандарин освежают композицию и добавляют ей энергии.",
    intro:
      "Цитрусовые ноты быстро задают настроение: от искристого лимона до мягкого мандарина. Тёплая база помогает им звучать объёмнее и дольше.",
    best: ["Чай", "Имбирь", "Морская соль", "Нероли", "Ветивер", "Мускус"],
    hard: ["Слишком сладкая ваниль", "Дымные ноты"],
    tip:
      "Нанесите цитрус последним, если хотите освежить тяжёлый аромат. Для более стойкого эффекта сочетайте его с древесной или мускусной базой.",
    color: "rgba(174, 138, 50, 0.17)",
  },
  {
    slug: "sandalwood",
    name: "Сандал",
    accusative: "сандал",
    card: "Кремовая древесина создаёт спокойную базу для цветов и гурманских нот.",
    intro:
      "Сандал звучит гладко и кремово, иногда с молочным или пряным оттенком. Он помогает соединить яркие ноты и придаёт композиции мягкую глубину.",
    best: ["Кокос", "Фисташка", "Молоко и сливки", "Ирис", "Кардамон", "Ваниль"],
    hard: ["Резкий акватический аккорд", "Мята"],
    tip:
      "Попробуйте нанести сандал первым, а сверху добавить лёгкий цветочный аромат. Так он станет спокойной основой и не заглушит верхние ноты.",
    color: "rgba(156, 108, 61, 0.17)",
  },
  {
    slug: "lavender",
    name: "Лаванда",
    accusative: "лаванду",
    card: "Ароматная зелень лаванды красиво балансирует сладкие и древесные аккорды.",
    intro:
      "Лаванда может звучать чисто и свежо или сухо, с травяным оттенком. В сочетании с тёплой базой она становится уютной, а древесные ноты подчёркивают её глубину.",
    best: ["Кофе", "Гваяковое дерево", "Ладан", "Ваниль", "Бергамот", "Мускус"],
    hard: ["Очень сладкие фрукты", "Кокос"],
    tip:
      "Для мягкого повседневного сочетания добавьте лаванду к ванильному аромату. Если хочется более строгого звучания, попробуйте её с древесными нотами.",
    color: "rgba(99, 83, 142, 0.18)",
  },
  {
    slug: "coconut",
    name: "Кокос",
    accusative: "кокос",
    card: "Молочная экзотическая нота смягчает цветы и добавляет солнечное настроение.",
    intro:
      "Кокосовый аккорд бывает сливочным, древесным или солоноватым. Он добавляет ощущение тепла, но особенно хорошо раскрывается рядом с чистыми и цветочными нотами.",
    best: ["Морская соль", "Иланг-иланг", "Тубероза", "Сандал", "Мускус", "Цитрусы"],
    hard: ["Очень сладкая ваниль", "Табак"],
    tip:
      "Чтобы сочетание не стало слишком десертным, добавьте к кокосу морскую соль или цитрус. Начните с небольшого количества на соседних точках пульса.",
    color: "rgba(158, 133, 87, 0.16)",
  },
  {
    slug: "leather",
    name: "Кожа",
    accusative: "кожу",
    card: "Сухая, дымная или мягкая замша: кожаный аккорд любит контрастные пары.",
    intro:
      "Кожаные ноты бывают строгими и дымными или мягкими, замшевыми. Цветы придают им элегантность, а смолы и специи усиливают тёплый характер.",
    best: ["Роза", "Уд", "Шафран", "Табак", "Малина", "Амбра"],
    hard: ["Морские ноты", "Сладкая гурманика"],
    tip:
      "Сочетайте кожаный аромат с розой, если хочется сделать его мягче, или с удом — для более насыщенного звучания. Наносите ароматы раздельно.",
    color: "rgba(101, 75, 56, 0.21)",
  },
  {
    slug: "jasmine",
    name: "Жасмин",
    accusative: "жасмин",
    card: "Белый цветок с характером: его можно сделать чище, теплее или глубже.",
    intro:
      "Жасмин одновременно воздушный и насыщенный. Он хорошо принимает контраст: свежие ноты делают его легче, а древесные и смолистые добавляют ему глубину.",
    best: ["Сандал", "Мускус", "Цитрусы", "Ваниль", "Иланг-иланг", "Зелёный чай"],
    hard: ["Тяжёлый уд", "Слишком сладкие фрукты"],
    tip:
      "Для дневного сочетания добавьте к жасмину цитрус или чистый мускус. Тёплый вечерний вариант получится с сандалом или каплей ванили.",
    color: "rgba(147, 132, 89, 0.16)",
  },
];

const app = document.querySelector("#app");
const menu = document.querySelector(".note-menu");
const menuBackdrop = document.querySelector(".menu-backdrop");
const menuButton = document.querySelector(".menu-button");
const menuClose = document.querySelector(".menu-close");
const menuList = document.querySelector("#menu-list");

const noteBySlug = new Map(notes.map((note) => [note.slug, note]));

function routeTo(slug) {
  return slug ? `#/notes/${slug}` : "#/notes";
}

function linkToNote(slug, label, className = "") {
  return `<a class="${className}" href="${routeTo(slug)}">${label}</a>`;
}

function renderMenu() {
  menuList.innerHTML = notes
    .map(
      (note, index) => `
        <a class="menu-note" href="${routeTo(note.slug)}">
          <span>${note.name}</span>
          <span>${String(index + 1).padStart(2, "0")}</span>
        </a>
      `,
    )
    .join("");
}

function renderNoteCard(note, index) {
  return `
    <a class="note-card" href="${routeTo(note.slug)}" style="--card-glow: ${note.color}">
      <div class="card-top">
        <span class="card-index">НОТА ${String(index + 1).padStart(2, "0")}</span>
        <span class="card-arrow" aria-hidden="true">↗</span>
      </div>
      <div>
        <h3>${note.name}</h3>
        <p class="card-description">${note.card}</p>
      </div>
      <div class="card-bottom">
        <span class="card-partners" aria-label="Лучшие сочетания">
          ${note.best
            .slice(0, 2)
            .map((partner) => `<span class="partner-chip">${partner}</span>`)
            .join("")}
        </span>
        <span class="card-link">Сочетания <span aria-hidden="true">→</span></span>
      </div>
    </a>
  `;
}

function renderCatalog() {
  const cards = notes.map(renderNoteCard).join("");

  app.innerHTML = `
    <div class="page-shell">
      <section class="hero">
        <p class="eyebrow">ГИД ПО ПАРФЮМЕРНОМУ НАСЛАИВАНИЮ</p>
        <h1>Ноты, которые звучат вместе</h1>
        <p class="hero-copy">
          Найдите любимую ноту и узнайте, что подчеркнёт её красоту.
          Сочетайте ароматы, экспериментируйте и создавайте своё звучание.
        </p>
        <div class="hero-bottom">
          <p class="note-count"><strong>${notes.length} нот</strong> · и десятки красивых сочетаний</p>
          <label class="search-wrap">
            <span class="search-icon" aria-hidden="true">⌕</span>
            <input
              class="note-search"
              type="search"
              placeholder="Найти ноту..."
              aria-label="Найти ноту"
              autocomplete="off"
            />
          </label>
        </div>
      </section>
      <section class="catalog" aria-labelledby="catalog-title">
        <div class="section-heading">
          <div>
            <p class="eyebrow">ИССЛЕДУЙТЕ СОЧЕТАНИЯ</p>
            <h2 id="catalog-title">Выберите свою ноту</h2>
          </div>
          <p class="section-hint">Откройте ноту, чтобы узнать её лучших партнёров</p>
        </div>
        <div class="note-grid">${cards}</div>
      </section>
    </div>
  `;

  const search = app.querySelector(".note-search");
  const grid = app.querySelector(".note-grid");
  search.addEventListener("input", () => {
    const query = search.value.trim().toLocaleLowerCase("ru");
    const filtered = notes.filter((note) =>
      `${note.name} ${note.card} ${note.best.join(" ")}`
        .toLocaleLowerCase("ru")
        .includes(query),
    );

    grid.innerHTML = filtered.length
      ? filtered.map(renderNoteCard).join("")
      : `<div class="empty-state"><strong>Такой ноты пока нет</strong>Попробуйте другой запрос или выберите ноту в меню.</div>`;
  });
}

function renderDetail(note) {
  const partners = note.best
    .map(
      (partner, index) => `
        <li><span class="partner-number">${String(index + 1).padStart(2, "0")}</span>${partner}</li>
      `,
    )
    .join("");

  const otherNotes = notes
    .filter((other) => other.slug !== note.slug)
    .slice(0, 9)
    .map((other) => linkToNote(other.slug, other.name))
    .join("");

  app.innerHTML = `
    <div class="page-shell">
      <section class="detail-hero">
        <nav class="breadcrumbs" aria-label="Хлебные крошки">
          <a href="#/">Все ноты</a><span aria-hidden="true">/</span><span>${note.name}</span>
        </nav>
        <p class="eyebrow">СОЧЕТАНИЯ НОТ · ${note.name.toLocaleUpperCase("ru")}</p>
        <h1>С чем сочетать<br />${note.accusative}</h1>
        <p class="detail-intro">${note.intro}</p>
        <div class="quick-answer">
          <p class="eyebrow">КОРОТКО</p>
          <p>
            Для ноты «${note.name.toLocaleLowerCase("ru")}» удачные пары —
            <strong>${note.best.slice(0, 3).join(", ").toLocaleLowerCase("ru")}</strong>.
            Попробуйте их по отдельности и выберите то, которое ближе именно вам.
          </p>
        </div>
      </section>
      <div class="detail-content">
        <section class="detail-section">
          <div class="content-heading">
            <p class="eyebrow">ЛУЧШИЕ ПАРТНЁРЫ</p>
            <h2>Лучшие пары для ноты «${note.name.toLocaleLowerCase("ru")}»</h2>
          </div>
          <p class="section-copy">
            Удачное наслаивание строится на балансе: одна нота может добавить свежести,
            другая — глубины или мягкости. Вот направления, с которых приятно начать.
          </p>
          <ol class="partner-list">${partners}</ol>
          <p class="section-copy" style="margin-top: 24px; font-size: 12px; color: var(--dim)">
            Это идеи для экспериментов, а не строгие правила: оттенок зависит от конкретного аромата и вашей кожи.
          </p>
        </section>
        <section class="detail-section">
          <div class="content-heading">
            <p class="eyebrow">СЛОЖНЫЕ СОЧЕТАНИЯ</p>
            <h2>С чем стоит быть аккуратнее?</h2>
          </div>
          <p class="section-copy">
            Некоторые сочетания могут спорить между собой или звучать слишком плотно.
            Это не запрет — просто начните с малого количества и дайте ароматам время раскрыться.
          </p>
          <div class="hard-match">
            ${note.hard.map((partner) => `<span class="detail-chip">${partner}</span>`).join("")}
          </div>
        </section>
        <section class="detail-section">
          <div class="content-heading">
            <p class="eyebrow">МАЛЕНЬКИЙ СОВЕТ</p>
            <h2>Как наслаивать ароматы</h2>
          </div>
          <div class="tip-card">
            <span class="tip-icon" aria-hidden="true">А</span>
            <p>${note.tip}</p>
          </div>
          <a class="guide-cta" href="#/guides/how-to-layer-perfume">
            <span>
              <span class="eyebrow">ПОЛНОЕ РУКОВОДСТВО</span>
              <strong>Как наслаивать ароматы</strong>
            </span>
            <span class="guide-cta-arrow" aria-hidden="true">↗</span>
          </a>
        </section>
        <section class="detail-section">
          <div class="content-heading">
            <p class="eyebrow">ПРОДОЛЖИТЬ</p>
            <h2>Другие ноты</h2>
          </div>
          <div class="more-notes">${otherNotes}</div>
        </section>
      </div>
    </div>
  `;
}

function renderGuide() {
  app.innerHTML = `
    <article class="guide-page">
      <header class="guide-hero">
        <nav class="breadcrumbs" aria-label="Хлебные крошки">
          <a href="#/">Все ноты</a><span aria-hidden="true">/</span><span>Руководство</span>
        </nav>
        <p class="eyebrow">ПАРФЮМЕРНЫЙ ГИД · ПРАКТИЧЕСКОЕ РУКОВОДСТВО</p>
        <h1>Как наслаивать ароматы: полное руководство</h1>
        <p class="guide-lead">
          Понятный способ соединить два парфюма: что нанести первым, сколько распылений
          сделать и как подобрать пару, чтобы ароматы звучали цельно.
        </p>
        <div class="guide-meta"><span>7 минут чтения</span><span>·</span><span>Для начинающих</span></div>
      </header>

      <div class="guide-layout">
        <nav class="guide-toc" aria-label="Содержание руководства">
          <p class="eyebrow">В ЭТОМ ГИДЕ</p>
          <a href="#guide-quick">Коротко: порядок действий</a>
          <a href="#guide-basics">Что такое наслаивание</a>
          <a href="#guide-order">Какой аромат наносить первым</a>
          <a href="#guide-amount">Сколько наносить и куда</a>
          <a href="#guide-pairings">Как выбрать пару</a>
          <a href="#guide-mistakes">Ошибки и ответы</a>
        </nav>

        <div class="guide-article">
          <p class="guide-opening">
            Наслаивание — это способ носить два аромата одновременно, чтобы получить
            собственное звучание. Начните с пары, которую легко контролировать, и
            дайте ей раскрыться на коже, прежде чем решать, подходит ли она вам.
          </p>

          <section class="guide-section" id="guide-quick">
            <p class="eyebrow">БЫСТРЫЙ СТАРТ</p>
            <h2>Пять шагов к гармоничной паре</h2>
            <ol class="guide-steps">
              <li><span>01</span><p><strong>Выберите основу и акцент.</strong> Пусть один аромат будет более тёплым или насыщенным, а второй — легче и прозрачнее.</p></li>
              <li><span>02</span><p><strong>Нанесите основу на чистую кожу.</strong> Начните с одного-двух распылений на грудь или внутреннюю сторону рук.</p></li>
              <li><span>03</span><p><strong>Подождите минуту.</strong> Дайте первому аромату осесть, чтобы второй не смешался с влажными каплями.</p></li>
              <li><span>04</span><p><strong>Добавьте акцент.</strong> Одного распыления на запястье или шею для начала достаточно.</p></li>
              <li><span>05</span><p><strong>Не растирайте кожу.</strong> Оцените сочетание через 10–15 минут, когда уйдут первые спиртовые ноты.</p></li>
            </ol>
          </section>

          <section class="guide-section" id="guide-basics">
            <p class="eyebrow">ОСНОВЫ</p>
            <h2>Что такое наслаивание ароматов?</h2>
            <p>Это два отдельных парфюма, нанесённых на кожу так, чтобы вместе они создавали новое впечатление. Смешивать жидкости в одном флаконе не нужно: аромат меняется постепенно, пока композиции раскрываются на коже.</p>
            <p>Обычно один парфюм задаёт основу, а второй добавляет ей характер — свежесть, цветочный оттенок или пряную грань. Хороший результат воспринимается цельно, а не как два несвязанных облака.</p>
          </section>

          <section class="guide-section" id="guide-order">
            <p class="eyebrow">ПОРЯДОК</p>
            <h2>Какой аромат наносить первым?</h2>
            <p>Попробуйте начать с более плотного и стойкого аромата: например, с древесного, амбрового, мускусного или ванильного. Более лёгкий цитрусовый, зелёный или прозрачный цветочный аромат оставьте на роль акцента.</p>
            <p>Такое правило — удобная отправная точка, а не закон. Если хотите, чтобы именно свежая нота была заметнее в первые минуты, поменяйте порядок и сравните результат на блоттерах или разных запястьях.</p>
            <div class="guide-callout"><span aria-hidden="true">✦</span><p><strong>Простая проверка:</strong> нанесите каждый парфюм отдельно и подождите немного. Тот, что кажется глубже и дольше держится, часто становится хорошей основой.</p></div>
          </section>

          <section class="guide-section" id="guide-amount">
            <p class="eyebrow">КОЛИЧЕСТВО И МЕСТО</p>
            <h2>Сколько наносить и куда?</h2>
            <p>Сохраняйте привычную общую интенсивность: не нужно добавлять обычное количество распылений каждого аромата. Для первого теста возьмите одно распыление основы и одно акцента; если сочетание звучит мягко, в следующий раз немного увеличьте количество.</p>
            <ul class="guide-bullets">
              <li><strong>Основа:</strong> грудь или внутренняя сторона предплечья.</li>
              <li><strong>Акцент:</strong> другое запястье или боковая часть шеи.</li>
              <li><strong>Рядом или вместе?</strong> На одной точке ароматы смешиваются плотнее; на разных каждый сохраняет собственный характер.</li>
              <li><strong>На кожу:</strong> так ароматы раскрываются вместе. Ткань может удерживать запах, но не всегда даёт композициям соединиться.</li>
            </ul>
            <p>Начните с нанесения на разные точки: такой способ проще оценить и скорректировать. Не растирайте запястья — просто дайте парфюму высохнуть.</p>
          </section>

          <section class="guide-section" id="guide-pairings">
            <p class="eyebrow">ПОИСК СОЧЕТАНИЙ</p>
            <h2>Как понять, что ароматы подойдут друг другу?</h2>
            <p>Часто помогают две идеи: найти общую ноту, которая свяжет ароматы, или сыграть на выразительном контрасте. Например, сухая древесина может уравновесить сладкую ваниль, а мягкий мускус — соединить разные цветочные оттенки.</p>
            <div class="pairing-table-wrap">
              <table class="pairing-table">
                <thead><tr><th>Попробуйте соединить</th><th>Как может измениться звучание</th></tr></thead>
                <tbody>
                  <tr><td>Цитрус + амбра</td><td>Искристое начало на тёплой основе.</td></tr>
                  <tr><td>Ваниль + чай или табак</td><td>Сладость становится суше и выразительнее.</td></tr>
                  <tr><td>Цветы + мускус</td><td>Мягкое, чистое звучание, близкое к коже.</td></tr>
                  <tr><td>Роза + уд</td><td>Контраст бархатистого цветка и тёмного дерева.</td></tr>
                  <tr><td>Лаванда + сандал</td><td>Травяная свежесть встречается с кремовой древесиной.</td></tr>
                  <tr><td>Кокос + морские ноты</td><td>Сливочный аккорд становится легче и свежее.</td></tr>
                </tbody>
              </table>
            </div>
            <p>Это идеи для проб, а не универсальные формулы: разные флаконы с одинаковыми нотами могут вести себя по-разному. Больше сочетаний можно посмотреть в <a class="guide-inline-link" href="#/">каталоге нот</a>.</p>
          </section>

          <section class="guide-section" id="guide-mistakes">
            <p class="eyebrow">ЧЕГО ИЗБЕГАТЬ</p>
            <h2>Частые ошибки и быстрые ответы</h2>
            <ul class="guide-bullets">
              <li><strong>Слишком много распылений.</strong> Два аромата вместе могут звучать интенсивнее, чем каждый по отдельности. Начинайте с малого.</li>
              <li><strong>Сладкое плюс сладкое.</strong> Пара может стать приторной; добавьте сухой, свежий или древесный акцент.</li>
              <li><strong>Оценка сразу после нанесения.</strong> Подождите 10–15 минут и вернитесь к сочетанию позже.</li>
              <li><strong>Растирание кожи.</strong> Дайте ароматам высохнуть естественно.</li>
              <li><strong>Наслаивание незнакомых флаконов.</strong> Сначала поносите каждый аромат отдельно, чтобы понять его характер.</li>
            </ul>
            <div class="guide-faq">
              <h3>Можно сочетать любые два парфюма?</h3>
              <p>Экспериментировать можно, но не каждая пара будет гармоничной. Начните с общей ноты или понятного контраста.</p>
              <h3>Сколько ароматов использовать одновременно?</h3>
              <p>Для начала — два. Так проще заметить, что именно меняет звучание.</p>
              <h3>Можно ли наносить ароматы на одежду?</h3>
              <p>Лучше сначала проверить сочетание на коже. Ткань может иначе удерживать запах; деликатные материалы стоит беречь от пятен.</p>
              <h3>Когда лучше не наслаивать?</h3>
              <p>Если аромат уже звучит завершённо и нравится сам по себе, оставьте его без дополнений. Наслаивание — возможность поиграть с характером, а не обязательный шаг.</p>
            </div>
          </section>

          <a class="guide-end-card" href="#/">
            <span class="eyebrow">ТЕПЕРЬ ВАША ОЧЕРЕДЬ</span>
            <strong>Выберите ноту и найдите ей пару</strong>
            <span class="guide-cta-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  `;
}

function renderNotFound() {
  app.innerHTML = `
    <section class="not-found">
      <p class="eyebrow">НОТА НЕ НАЙДЕНА</p>
      <h1>Пока не знакомы</h1>
      <p>Зато можно выбрать другую ноту и посмотреть её сочетания.</p>
      <a href="#/">Перейти ко всем нотам →</a>
    </section>
  `;
}

function render() {
  const isGuide =
    window.location.hash === "#/guides/how-to-layer-perfume" ||
    window.location.hash.startsWith("#guide-");
  const match = window.location.hash.match(/^#\/notes\/([^/]+)\/?$/);
  if (isGuide) {
    renderGuide();
    document.title = "Как наслаивать ароматы: полное руководство — Бахур и мускус";
  } else if (match) {
    const note = noteBySlug.get(decodeURIComponent(match[1]));
    if (note) {
      renderDetail(note);
      document.title = `С чем сочетать ${note.accusative} — Бахур и мускус`;
    } else {
      renderNotFound();
      document.title = "Нота не найдена — Бахур и мускус";
    }
  } else {
    renderCatalog();
    document.title = "Ноты — гид по сочетанию ароматов";
  }
  if (isGuide && window.location.hash.startsWith("#guide-")) {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  } else {
    window.scrollTo({ top: 0, behavior: "instant" });
  }
}

function setMenuOpen(isOpen) {
  menu.hidden = !isOpen;
  menuBackdrop.hidden = !isOpen;
  menuButton.setAttribute("aria-expanded", String(isOpen));
  document.body.style.overflow = isOpen ? "hidden" : "";
  if (isOpen) menu.querySelector(".menu-note")?.focus();
  else menuButton.focus();
}

menuButton.addEventListener("click", () => {
  setMenuOpen(menu.hidden);
});
menuClose.addEventListener("click", () => setMenuOpen(false));
menuBackdrop.addEventListener("click", () => setMenuOpen(false));
menuList.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenuOpen(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !menu.hidden) setMenuOpen(false);
});

document.querySelector("[data-notes-link]").addEventListener("click", () => {
  if (!menu.hidden) setMenuOpen(false);
});

window.addEventListener("hashchange", render);
renderMenu();
render();
