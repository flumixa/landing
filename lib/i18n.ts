export type Lang = "en" | "ru";

export type FeatureIcon =
  | "radio-tower"
  | "sliders"
  | "circle-dot"
  | "calendar-clock"
  | "split"
  | "wifi";

export type OsIcon = "apple" | "windows" | "linux";

export interface Dict {
  nav: { features: string; screenshots: string; install: string; roadmap: string; faq: string };
  cta: { download: string; github: string; issues: string; getStarted: string };
  hero: {
    pill_beta: string; pill_free: string;
    h1_pre: string; h1_grad: string; lede: string;
    cta_primary: string; cta_secondary: string;
    meta_platforms: string; meta_size: string; meta_lang: string;
  };
  features: {
    eyebrow: string; title: string; sub: string;
    items: Array<{ icon: FeatureIcon; t: string; d: string }>;
  };
  quickstart: {
    eyebrow: string; title: string; sub: string;
    steps: Array<{ t: string; d: string }>;
  };
  shots: {
    eyebrow: string; title: string; sub: string;
    rows: Array<{ t: string; d: string; features: string[] }>;
  };
  beta: {
    badge: string; title: string; body: string;
    cta_download: string; cta_issues: string;
  };
  reqs: {
    eyebrow: string; title: string; sub: string;
    head: { os: string; ver: string; notes: string };
    rows: Array<{ os: string; icon: OsIcon; ver: string; notes: string }>;
    foot: string;
  };
  download: {
    eyebrow: string; title: string; sub: string;
    cards: Array<{ os: string; icon: OsIcon; arch: string; desc: string; file: string }>;
    docs: string;
  };
  roadmap: {
    eyebrow: string; title: string; sub: string;
    near_h: string; mid_h: string;
    near: string[]; mid: string[];
  };
  faq: {
    eyebrow: string; title: string;
    items: Array<{ q: string; a: string }>;
  };
  finalcta: { title: string; sub: string; cta_dl: string; cta_gh: string };
  footer: {
    tagline: string;
    product_h: string; community_h: string; docs_h: string;
    product: Array<[string, string]>;
    community: Array<[string, string]>;
    docs: Array<[string, string]>;
    copy: string; version: string;
  };
  a11y: {
    langSwitcher: string;
    shots: string[];
  };
}

export const DICT: Record<Lang, Dict> = {
  en: {
    nav: { features: "Features", screenshots: "Screenshots", install: "Install", roadmap: "Roadmap", faq: "FAQ" },
    cta: { download: "Download", github: "GitHub", issues: "Report issue", getStarted: "Get started" },
    hero: {
      pill_beta: "Public beta",
      pill_free: "Free during beta",
      h1_pre: "Multi-stream broadcasting,",
      h1_grad: "on your machine",
      lede: "Flumixa Media Server ingests RTMP from any encoder, mixes video and audio across cameras, records to disk, runs scheduled broadcasts, and streams to YouTube, Twitch and Kick at the same time. A desktop app for macOS, Windows and Linux — no cloud, no subscription.",
      cta_primary: "Download free",
      cta_secondary: "View on GitHub",
      meta_platforms: "macOS · Windows · Linux",
      meta_size: "~150 MB",
      meta_lang: "EN / RU interface",
    },
    features: {
      eyebrow: "What it does",
      title: "A full broadcast pipeline in one app",
      sub: "Six capabilities that usually take three separate tools — running locally on your laptop or studio machine.",
      items: [
        { icon: "radio-tower", t: "Multiple inputs", d: "Take RTMP from OBS, hardware encoders or a phone. Loop local media files. Add as many sources as your machine can handle." },
        { icon: "sliders", t: "Video & audio mixer", d: "Pair the picture from one source with the sound from another. A delay slider lines audio back up with the image. No external mixer needed." },
        { icon: "circle-dot", t: "One-click recording", d: "Save any source or the finished mix to MP4, in a folder you choose. Full broadcast quality, no re-encoding." },
        { icon: "calendar-clock", t: "Scheduler", d: "Set up a one-off or weekly recording and broadcast. Configure it once and it starts on its own." },
        { icon: "split", t: "Many destinations at once", d: "One stream goes to YouTube, Twitch, Kick, Restream and any other RTMP address simultaneously, from a single machine." },
        { icon: "wifi", t: "Preview over your network", d: "Flip one switch and the app serves a low-latency HLS feed across your LAN. Scan the QR code to monitor the show from a phone or tablet." },
      ],
    },
    quickstart: {
      eyebrow: "Quick start",
      title: "On air in four steps",
      sub: "From a fresh install to broadcasting on YouTube in under five minutes.",
      steps: [
        { t: "Add a source", d: "Open Sources and click Add source: give it a name and pick the type — RTMP ingest or a local file." },
        { t: "Point your encoder at it", d: "Copy the publish URL into the OBS stream settings. The source shows up in about three seconds." },
        { t: "Add a destination", d: "Destinations → Add destination: pick YouTube, Twitch or Kick and paste the stream key." },
        { t: "Press Go live", d: "One button in the top bar, and the stream goes out to every destination at once." },
      ],
    },
    shots: {
      eyebrow: "In the app",
      title: "An interface for operators, not for screenshots",
      sub: "Dense, technical, quick. Every value in plain sight, no chains of nested dialogs.",
      rows: [
        { t: "Sources and live preview", d: "Every input on one screen: RTMP ingests, USB cameras, screen captures, media files. Click a source and its preview comes up right away.", features: ["FPS, bitrate and dropped-frame counters for each source", "Swap audio and video on the fly, without restarting the stream", "Drag to reorder, right-click for advanced settings"] },
        { t: "Broadcasting to several destinations", d: "Add YouTube, Twitch, Kick, Restream or any custom RTMP address. Each one has its own connection status, bitrate and time on air — and the stream goes to all of them at once.", features: ["Separate connection status per destination", "Automatic reconnects with increasing back-off", "Stream key checked before you go live"] },
        { t: "Recordings and schedule", d: "Record any source or the mix to disk with one button. Jobs can be one-off or weekly, and you choose the output folder.", features: ["Plain MP4 — no re-encoding", "Broadcast quality kept intact", "If the app crashes, the unfinished file still plays"] },
      ],
    },
    beta: {
      badge: "Public beta",
      title: "Free during beta. And honest about what already works.",
      body: "The core pipeline — ingest, mix, record, schedule, broadcast — works end to end. It also has rough edges, the occasional crash and breaking changes between versions. If something goes wrong, attach the log and open an issue: we reply within a few days.",
      cta_download: "Download",
      cta_issues: "Report a bug",
    },
    reqs: {
      eyebrow: "Requirements",
      title: "Runs on what you already have",
      sub: "The installer is small and memory use is modest: around 512 MB when idle and about 1 GB while on air.",
      head: { os: "Platform", ver: "Version", notes: "Notes" },
      rows: [
        { os: "macOS", icon: "apple", ver: "11 Big Sur+", notes: "Apple Silicon (arm64) only for now. The Intel build is coming back in an upcoming release." },
        { os: "Windows", icon: "windows", ver: "10 / 11", notes: "x64 only. Run the .exe; if SmartScreen warns you, choose “Run anyway”." },
        { os: "Linux", icon: "linux", ver: "glibc 2.31+", notes: "Debian 11+, Ubuntu 20.04+, Fedora 33+, RHEL 9+. Needs the libwebkit2gtk-4.1 package." },
      ],
      foot: "The app takes about 150 MB on disk · leave room to spare for your recordings.",
    },
    download: {
      eyebrow: "Install",
      title: "Pick your platform",
      sub: "The latest release lives on GitHub, along with the detailed install guide.",
      cards: [
        { os: "macOS", icon: "apple", arch: "arm64 · Apple Silicon", desc: "Tar archive. Clear the quarantine flag once, drag the app to /Applications and launch it.", file: "FlumixaMediaServer-macos-arm64.tar.gz" },
        { os: "Windows", icon: "windows", arch: "x64 · 10 / 11", desc: "Zip archive. Extract it anywhere and run FlumixaMediaServer.exe, allowing it through SmartScreen.", file: "FlumixaMediaServer-windows-amd64.zip" },
        { os: "Linux", icon: "linux", arch: "amd64 · webkit2gtk-4.1", desc: "Tar archive. Install libwebkit2gtk-4.1-0, unpack the archive and run the binary.", file: "FlumixaMediaServer-linux-amd64.tar.gz" },
      ],
      docs: "Full install guide on GitHub →",
    },
    roadmap: {
      eyebrow: "Roadmap",
      title: "What comes next",
      sub: "Early adopters decide the order of work. Need something specific? Open a feature request.",
      near_h: "Near-term",
      mid_h: "Mid-term",
      near: [
        "Signed and notarized macOS build — no more clearing quarantine by hand",
        "Universal macOS build for Intel and Apple Silicon",
        "NSIS installer for Windows with a Start Menu entry",
        "Update notifications inside the app",
      ],
      mid: [
        "Cloud relay (paid tier)",
        "Audio-only mode for podcasts",
        "Stream key check before you go live",
        "Automatic VOD upload after a recording",
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Common questions",
      items: [
        { q: "Is it really free?", a: "During the public beta — yes, completely, with no limits. A paid tier will appear later, but mixing, broadcasting and recording stay free. Under consideration for the paid tier: cloud relay, advanced scheduling, encoding presets and a monitoring dashboard." },
        { q: "How is this different from OBS?", a: "OBS is a software video switcher: it builds the picture out of scenes on one machine. Flumixa Media Server is a media server: it takes RTMP from external encoders (OBS included), mixes it, records it, runs it on a schedule and sends the stream to several destinations. OBS builds the scene; FMS runs the whole chain." },
        { q: "Why does macOS say the app is damaged?", a: "It isn’t — the build simply hasn’t been notarized by Apple yet, so macOS quarantines it like any unsigned file from the internet. Run <code>xattr -dr com.apple.quarantine \"/Applications/Flumixa Media Server.app\"</code> once and the app opens normally. Signing is near the top of the roadmap." },
        { q: "Where are recordings saved?", a: "In the folder you pick under Recordings → Change folder; by default that’s your system Videos folder. Files are written as plain MP4 without re-encoding, so the output bitrate matches the source." },
        { q: "How many destinations can I broadcast to at once?", a: "There is no hard limit — your upload channel sets the ceiling, because every destination receives a full copy of the stream. A 6 Mbps broadcast to four places needs roughly 24 Mbps of upload." },
        { q: "Where do I report bugs and request features?", a: "In GitHub issues. Include your operating system and its version, the FMS version (see About), the steps to reproduce, and attach <code>app.log</code> — the install guide says where to find it. We reply within a few days." },
      ],
    },
    finalcta: {
      title: "Try it today.",
      sub: "No account, no signup, no telemetry. Download it, run it, go on air.",
      cta_dl: "Download free",
      cta_gh: "Star on GitHub",
    },
    footer: {
      tagline: "A free app for macOS, Windows and Linux: broadcast to several destinations at once.",
      product_h: "Product",
      community_h: "Community",
      docs_h: "Docs",
      product: [["Features", "#features"], ["Screenshots", "#screenshots"], ["Roadmap", "#roadmap"], ["Download", "#install"]],
      community: [["GitHub", "https://github.com/flumixa/fms"], ["Issues", "https://github.com/flumixa/fms/issues"], ["Releases", "https://github.com/flumixa/fms/releases"]],
      docs: [["Install guide", "https://github.com/flumixa/fms#installation"], ["Quick start", "https://github.com/flumixa/fms#quick-start"], ["FAQ", "#faq"]],
      copy: "© 2026 Alexander Sharapov. All rights reserved.",
      version: "Public beta · v0.1",
    },
    a11y: {
      langSwitcher: "Interface language",
      shots: [
        "Flumixa Media Server interface: the source list with a live preview, FPS and bitrate counters",
        "Flumixa Media Server interface: destinations for YouTube, Twitch and Kick with per-connection status",
        "Flumixa Media Server interface: the recordings list and the broadcast schedule",
      ],
    },
  },

  ru: {
    nav: { features: "Возможности", screenshots: "Скриншоты", install: "Установка", roadmap: "Дорожная карта", faq: "Вопросы" },
    cta: { download: "Скачать", github: "GitHub", issues: "Сообщить об ошибке", getStarted: "Начать" },
    hero: {
      pill_beta: "Публичная бета",
      pill_free: "Бесплатно во время беты",
      h1_pre: "Мультистриминг",
      h1_grad: "на вашем компьютере",
      lede: "Flumixa Media Server принимает RTMP с любого энкодера, сводит видео и звук с разных камер, пишет эфир на диск, запускает трансляции по расписанию и вещает на YouTube, Twitch и Kick одновременно. Приложение для macOS, Windows и Linux — без облака и без подписки.",
      cta_primary: "Скачать бесплатно",
      cta_secondary: "Открыть на GitHub",
      meta_platforms: "macOS · Windows · Linux",
      meta_size: "~150 МБ",
      meta_lang: "Интерфейс EN / RU",
    },
    features: {
      eyebrow: "Что умеет",
      title: "Весь тракт вещания в одном приложении",
      sub: "Шесть функций, ради которых обычно приходится держать три отдельные программы. Всё работает локально — на ноутбуке или студийном компьютере.",
      items: [
        { icon: "radio-tower", t: "Несколько источников", d: "Принимайте RTMP из OBS, аппаратных энкодеров или с телефона. Проигрывайте локальные файлы по кругу. Источников столько, сколько потянет компьютер." },
        { icon: "sliders", t: "Микшер видео и звука", d: "Берите картинку с одного источника, а звук — с другого. Регулятор задержки выравнивает звук с изображением. Внешний микшер не понадобится." },
        { icon: "circle-dot", t: "Запись в один клик", d: "Сохраняйте любой источник или готовый микс в MP4 — в ту папку, которую выберете сами. Качество эфирное, без повторного кодирования." },
        { icon: "calendar-clock", t: "Планировщик", d: "Настройте разовую или еженедельную запись и трансляцию. Один раз задали расписание — дальше запускается само." },
        { icon: "split", t: "Несколько площадок сразу", d: "Один поток уходит на YouTube, Twitch, Kick, Restream и любой другой RTMP-адрес одновременно — с одного компьютера." },
        { icon: "wifi", t: "Просмотр по локальной сети", d: "Включите один переключатель — и приложение раздаёт HLS с минимальной задержкой по вашей сети. Отсканируйте QR-код, чтобы следить за эфиром с телефона или планшета." },
      ],
    },
    quickstart: {
      eyebrow: "Быстрый старт",
      title: "В эфире за четыре шага",
      sub: "От установки до трансляции на YouTube — меньше пяти минут.",
      steps: [
        { t: "Добавьте источник", d: "Откройте раздел Sources и нажмите Add source: задайте имя и выберите тип — приём RTMP или локальный файл." },
        { t: "Направьте на него энкодер", d: "Скопируйте адрес публикации в настройки трансляции OBS. Источник появится в списке примерно через три секунды." },
        { t: "Добавьте площадку", d: "Destinations → Add destination: выберите YouTube, Twitch или Kick и вставьте ключ трансляции." },
        { t: "Нажмите Go live", d: "Одна кнопка в верхней панели — и поток уходит на все площадки сразу." },
      ],
    },
    shots: {
      eyebrow: "В приложении",
      title: "Интерфейс для тех, кто ведёт эфир",
      sub: "Плотно, технично, быстро. Все значения на виду, без цепочек вложенных окон.",
      rows: [
        { t: "Источники и превью в реальном времени", d: "Все входы на одном экране: приём RTMP, USB-камеры, захват экрана, медиафайлы. Нажмите на источник — и сразу увидите его превью.", features: ["Счётчики FPS, битрейта и потерянных кадров по каждому источнику", "Смена звука и видео на лету, без перезапуска эфира", "Порядок меняется перетаскиванием, правая кнопка открывает расширенные настройки"] },
        { t: "Вещание на несколько площадок", d: "Добавьте YouTube, Twitch, Kick, Restream или произвольный RTMP-адрес. У каждой площадки свой статус соединения, битрейт и время в эфире, а поток уходит на все сразу.", features: ["Отдельный статус соединения по каждой площадке", "Автоматическое переподключение с нарастающими паузами", "Проверка ключа трансляции до выхода в эфир"] },
        { t: "Записи и расписание", d: "Пишите любой источник или готовый микс на диск одной кнопкой. Задания бывают разовые и еженедельные, папку для файлов выбираете сами.", features: ["Обычный MP4 — без повторного кодирования", "Эфирное качество сохраняется полностью", "Если приложение аварийно закроется, недописанный файл всё равно откроется"] },
      ],
    },
    beta: {
      badge: "Публичная бета",
      title: "Бесплатно во время беты. И честно о том, что уже работает.",
      body: "Основной тракт — приём, сведение, запись, расписание, вещание — работает от начала до конца. При этом остаются шероховатости, редкие вылеты и несовместимые изменения между версиями. Если что-то сломалось, приложите лог и заведите issue: отвечаем в течение нескольких дней.",
      cta_download: "Скачать",
      cta_issues: "Сообщить об ошибке",
    },
    reqs: {
      eyebrow: "Требования",
      title: "Работает на том, что у вас уже есть",
      sub: "Установщик небольшой, расход памяти умеренный: около 512 МБ в простое и порядка 1 ГБ во время эфира.",
      head: { os: "Платформа", ver: "Версия", notes: "Примечания" },
      rows: [
        { os: "macOS", icon: "apple", ver: "11 Big Sur+", notes: "Пока только Apple Silicon (arm64). Сборка для Intel вернётся в одном из ближайших релизов." },
        { os: "Windows", icon: "windows", ver: "10 / 11", notes: "Только x64. Запустите .exe; если SmartScreen предупредит — нажмите «Выполнить в любом случае»." },
        { os: "Linux", icon: "linux", ver: "glibc 2.31+", notes: "Debian 11+, Ubuntu 20.04+, Fedora 33+, RHEL 9+. Нужен пакет libwebkit2gtk-4.1." },
      ],
      foot: "На диске приложение занимает около 150 МБ · место под записи оставьте с запасом.",
    },
    download: {
      eyebrow: "Установка",
      title: "Выберите платформу",
      sub: "Свежий релиз лежит на GitHub, там же подробная инструкция по установке.",
      cards: [
        { os: "macOS", icon: "apple", arch: "arm64 · Apple Silicon", desc: "Архив tar. Один раз снимите карантин, перетащите приложение в /Applications и запускайте.", file: "FlumixaMediaServer-macos-arm64.tar.gz" },
        { os: "Windows", icon: "windows", arch: "x64 · 10 / 11", desc: "Архив zip. Распакуйте в любую папку и запустите FlumixaMediaServer.exe, разрешив запуск в SmartScreen.", file: "FlumixaMediaServer-windows-amd64.zip" },
        { os: "Linux", icon: "linux", arch: "amd64 · webkit2gtk-4.1", desc: "Архив tar. Установите libwebkit2gtk-4.1-0, распакуйте архив и запустите исполняемый файл.", file: "FlumixaMediaServer-linux-amd64.tar.gz" },
      ],
      docs: "Полная инструкция по установке на GitHub →",
    },
    roadmap: {
      eyebrow: "Дорожная карта",
      title: "Что будет дальше",
      sub: "Порядок работ определяют первые пользователи. Нужна конкретная функция — заведите feature request.",
      near_h: "Ближайшие планы",
      mid_h: "Среднесрочные планы",
      near: [
        "Подпись и нотаризация сборки для macOS — снимать карантин вручную больше не придётся",
        "Универсальная сборка macOS для Intel и Apple Silicon",
        "Установщик NSIS для Windows с ярлыком в меню «Пуск»",
        "Уведомления об обновлениях прямо в приложении",
      ],
      mid: [
        "Облачный ретранслятор (платный тариф)",
        "Режим «только звук» для подкастов",
        "Проверка ключа трансляции до выхода в эфир",
        "Автоматическая выгрузка записи после эфира",
      ],
    },
    faq: {
      eyebrow: "Вопросы и ответы",
      title: "Частые вопросы",
      items: [
        { q: "Это действительно бесплатно?", a: "Во время публичной беты — да, полностью и без ограничений. Позже появится платный тариф, но сведение, вещание и запись останутся бесплатными. В платную часть рассматриваем облачный ретранслятор, расширенное расписание, пресеты кодирования и панель мониторинга." },
        { q: "Чем это отличается от OBS?", a: "OBS — программный видеомикшер: он собирает картинку из сцен на одном компьютере. Flumixa Media Server — медиасервер: принимает RTMP от внешних энкодеров (в том числе от самого OBS), сводит, пишет, запускает по расписанию и раздаёт поток на несколько площадок. OBS собирает сцену, FMS ведёт весь тракт." },
        { q: "Почему macOS пишет, что приложение повреждено?", a: "Оно не повреждено — сборка просто ещё не заверена Apple, поэтому macOS отправляет её в карантин, как и любой неподписанный файл из интернета. Выполните один раз <code>xattr -dr com.apple.quarantine \"/Applications/Flumixa Media Server.app\"</code>, и приложение будет открываться как обычно. Подпись — в ближайших планах." },
        { q: "Куда сохраняются записи?", a: "В папку, которую вы выбираете в разделе Recordings → Change folder; по умолчанию это системная папка «Видео». Файлы пишутся в обычный MP4 без повторного кодирования, поэтому битрейт на выходе совпадает с исходным." },
        { q: "На сколько площадок можно вещать одновременно?", a: "Жёсткого ограничения нет — предел задаёт ваш исходящий канал, потому что каждая площадка получает полную копию потока. Например, эфир на 6 Мбит/с в четыре места потребует около 24 Мбит/с отдачи." },
        { q: "Куда писать об ошибках и пожеланиях?", a: "В issues на GitHub. Укажите операционную систему и её версию, версию FMS (раздел About), шаги для воспроизведения и приложите <code>app.log</code> — путь к нему есть в инструкции по установке. Отвечаем в течение нескольких дней." },
      ],
    },
    finalcta: {
      title: "Попробуйте прямо сегодня.",
      sub: "Без аккаунта, без регистрации, без телеметрии. Скачайте, запустите и выходите в эфир.",
      cta_dl: "Скачать бесплатно",
      cta_gh: "Поставить звезду на GitHub",
    },
    footer: {
      tagline: "Бесплатное приложение для macOS, Windows и Linux: одновременное вещание на несколько площадок.",
      product_h: "Продукт",
      community_h: "Сообщество",
      docs_h: "Документация",
      product: [["Возможности", "#features"], ["Скриншоты", "#screenshots"], ["Дорожная карта", "#roadmap"], ["Скачать", "#install"]],
      community: [["GitHub", "https://github.com/flumixa/fms"], ["Issues", "https://github.com/flumixa/fms/issues"], ["Releases", "https://github.com/flumixa/fms/releases"]],
      docs: [["Установка", "https://github.com/flumixa/fms#installation"], ["Быстрый старт", "https://github.com/flumixa/fms#quick-start"], ["Вопросы и ответы", "#faq"]],
      copy: "© 2026 Александр Шарапов. Все права защищены.",
      version: "Публичная бета · v0.1",
    },
    a11y: {
      langSwitcher: "Язык интерфейса",
      shots: [
        "Интерфейс Flumixa Media Server: список источников с превью эфира, счётчиками FPS и битрейта",
        "Интерфейс Flumixa Media Server: площадки вещания YouTube, Twitch и Kick со статусом каждого соединения",
        "Интерфейс Flumixa Media Server: список записей и расписание трансляций",
      ],
    },
  },
};
