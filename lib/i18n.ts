import { BETA_TAG } from "./release";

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
    meta_platforms: string; meta_release: string; meta_lang: string;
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
    cards: Array<{ os: string; icon: OsIcon; arch: string; desc: string }>;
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
    nav: { features: "Features", screenshots: "Interface", install: "Install", roadmap: "Roadmap", faq: "FAQ" },
    cta: { download: "Download", github: "GitHub", issues: "Report an issue", getStarted: "Get started" },
    hero: {
      pill_beta: "Public beta",
      pill_free: "Free during beta",
      h1_pre: "Multistreaming",
      h1_grad: "from your computer",
      lede: "Stream simultaneously to YouTube, Twitch, Kick, and other platforms that support RTMP. Flumixa Media Server accepts streams from any encoder, mixes video and audio from different cameras, records locally, and runs scheduled broadcasts. No cloud service or subscription required.",
      cta_primary: "Download free",
      cta_secondary: "View on GitHub",
      meta_platforms: "macOS · Windows · Linux",
      meta_release: BETA_TAG,
      meta_lang: "English and Russian interface",
    },
    features: {
      eyebrow: "What it does",
      title: "A full broadcast pipeline in one app",
      sub: "These six features usually take three separate tools. Flumixa runs them all locally on your laptop or studio computer.",
      items: [
        { icon: "radio-tower", t: "Multiple inputs", d: "Receive RTMP streams from OBS, a hardware encoder, or a phone. Play local media files on a loop. Add as many sources as your computer can handle." },
        { icon: "sliders", t: "Video and audio mixer", d: "Pair video from one source with audio from another. Use the delay slider to keep them in sync without an external mixer." },
        { icon: "circle-dot", t: "One-click recording", d: "Record any source or the final mix as an MP4 file in the folder of your choice. Flumixa preserves the original quality without re-encoding." },
        { icon: "calendar-clock", t: "Scheduler", d: "Schedule a recording or broadcast to run once or repeat weekly. Flumixa starts it automatically at the time you set." },
        { icon: "split", t: "Multiple destinations", d: "Stream to YouTube, Twitch, Kick, and Restream simultaneously from one computer. You can also add any other RTMP destination." },
        { icon: "wifi", t: "Local network preview", d: "Enable low-latency HLS streaming on your local network. Scan the QR code to watch the broadcast on a phone or tablet." },
      ],
    },
    quickstart: {
      eyebrow: "Quick start",
      title: "On air in four steps",
      sub: "Go from a fresh install to your first YouTube broadcast with OBS in under five minutes.",
      steps: [
        { t: "Add a source", d: "Open Sources and click Add source. Name your source and select RTMP ingest." },
        { t: "Set up OBS", d: "In OBS, paste the publish URL from Flumixa into your stream settings and start streaming. The video should appear in Flumixa in about three seconds." },
        { t: "Add a destination", d: "Open Destinations and click Add destination. Select YouTube, Twitch, or Kick, or enter the RTMP URL of another platform. Then paste your stream key." },
        { t: "Go live", d: "Click Go live in the top bar of Flumixa to start streaming to all selected destinations at once." },
      ],
    },
    shots: {
      eyebrow: "In the app",
      title: "Managing your broadcast",
      sub: "These illustrations show the main sections of the app. The interface varies by platform.",
      rows: [
        { t: "Sources and live preview", d: "Use OBS or another encoder to stream camera video, screen captures, or audio over RTMP. You can also add local media files as separate sources.", features: ["Track frame rate, bitrate, and dropped frames for each source", "Switch audio and video sources without interrupting the broadcast", "Drag sources to reorder them and right-click for advanced settings"] },
        { t: "Streaming to multiple destinations", d: "Monitor your streams to YouTube, Twitch, Kick, and Restream on one screen. To add another platform, enter its RTMP URL.", features: ["Connection status for each destination", "Bitrate and time on air for each stream", "Automatic reconnection with longer intervals between attempts"] },
        { t: "Recordings and scheduling", d: "Choose a folder and record any source or the final mix with one click. You can also schedule a recording to run once or repeat weekly.", features: ["MP4 files saved without re-encoding", "Original video and audio quality", "Recordings remain playable even if the app crashes"] },
      ],
    },
    beta: {
      badge: "Public beta",
      title: "All features are free during the beta",
      body: "You can already receive streams, mix video and audio, record locally, and schedule broadcasts. The beta may crash occasionally, and updates may introduce breaking changes. If something goes wrong, open an issue on GitHub and attach the log file. We reply within a few days.",
      cta_download: "Download",
      cta_issues: "Report a bug",
    },
    reqs: {
      eyebrow: "Compatibility",
      title: "System requirements",
      sub: "Each platform has its own native build. Choose the archive for your operating system and processor.",
      head: { os: "Platform", ver: "Version", notes: "Notes" },
      rows: [
        { os: "macOS", icon: "apple", ver: "macOS 15", notes: "Apple silicon only. We build the app on macOS 15 and haven’t tested it on earlier versions." },
        { os: "Windows", icon: "windows", ver: "Windows 10 and 11", notes: "x64 only. The archive includes the .NET runtime." },
        { os: "Linux", icon: "linux", ver: "Debian 13", notes: "Requires x64, GTK 4, and GStreamer. We build the app on Debian 13 and haven’t tested this beta on other distributions." },
      ],
      foot: "The size of the app varies by build. Leave enough disk space for your recordings.",
    },
    download: {
      eyebrow: "Install",
      title: "Pick your platform",
      sub: `Download ${BETA_TAG} directly from GitHub. Follow the steps below for your platform.`,
      cards: [
        { os: "macOS", icon: "apple", arch: "Apple silicon · arm64", desc: "Extract the .tar.gz archive, move the app to the Applications folder, and open it." },
        { os: "Windows", icon: "windows", arch: "x64", desc: "Extract the entire ZIP archive into one folder and run FlumixaMediaServer.exe from that folder." },
        { os: "Linux", icon: "linux", arch: "x64 · amd64", desc: "Install GTK 4 and GStreamer. Extract the .tar.gz archive into its own folder and run the executable. Keep the sidecar folder next to the executable." },
      ],
      docs: "Beta release notes on GitHub →",
    },
    roadmap: {
      eyebrow: "Roadmap",
      title: "What comes next",
      sub: "Feedback from early users helps us set priorities. Have a feature in mind? Open an issue on GitHub.",
      near_h: "Coming up",
      mid_h: "Further ahead",
      near: [
        "Signed and notarized macOS build",
        "Universal macOS build for Intel and Apple silicon",
        "NSIS installer for Windows with a Start menu shortcut",
        "Update notifications inside the app",
      ],
      mid: [
        "Cloud relay (paid tier)",
        "Audio-only mode for podcasts",
        "Stream key check before you go live",
        "Automatic upload of recordings after each broadcast",
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Common questions",
      items: [
        { q: "Is it really free?", a: "Yes. All features are free during the public beta, with no limits. We’ll introduce a paid plan later, but mixing, streaming, and recording will remain free. We’re considering cloud relay, advanced scheduling, encoding presets, and a monitoring dashboard for the paid plan." },
        { q: "How does Flumixa differ from OBS?", a: "In OBS, you combine sources into scenes and switch between them. Flumixa Media Server receives RTMP streams from OBS and other encoders, mixes video and audio, records the broadcast, and streams to multiple destinations at once. You can also schedule recordings and broadcasts." },
        { q: "Why might macOS block the beta?", a: "Apple hasn’t notarized the beta yet. Download the archive from the official GitHub release page. If the app won’t open, send us the exact warning message and your macOS version." },
        { q: "Where are recordings saved?", a: "By default, Flumixa saves recordings in your system’s Videos folder. To choose another folder, open Recordings and click Change folder. Flumixa saves MP4 files without re-encoding, so the recording has the same bitrate as the source." },
        { q: "How many destinations can I stream to at once?", a: "Flumixa doesn’t limit the number of destinations. Each one receives a full copy of the stream, so the total depends on your upload speed. For example, sending a 6 Mbps stream to four destinations requires about 24 Mbps of upload bandwidth." },
        { q: "How do I report a bug or request a feature?", a: "Open an issue on GitHub. For bugs, include the steps to reproduce the problem, your operating system and its version, and your Flumixa version (see About). Attach <code>app.log</code> if available. We reply within a few days." },
      ],
    },
    finalcta: {
      title: "Try Flumixa",
      sub: "The app requires no account and collects no telemetry. Download it, launch it, and go live.",
      cta_dl: "Download free",
      cta_gh: "Star on GitHub",
    },
    footer: {
      tagline: "Stream to multiple platforms at once from macOS, Windows, or Linux.",
      product_h: "Product",
      community_h: "Community",
      docs_h: "Docs",
      product: [["Features", "#features"], ["Interface", "#screenshots"], ["Roadmap", "#roadmap"], ["Download", "#install"]],
      community: [["GitHub", "https://github.com/flumixa/fms"], ["Issues", "https://github.com/flumixa/fms/issues"], ["Releases", "https://github.com/flumixa/fms/releases"]],
      docs: [["Install guide", "#install"], ["Quick start", "#quickstart"], ["FAQ", "#faq"]],
      copy: "© 2026 Alexander Sharapov. All rights reserved.",
      version: `Public beta · ${BETA_TAG}`,
    },
    a11y: {
      langSwitcher: "Site language",
      shots: [
        "Flumixa Media Server sources with a live preview, frame rate, and bitrate",
        "Flumixa Media Server is streaming to YouTube and Twitch and reconnecting to Kick. Use Add destination to stream to other platforms via RTMP.",
        "Flumixa Media Server recordings, output folder, and available disk space",
      ],
    },
  },

  ru: {
    nav: { features: "Возможности", screenshots: "Интерфейс", install: "Установка", roadmap: "Планы", faq: "Вопросы" },
    cta: { download: "Скачать", github: "GitHub", issues: "Сообщить об ошибке", getStarted: "Начать" },
    hero: {
      pill_beta: "Открытая бета",
      pill_free: "Бесплатно",
      h1_pre: "Мультистриминг",
      h1_grad: "на вашем компьютере",
      lede: "Ведите эфир одновременно на YouTube, Twitch, Kick и других платформах с поддержкой RTMP. Flumixa Media Server принимает потоки от любого энкодера, сводит видео и звук с разных камер, записывает эфир и запускает трансляции по расписанию. Облачный сервис и подписка не нужны.",
      cta_primary: "Скачать бесплатно",
      cta_secondary: "Открыть на GitHub",
      meta_platforms: "macOS · Windows · Linux",
      meta_release: BETA_TAG,
      meta_lang: "Интерфейс на русском и английском",
    },
    features: {
      eyebrow: "Возможности",
      title: "Всё для эфира в одном приложении",
      sub: "Flumixa объединяет шесть функций, для которых обычно нужны три программы. Всё работает локально на ноутбуке или студийном компьютере.",
      items: [
        { icon: "radio-tower", t: "Несколько источников", d: "Принимайте RTMP-потоки из OBS, с аппаратного энкодера или телефона. Воспроизводите локальные файлы по кругу. Число источников зависит от мощности компьютера." },
        { icon: "sliders", t: "Микшер видео и звука", d: "Возьмите видео из одного источника, а звук — из другого. Настройте задержку, чтобы синхронизировать звук с изображением. Внешний микшер не понадобится." },
        { icon: "circle-dot", t: "Запись в один клик", d: "Выберите папку для записей. Flumixa сохранит поток с любого источника или готовый микс в формате MP4 без повторного кодирования." },
        { icon: "calendar-clock", t: "Планировщик", d: "Задайте время и выберите, как часто запускать запись или трансляцию. Flumixa запустит её автоматически — один раз или каждую неделю." },
        { icon: "split", t: "Несколько площадок сразу", d: "Вещайте на YouTube, Twitch, Kick и Restream одновременно с одного компьютера. Можно добавить и другие площадки, указав их RTMP-адреса." },
        { icon: "wifi", t: "Просмотр по локальной сети", d: "Включите HLS-трансляцию с низкой задержкой в локальной сети. Отсканируйте QR-код, чтобы следить за эфиром с телефона или планшета." },
      ],
    },
    quickstart: {
      eyebrow: "Быстрый старт",
      title: "В эфире за четыре шага",
      sub: "От установки до первой трансляции на YouTube через OBS — меньше пяти минут.",
      steps: [
        { t: "Добавьте источник", d: "В разделе «Sources» нажмите «Add source». Укажите имя источника и выберите приём потока по RTMP." },
        { t: "Настройте OBS", d: "В настройках OBS укажите адрес публикации из Flumixa и запустите трансляцию. Примерно через три секунды в окне Flumixa появится видео." },
        { t: "Добавьте площадку", d: "В разделе «Destinations» нажмите «Add destination». Выберите YouTube, Twitch или Kick либо укажите RTMP-адрес другой площадки. Затем вставьте ключ трансляции." },
        { t: "Выйдите в эфир", d: "На верхней панели Flumixa нажмите «Go live». Трансляция начнётся на всех выбранных площадках одновременно." },
      ],
    },
    shots: {
      eyebrow: "В приложении",
      title: "Как управлять эфиром",
      sub: "На эскизах показаны основные разделы приложения. Внешний вид интерфейса зависит от платформы.",
      rows: [
        { t: "Источники и предпросмотр", d: "Передавайте видео с камеры, изображение с экрана или звук по RTMP через OBS или другой энкодер. Локальные медиафайлы можно добавлять как отдельные источники.", features: ["Частота кадров, битрейт и число пропущенных кадров для каждого источника", "Смена источников видео и звука без остановки эфира", "Сортировка перетаскиванием и дополнительные настройки в контекстном меню"] },
        { t: "Вещание на несколько площадок", d: "На одном экране видно, как идёт эфир на YouTube, Twitch, Kick и Restream. Чтобы добавить другую площадку, укажите её RTMP-адрес.", features: ["Статус подключения к каждой площадке", "Битрейт и время в эфире для каждого потока", "Автоматическое переподключение с постепенным увеличением пауз между попытками"] },
        { t: "Записи и расписание", d: "Запускайте запись в один клик или по расписанию. Выберите папку для файлов и укажите, когда записать эфир. Для регулярных трансляций можно настроить еженедельный повтор.", features: ["Файлы MP4 без повторного кодирования", "Исходное качество видео и звука", "Запись можно воспроизвести даже после сбоя приложения"] },
      ],
    },
    beta: {
      badge: "Открытая бета",
      title: "Все функции бесплатны на время тестирования",
      body: "Уже можно принимать потоки, сводить видео и звук, записывать эфир и запускать трансляции по расписанию. В бета-версии возможны сбои, а новые версии могут быть несовместимы с предыдущими. Если что-то пошло не так, опишите проблему в разделе Issues на GitHub и приложите файл журнала. Мы отвечаем в течение нескольких дней.",
      cta_download: "Скачать",
      cta_issues: "Сообщить об ошибке",
    },
    reqs: {
      eyebrow: "Совместимость",
      title: "Системные требования",
      sub: "Для каждой платформы есть нативная сборка. Выберите архив для своей операционной системы и процессора.",
      head: { os: "Платформа", ver: "Версия", notes: "Примечания" },
      rows: [
        { os: "macOS", icon: "apple", ver: "macOS 15", notes: "Только для Mac с чипом Apple. Приложение собрано на macOS 15. Работу на более ранних версиях мы не проверяли." },
        { os: "Windows", icon: "windows", ver: "Windows 10 и 11", notes: "Только для x64. Среда выполнения .NET входит в архив." },
        { os: "Linux", icon: "linux", ver: "Debian 13", notes: "Для x64. Требуются GTK 4 и GStreamer. Приложение собрано на Debian 13. В других дистрибутивах мы эту версию не проверяли." },
      ],
      foot: "Размер приложения зависит от сборки. Оставьте свободное место для записей.",
    },
    download: {
      eyebrow: "Установка",
      title: "Выберите платформу",
      sub: `Скачайте Flumixa ${BETA_TAG} с GitHub и следуйте инструкции для своей системы.`,
      cards: [
        { os: "macOS", icon: "apple", arch: "Apple silicon · arm64", desc: "Распакуйте архив .tar.gz, переместите приложение в папку «Программы» и откройте его." },
        { os: "Windows", icon: "windows", arch: "x64", desc: "Распакуйте всё содержимое ZIP-архива в одну папку и запустите из неё FlumixaMediaServer.exe." },
        { os: "Linux", icon: "linux", arch: "x64 · amd64", desc: "Установите GTK 4 и GStreamer. Распакуйте архив .tar.gz в отдельную папку и запустите исполняемый файл. Оставьте папку sidecar рядом с этим файлом." },
      ],
      docs: "Описание бета-версии на GitHub →",
    },
    roadmap: {
      eyebrow: "Планы развития",
      title: "Что будет дальше",
      sub: "Отзывы первых пользователей помогают нам расставлять приоритеты. Не хватает какой-то функции? Предложите её в разделе Issues на GitHub.",
      near_h: "Ближайшие планы",
      mid_h: "Среднесрочные планы",
      near: [
        "Подпись и нотаризация сборки для macOS",
        "Единая сборка для Mac с процессорами Intel и чипами Apple",
        "Установщик NSIS для Windows с ярлыком в меню «Пуск»",
        "Уведомления об обновлениях прямо в приложении",
      ],
      mid: [
        "Облачный ретранслятор (платный тариф)",
        "Режим «Только звук» для подкастов",
        "Проверка ключа трансляции до выхода в эфир",
        "Автоматическая выгрузка записи после эфира",
      ],
    },
    faq: {
      eyebrow: "FAQ",
      title: "Частые вопросы",
      items: [
        { q: "Это действительно бесплатно?", a: "Да, во время открытого бета-тестирования все функции доступны бесплатно и без ограничений. Позже появится платный тариф, но сведение, вещание и запись останутся бесплатными. В платный тариф могут войти облачный ретранслятор, расширенные настройки расписания, готовые профили кодирования и панель мониторинга." },
        { q: "Чем Flumixa отличается от OBS?", a: "В OBS вы собираете сцену из разных источников и переключаетесь между сценами. Flumixa Media Server принимает RTMP-потоки из OBS и других энкодеров, сводит видео и звук, записывает эфир и передаёт его на несколько площадок одновременно. Запись и трансляцию можно запускать по расписанию." },
        { q: "Почему macOS может заблокировать бета-версию?", a: "Бета-версия ещё не прошла нотаризацию Apple. Скачайте архив со страницы официального релиза на GitHub. Если приложение не открывается, пришлите точный текст предупреждения и укажите версию macOS." },
        { q: "Куда сохраняются записи?", a: "По умолчанию записи сохраняются в системную папку «Видео». Чтобы выбрать другую папку, откройте раздел «Recordings» и нажмите «Change folder». Приложение сохраняет файлы в формате MP4 без повторного кодирования, поэтому битрейт записи совпадает с битрейтом исходного потока." },
        { q: "На сколько площадок можно вещать одновременно?", a: "В приложении нет ограничения на число площадок. Каждая получает полную копию потока, поэтому всё зависит от скорости исходящего соединения. Например, для трансляции с битрейтом 6 Мбит/с на четыре площадки потребуется около 24 Мбит/с." },
        { q: "Как сообщить об ошибке или предложить новую функцию?", a: "Напишите нам в разделе Issues на GitHub. Если вы сообщаете об ошибке, опишите, как её воспроизвести. Укажите название и версию операционной системы, а также версию Flumixa из раздела «About». По возможности приложите файл <code>app.log</code>. Мы отвечаем в течение нескольких дней." },
      ],
    },
    finalcta: {
      title: "Попробуйте Flumixa",
      sub: "Приложение не требует регистрации и не собирает телеметрию. Скачайте его, запустите и выходите в эфир.",
      cta_dl: "Скачать бесплатно",
      cta_gh: "Поставить звезду на GitHub",
    },
    footer: {
      tagline: "Приложение для одновременной трансляции на несколько площадок. Работает на macOS, Windows и Linux.",
      product_h: "Продукт",
      community_h: "Сообщество",
      docs_h: "Документация",
      product: [["Возможности", "#features"], ["Интерфейс", "#screenshots"], ["Планы", "#roadmap"], ["Скачать", "#install"]],
      community: [["GitHub", "https://github.com/flumixa/fms"], ["Ошибки и предложения", "https://github.com/flumixa/fms/issues"], ["Релизы", "https://github.com/flumixa/fms/releases"]],
      docs: [["Установка", "#install"], ["Быстрый старт", "#quickstart"], ["Вопросы и ответы", "#faq"]],
      copy: "© 2026 Александр Шарапов. Все права защищены.",
      version: `Открытая бета · ${BETA_TAG}`,
    },
    a11y: {
      langSwitcher: "Язык сайта",
      shots: [
        "Список источников в Flumixa Media Server с окном предпросмотра, частотой кадров и битрейтом",
        "Эфир идёт на YouTube и Twitch, соединение с Kick восстанавливается. Кнопка «Add destination» позволяет добавить другие площадки по RTMP.",
        "Список записей в Flumixa Media Server, папка для сохранения и свободное место на диске",
      ],
    },
  },
};
