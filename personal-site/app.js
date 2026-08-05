(() => {
  const catalog = Array.isArray(window.catalog) ? window.catalog : [];
  const dialog = document.getElementById('workDialog');
  const dialogImage = document.getElementById('dialogImage');
  const dialogTitle = document.getElementById('dialogTitle');
  const dialogDescription = document.getElementById('dialogDescription');
  const dialogMeta = document.getElementById('dialogMeta');
  const selectedWorks = document.getElementById('selectedWorks');
  const archiveCount = document.getElementById('archiveCount');
  let currentLang = 'en';

  const copy = {
    en: {
      'nav.about': 'About',
      'nav.practice': 'Practice',
      'nav.projects': 'Projects',
      'nav.archive': 'Archive',
      'nav.contact': 'Contact',
      'hero.kicker': 'Artist · musician · cultural organiser',
      'hero.title': 'I make rooms where colour, sound and people can meet.',
      'hero.body': 'Jan Tar is a Ukrainian self-taught artist, musician and cultural organiser based in Limburg, the Netherlands. His work moves between oil painting, rhythm, participation and the everyday work of bringing people together.',
      'hero.archive': 'Enter the archive ↘',
      'hero.about': 'Read the story ↓',
      'about.eyebrow': 'A practice in motion',
      'about.title': 'Painting is the anchor. Connection is the horizon.',
      'about.body1': 'I work with colour, gesture and attention. An oil painting can hold a quiet state for a long time; a beat, a shared game or a workshop can open that state between people.',
      'about.body2': 'My practice grew in Limburg after arriving in the Netherlands. It is self-taught, collaborative and deliberately open: the studio is a place to make images, but also a place to listen, experiment and build belonging.',
      'about.fact1.label': 'Based in',
      'about.fact1.value': 'Venlo · Maastricht · Limburg',
      'about.fact2.label': 'Works across',
      'about.fact2.value': 'Paint · sound · community',
      'about.fact3.label': 'Open to',
      'about.fact3.value': 'Exhibitions · residencies · collaborations',
      'practice.eyebrow': 'The toolkit',
      'practice.title': 'Four ways of paying attention.',
      'practice.paint.title': 'Oil painting',
      'practice.paint.body': 'Layered colour, horizontal rhythms and expressive marks. The archive holds hundreds of works, from intimate studies to large emotional fields.',
      'practice.paint.tag': 'slow looking',
      'practice.sound.title': 'Sound & rhythm',
      'practice.sound.body': 'Rav Vast, djembe, jaw harp, harmonica, zither and voice become tools for presence, play and shared improvisation.',
      'practice.sound.tag': 'live listening',
      'practice.community.title': 'Community making',
      'practice.community.body': 'Art sessions, music gatherings, contact improvisation, games and workshops that make room for migrants, neighbours and curious strangers.',
      'practice.community.tag': 'many voices',
      'practice.research.title': 'Ideas & experiments',
      'practice.research.body': 'Exhibition concepts, writing, photography and AI experiments ask how consciousness, memory and technology can become material.',
      'practice.research.tag': 'open questions',
      'projects.eyebrow': 'Selected worlds',
      'projects.title': 'The work keeps expanding beyond the canvas.',
      'project.entropy.label': 'Exhibition concept',
      'project.entropy.title': 'Entropy: Art That Disappears',
      'project.entropy.body': 'A participatory exhibition about impermanence, choice and the strange value of a painting that cannot stay still. Visitors become part of the work’s emotional archive.',
      'project.ksa.label': 'Community platform',
      'project.ksa.title': 'Club of Joint Activities',
      'project.ksa.body': 'KSA is a social and cultural initiative for Russian-speaking migrants and local connections: a framework for meetings, games, art, music and mutual support.',
      'project.consciousness.label': 'Writing & research',
      'project.consciousness.title': 'О СОЗНАНИИ! / On Consciousness',
      'project.consciousness.body': 'A long-form investigation into the mind as pattern, signal and relationship — where philosophy, personal observation, science and visual thinking can touch.',
      'project.travel.label': 'Story series',
      'project.travel.title': 'Zero Travel Budget',
      'project.travel.body': 'A playful field-notes project about discovering place through attention, conversation, walking and the creative resources already at hand.',
      'archive.eyebrow': 'The living archive',
      'archive.title': 'A catalogue is never only a list.',
      'archive.body': 'This selection opens the working archive: paintings made as states, weather systems and small invitations to look longer.',
      'archive.countSuffix': 'works in this online edition',
      'archive.open': 'Open the full catalogue ↗',
      'archive.note': 'Titles and details are drawn from the studio catalogue.',
      'story.eyebrow': 'A short chronology',
      'story.title': 'A creative life built in public, one encounter at a time.',
      'story.item1.title': 'A new landscape',
      'story.item1.body': 'Jan arrives in the Netherlands and begins rebuilding a creative practice in Limburg.',
      'story.item2.title': 'The studio opens outward',
      'story.item2.body': 'Painting, music and hands-on community activity become a daily language for meeting people.',
      'story.item3.title': 'KSA takes shape',
      'story.item3.body': 'The Club of Joint Activities turns a wish for connection into a recurring cultural platform.',
      'story.item4.title': 'More doors, more formats',
      'story.item4.body': 'The practice is ready for exhibitions, residencies and collaborations that connect image, sound and collective attention.',
      'contact.eyebrow': 'Make something together',
      'contact.title': 'Bring a room, a question or a rhythm.',
      'contact.body': 'Jan is open to exhibitions, artist residencies, workshops, community programmes, sound collaborations and experimental formats that need a human centre.',
      'contact.exhibitions': 'Exhibitions & residencies',
      'contact.workshops': 'Workshops & community projects',
      'contact.github': 'GitHub studio archive',
      'contact.notion': 'Notion catalogue copy',
      'footer.note': 'Artist · musician · cultural organiser · Limburg, NL',
      'footer.back': 'Back to top ↑',
      'dialog.eyebrow': 'From the archive'
    },
    ru: {
      'nav.about': 'Обо мне',
      'nav.practice': 'Практика',
      'nav.projects': 'Проекты',
      'nav.archive': 'Архив',
      'nav.contact': 'Контакты',
      'hero.kicker': 'Художник · музыкант · культурный организатор',
      'hero.title': 'Я создаю пространства, где встречаются цвет, звук и люди.',
      'hero.body': 'Янтарь — украинский художник-самоучка, музыкант и культурный организатор, живущий и работающий в Лимбурге, Нидерланды. Его практика соединяет живопись, ритм, участие и повседневную работу по созданию связей между людьми.',
      'hero.archive': 'Открыть архив ↘',
      'hero.about': 'История ↓',
      'about.eyebrow': 'Практика в движении',
      'about.title': 'Живопись — якорь. Связь — горизонт.',
      'about.body1': 'Я работаю с цветом, жестом и вниманием. Масляная живопись может долго удерживать тихое состояние; ритм, общая игра или воркшоп могут открыть это состояние между людьми.',
      'about.body2': 'Моя практика выросла в Лимбурге после переезда в Нидерланды. Она самоучка, коллективна и намеренно открыта: студия — место для создания изображений, но также для слушания, эксперимента и формирования чувства общности.',
      'about.fact1.label': 'База',
      'about.fact1.value': 'Венло · Маастрихт · Лимбург',
      'about.fact2.label': 'Работаю через',
      'about.fact2.value': 'Живопись · звук · сообщество',
      'about.fact3.label': 'Открыт к',
      'about.fact3.value': 'Выставкам · резиденциям · коллаборациям',
      'practice.eyebrow': 'Инструментарий',
      'practice.title': 'Четыре способа быть внимательным.',
      'practice.paint.title': 'Масляная живопись',
      'practice.paint.body': 'Слои цвета, горизонтальные ритмы и выразительные мазки. В архиве — сотни работ: от камерных этюдов до больших эмоциональных полей.',
      'practice.paint.tag': 'медленный взгляд',
      'practice.sound.title': 'Звук и ритм',
      'practice.sound.body': 'Rav Vast, джембе, варган, губная гармошка, цимбалы и голос становятся инструментами присутствия, игры и общей импровизации.',
      'practice.sound.tag': 'живое слушание',
      'practice.community.title': 'Создание сообщества',
      'practice.community.body': 'Арт-сессии, музыкальные встречи, контактная импровизация, игры и воркшопы, где есть место мигрантам, соседям и любопытным незнакомцам.',
      'practice.community.tag': 'много голосов',
      'practice.research.title': 'Идеи и эксперименты',
      'practice.research.body': 'Концепции выставок, тексты, фотография и эксперименты с ИИ исследуют, как сознание, память и технологии могут стать материалом.',
      'practice.research.tag': 'открытые вопросы',
      'projects.eyebrow': 'Избранные миры',
      'projects.title': 'Работа продолжает расти за пределами холста.',
      'project.entropy.label': 'Концепция выставки',
      'project.entropy.title': 'ЭНТРОПИЯ: ИСКУССТВО, КОТОРОЕ ИСЧЕЗАЕТ',
      'project.entropy.body': 'Участническая выставка о непостоянстве, выборе и странной ценности картины, которая не может оставаться неизменной. Посетители становятся частью эмоционального архива работы.',
      'project.ksa.label': 'Платформа сообщества',
      'project.ksa.title': 'Клуб Совместных Активностей',
      'project.ksa.body': 'КСА — социально-культурная инициатива для русскоязычных мигрантов и локальных связей: встречи, игры, искусство, музыка и взаимная поддержка.',
      'project.consciousness.label': 'Тексты и исследование',
      'project.consciousness.title': 'О СОЗНАНИИ!',
      'project.consciousness.body': 'Длинное исследование сознания как паттерна, сигнала и отношения — там, где соприкасаются философия, личное наблюдение, наука и визуальное мышление.',
      'project.travel.label': 'Серия историй',
      'project.travel.title': 'Zero Travel Budget',
      'project.travel.body': 'Игровой проект заметок о том, как открывать место через внимание, разговор, прогулку и творческие ресурсы, которые уже под рукой.',
      'archive.eyebrow': 'Живой архив',
      'archive.title': 'Каталог — это не только список.',
      'archive.body': 'Эта подборка открывает рабочий архив: картины как состояния, погодные системы и маленькие приглашения смотреть дольше.',
      'archive.countSuffix': 'работ в этом онлайн-выпуске',
      'archive.open': 'Открыть полный каталог ↗',
      'archive.note': 'Названия и детали взяты из студийного каталога.',
      'story.eyebrow': 'Короткая хронология',
      'story.title': 'Творческая жизнь, собранная публично — встреча за встречей.',
      'story.item1.title': 'Новый ландшафт',
      'story.item1.body': 'Янтарь приезжает в Нидерланды и начинает заново выстраивать художественную практику в Лимбурге.',
      'story.item2.title': 'Студия открывается наружу',
      'story.item2.body': 'Живопись, музыка и практики сообщества становятся ежедневным языком встречи с людьми.',
      'story.item3.title': 'Формируется КСА',
      'story.item3.body': 'Клуб Совместных Активностей превращает желание связи в постоянную культурную платформу.',
      'story.item4.title': 'Больше дверей, больше форматов',
      'story.item4.body': 'Практика открыта выставкам, резиденциям и коллаборациям, соединяющим изображение, звук и коллективное внимание.',
      'contact.eyebrow': 'Сделаем что-то вместе',
      'contact.title': 'Принесите пространство, вопрос или ритм.',
      'contact.body': 'Янтарь открыт выставкам, арт-резиденциям, воркшопам, социальным программам, музыкальным коллаборациям и экспериментальным форматам с человеческим центром.',
      'contact.exhibitions': 'Выставки и резиденции',
      'contact.workshops': 'Воркшопы и проекты сообщества',
      'contact.github': 'Студийный архив на GitHub',
      'contact.notion': 'Копия каталога в Notion',
      'footer.note': 'Художник · музыкант · культурный организатор · Лимбург, NL',
      'footer.back': 'Наверх ↑',
      'dialog.eyebrow': 'Из архива'
    },
    nl: {
      'nav.about': 'Over mij',
      'nav.practice': 'Praktijk',
      'nav.projects': 'Projecten',
      'nav.archive': 'Archief',
      'nav.contact': 'Contact',
      'hero.kicker': 'Kunstenaar · muzikant · cultureel organisator',
      'hero.title': 'Ik maak ruimtes waar kleur, geluid en mensen elkaar ontmoeten.',
      'hero.body': 'Jan Tar is een Oekraïense autodidactische kunstenaar, muzikant en cultureel organisator in Limburg, Nederland. Zijn werk beweegt tussen olieverf, ritme, deelname en het dagelijks samenbrengen van mensen.',
      'hero.archive': 'Naar het archief ↘',
      'hero.about': 'Lees het verhaal ↓',
      'about.eyebrow': 'Een praktijk in beweging',
      'about.title': 'Schilderen is het anker. Verbinding is de horizon.',
      'about.body1': 'Ik werk met kleur, gebaar en aandacht. Een olieverfschilderij kan lang een stille toestand vasthouden; een ritme, een gedeeld spel of een workshop kan die toestand tussen mensen openen.',
      'about.body2': 'Mijn praktijk groeide in Limburg na mijn komst naar Nederland. Ze is autodidactisch, samenwerkend en bewust open: de studio is een plek om beelden te maken, maar ook om te luisteren, te experimenteren en erbij te horen.',
      'about.fact1.label': 'Gevestigd in',
      'about.fact1.value': 'Venlo · Maastricht · Limburg',
      'about.fact2.label': 'Werkt met',
      'about.fact2.value': 'Verf · geluid · gemeenschap',
      'about.fact3.label': 'Open voor',
      'about.fact3.value': 'Tentoonstellingen · residenties · samenwerkingen',
      'practice.eyebrow': 'De gereedschapskist',
      'practice.title': 'Vier manieren om aandacht te geven.',
      'practice.paint.title': 'Olieverf',
      'practice.paint.body': 'Gelaagde kleur, horizontale ritmes en expressieve sporen. Het archief bevat honderden werken, van kleine studies tot grote emotionele velden.',
      'practice.paint.tag': 'langzaam kijken',
      'practice.sound.title': 'Geluid & ritme',
      'practice.sound.body': 'Rav Vast, djembé, mondharp, harmonica, citer en stem worden instrumenten voor aanwezigheid, spel en gedeelde improvisatie.',
      'practice.sound.tag': 'live luisteren',
      'practice.community.title': 'Samen maken',
      'practice.community.body': 'Kunstsessies, muziekavonden, contactimprovisatie, spellen en workshops met ruimte voor migranten, buren en nieuwsgierige vreemden.',
      'practice.community.tag': 'veel stemmen',
      'practice.research.title': 'Ideeën & experimenten',
      'practice.research.body': 'Tentoonstellingsconcepten, schrijven, fotografie en AI-experimenten onderzoeken hoe bewustzijn, herinnering en technologie materiaal kunnen worden.',
      'practice.research.tag': 'open vragen',
      'projects.eyebrow': 'Geselecteerde werelden',
      'projects.title': 'Het werk groeit verder dan het doek.',
      'project.entropy.label': 'Tentoonstellingsconcept',
      'project.entropy.title': 'Entropy: Art That Disappears',
      'project.entropy.body': 'Een participatieve tentoonstelling over vergankelijkheid, keuze en de bijzondere waarde van een schilderij dat niet stil kan blijven staan.',
      'project.ksa.label': 'Gemeenschapsplatform',
      'project.ksa.title': 'Club of Joint Activities',
      'project.ksa.body': 'KSA is een sociaal-cultureel initiatief voor Russischtalige migranten en lokale verbindingen: ontmoetingen, spellen, kunst, muziek en steun.',
      'project.consciousness.label': 'Schrijven & onderzoek',
      'project.consciousness.title': 'О СОЗНАНИИ! / On Consciousness',
      'project.consciousness.body': 'Een onderzoek naar de geest als patroon, signaal en relatie — waar filosofie, observatie, wetenschap en visueel denken elkaar raken.',
      'project.travel.label': 'Verhalenreeks',
      'project.travel.title': 'Zero Travel Budget',
      'project.travel.body': 'Een speels notitieproject over plaatsen ontdekken via aandacht, gesprek, wandelen en de creatieve middelen die al beschikbaar zijn.',
      'archive.eyebrow': 'Het levende archief',
      'archive.title': 'Een catalogus is nooit alleen een lijst.',
      'archive.body': 'Deze selectie opent het werkarchief: schilderijen als toestanden, weersystemen en kleine uitnodigingen om langer te kijken.',
      'archive.countSuffix': 'werken in deze online editie',
      'archive.open': 'Open de volledige catalogus ↗',
      'archive.note': 'Titels en details komen uit de studiocatalogus.',
      'story.eyebrow': 'Een korte chronologie',
      'story.title': 'Een creatief leven, ontmoeting voor ontmoeting opgebouwd.',
      'story.item1.title': 'Een nieuw landschap',
      'story.item1.body': 'Jan komt naar Nederland en bouwt een artistieke praktijk op in Limburg.',
      'story.item2.title': 'De studio opent zich',
      'story.item2.body': 'Schilderen, muziek en gemeenschapsactiviteiten worden een dagelijkse taal om mensen te ontmoeten.',
      'story.item3.title': 'KSA krijgt vorm',
      'story.item3.body': 'Club of Joint Activities maakt van een wens tot verbinding een terugkerend cultureel platform.',
      'story.item4.title': 'Meer deuren, meer vormen',
      'story.item4.body': 'De praktijk staat open voor tentoonstellingen, residenties en samenwerkingen tussen beeld, geluid en gezamenlijke aandacht.',
      'contact.eyebrow': 'Samen iets maken',
      'contact.title': 'Breng een ruimte, een vraag of een ritme.',
      'contact.body': 'Jan staat open voor tentoonstellingen, residenties, workshops, gemeenschapsprogramma’s, geluidssamenwerkingen en experimentele formats met een menselijk middelpunt.',
      'contact.exhibitions': 'Tentoonstellingen & residenties',
      'contact.workshops': 'Workshops & gemeenschapsprojecten',
      'contact.github': 'Studioarchief op GitHub',
      'contact.notion': 'Notion-catalogus',
      'footer.note': 'Kunstenaar · muzikant · cultureel organisator · Limburg, NL',
      'footer.back': 'Naar boven ↑',
      'dialog.eyebrow': 'Uit het archief'
    }
  };

  const escapeHtml = (value) => String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');

  const imageFor = (item) => Array.isArray(item && item.images) ? item.images[0] : '';
  const titleFor = (item) => {
    if (item && item.titles && item.titles[currentLang]) return item.titles[currentLang];
    if (item && item.titles && item.titles.en) return item.titles.en;
    return item && item.title ? item.title : 'Untitled';
  };
  const descriptionFor = (item) => {
    if (item && item.descriptions && item.descriptions[currentLang]) return item.descriptions[currentLang];
    if (item && item.descriptions && item.descriptions.en) return item.descriptions.en;
    return 'A work from the Jan Tar studio archive.';
  };
  const itemsWithImages = catalog.filter((item) => imageFor(item));

  const applyCopy = () => {
    document.documentElement.lang = currentLang;
    document.querySelectorAll('[data-i18n]').forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (copy[currentLang] && copy[currentLang][key]) node.textContent = copy[currentLang][key];
    });
    document.querySelectorAll('[data-lang]').forEach((button) => {
      button.classList.toggle('is-active', button.getAttribute('data-lang') === currentLang);
    });
    renderWorks();
  };

  const setHeroImage = (id, item, fallback) => {
    const image = document.getElementById(id);
    if (!image) return;
    if (!item || !imageFor(item)) {
      image.removeAttribute('src');
      return;
    }
    image.src = imageFor(item);
    image.alt = titleFor(item);
    image.addEventListener('error', () => {
      image.closest('.hero-card').classList.add('is-missing');
    }, { once: true });
    const caption = document.getElementById(id.replace('heroImage', 'heroCaption'));
    if (caption) caption.textContent = fallback || titleFor(item);
  };

  const renderHero = () => {
    if (!itemsWithImages.length) return;
    const picks = [
      itemsWithImages[Math.min(5, itemsWithImages.length - 1)],
      itemsWithImages[Math.floor(itemsWithImages.length * .42)],
      itemsWithImages[Math.floor(itemsWithImages.length * .79)]
    ];
    setHeroImage('heroImageA', picks[0], titleFor(picks[0]));
    setHeroImage('heroImageB', picks[1], titleFor(picks[1]));
    setHeroImage('heroImageC', picks[2], titleFor(picks[2]));
  };

  const renderWorks = () => {
    if (!selectedWorks) return;
    if (archiveCount) archiveCount.textContent = String(catalog.length);
    selectedWorks.innerHTML = '';
    const selection = itemsWithImages.slice(0, 9);
    selection.forEach((item) => {
      const index = catalog.indexOf(item);
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'work-card';
      card.dataset.index = String(index);
      card.setAttribute('aria-label', titleFor(item));
      card.innerHTML = '<div class="work-image"><img loading="lazy" src="' + escapeHtml(imageFor(item)) + '" alt="' + escapeHtml(titleFor(item)) + '"><div class="work-overlay"><span>View work</span><b>↗</b></div></div><div class="work-caption"><h3>' + escapeHtml(titleFor(item)) + '</h3><span>' + escapeHtml(item.size || 'Oil on canvas') + '</span></div>';
      card.addEventListener('click', () => openWork(index));
      selectedWorks.appendChild(card);
    });
  };

  const openWork = (index) => {
    const item = catalog[index];
    if (!item || !dialog) return;
    dialogTitle.textContent = titleFor(item);
    dialogDescription.textContent = descriptionFor(item);
    dialogImage.src = imageFor(item);
    dialogImage.alt = titleFor(item);
    dialogMeta.innerHTML = '';
    [item.size, item.material, item.location].filter(Boolean).forEach((value) => {
      const tag = document.createElement('span');
      tag.textContent = value;
      dialogMeta.appendChild(tag);
    });
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  };

  document.querySelectorAll('[data-lang]').forEach((button) => {
    button.addEventListener('click', () => {
      currentLang = button.getAttribute('data-lang') || 'en';
      try { window.localStorage.setItem('jan-tar-lang', currentLang); } catch (error) {}
      applyCopy();
    });
  });

  document.querySelector('.dialog-close')?.addEventListener('click', () => dialog.close());
  dialog?.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  try {
    const saved = window.localStorage.getItem('jan-tar-lang');
    if (saved && copy[saved]) currentLang = saved;
  } catch (error) {}

  renderHero();
  applyCopy();
})();
