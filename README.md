# Набор скилов, плагинов и MCP для Claude Code

![Схема набора для Claude Code. Лучше пишет код: Ponytail, Superpowers, Matt Pocock Skills, Graphify, ECC. Делает готовые вещи: документы Word, Excel, PowerPoint и PDF, frontend-design, webapp-testing, mcp-builder, skill-creator. Получает доступ: Context7, Playwright, Filesystem, GitHub, DBHub, Tavily.](assets/overview.png)

12 плагинов ставятся несколькими командами. Репозиторий ничего не копирует: каждый плагин скачивается у своего автора.

## Быстрый старт

Отправьте Claude Code это сообщение:

> Установи набор из https://github.com/1Kotleta1/CLAUDE по инструкции в README и коротко объясни, что мне даёт каждый инструмент.

Или выполните команды сами:

```bash
claude plugin marketplace add https://github.com/1Kotleta1/CLAUDE.git
claude plugin install kit@kotleta
claude plugin install ecc@kotleta
claude plugin disable ecc@kotleta
```

Затем откройте новую сессию Claude Code. ECC устанавливается, но остаётся выключенным: [почему так](#почему-ecc-выключен).

**Что нужно на компьютере:** Git, [Node.js 24+](https://nodejs.org) для MCP-серверов и хуков, [uv](https://docs.astral.sh/uv/getting-started/installation/) для Graphify.

## Что внутри и зачем

### Как Claude пишет код

| Инструмент | Что делает | Реальная польза | Когда не поможет |
|---|---|---|---|
| **[Ponytail](https://github.com/DietrichGebert/ponytail)** ![](https://img.shields.io/github/stars/DietrichGebert/ponytail?style=flat&label=★) | Заставляет сначала искать готовое решение в проекте, а потом писать новое | **Высокая.** Меньше лишних классов, библиотек и абстракций. По тестам самого автора, кода меньше на 53% | Если вам нужна именно расширяемая архитектура на вырост |
| **[Superpowers](https://github.com/obra/superpowers)** ![](https://img.shields.io/github/stars/obra/superpowers?style=flat&label=★) | Ведёт по этапам: обсуждение, план, реализация, проверка | **Высокая** для больших функций и рефакторинга | На мелких правках: лишние вопросы и этапы |
| **[Matt Pocock Skills](https://github.com/mattpocock/skills)** ![](https://img.shields.io/github/stars/mattpocock/skills?style=flat&label=★) | 27 скилов: разбор требований, спецификации, TDD, поиск багов, ревью | **Высокая.** Хорошо вытаскивает из вас требования до начала работы | Часть скилов рассчитана на трекер задач и требует настройки в каждом проекте |
| **[Graphify](https://github.com/Graphify-Labs/graphify)** ![](https://img.shields.io/github/stars/Graphify-Labs/graphify?style=flat&label=★) | Строит граф связей между кодом, документами и SQL | **Высокая на больших проектах.** Видно, что сломает изменение | На маленьких проектах. Ещё он добавляет около 0,7 с к каждому чтению файла, поиску и команде |
| **[ECC](https://github.com/affaan-m/ECC)** ![](https://img.shields.io/github/stars/affaan-m/ECC?style=flat&label=★) | 329 скилов, 72 агента, 99 команд и хуки | **Точечная.** Полезен как библиотека под редкие языки и задачи | Как постоянно включённый плагин: [см. ниже](#почему-ecc-выключен) |

### Официальные скилы Anthropic

Из [anthropics/skills](https://github.com/anthropics/skills) ![](https://img.shields.io/github/stars/anthropics/skills?style=flat&label=★) взяты восемь, они идут одним плагином `office-dev-skills`.

| Скил | Что делает | Реальная польза |
|---|---|---|
| **docx, xlsx, pptx, pdf** | Создают и правят Word, Excel, PowerPoint и PDF | **Высокая**, если вы работаете с документами |
| **frontend-design** | Помогает делать интерфейсы, не похожие на типовую «работу нейросети» | **Высокая** для сайтов и приложений |
| **webapp-testing** | Проверяет веб-приложение в браузере через скрипты на Python | **Средняя**, частично повторяет Playwright |
| **mcp-builder** | Помогает писать свои MCP-серверы | **Высокая**, но только если вы их пишете |
| **skill-creator** | Создаёт и тестирует ваши собственные скилы | **Высокая**, если вы повторяете одни и те же задачи |

### MCP-серверы: доступ наружу

| Сервер | Что даёт Claude | Реальная польза | Что настроить |
|---|---|---|---|
| **[Context7](https://github.com/upstash/context7)** | Документацию библиотек нужной версии | **Высокая.** Меньше выдуманных и устаревших функций | Ничего |
| **[Playwright](https://github.com/microsoft/playwright-mcp)** | Настоящий браузер: клики, формы, снимки экрана | **Высокая** для веб-разработки | Ничего |
| **[GitHub](https://github.com/github/github-mcp-server)** | Репозитории, issues и pull requests | **Высокая**, если вы работаете через GitHub | Токен |
| **[DBHub](https://github.com/bytebase/dbhub)** | Запросы к PostgreSQL, MySQL, SQLite и другим базам, только на чтение | **Высокая** для проектов с базой | Строка подключения |
| **[Tavily](https://github.com/tavily-ai/tavily-mcp)** | Поиск в интернете и сбор данных с сайтов | **Средняя.** В Claude Code уже есть свой поиск, Tavily нужен для глубоких исследований | Вход в аккаунт |
| **[Filesystem](https://github.com/modelcontextprotocol/servers/tree/main/src/filesystem)** | Работу с файлами в папке проекта | **Низкая в Claude Code:** он и так умеет читать и править файлы | Ничего |

## Настройка доступов

Без настройки GitHub и DBHub просто не запускаются и ничему не мешают. Вводите секреты только в форме Claude Code: не отправляйте их в чат и не сохраняйте в проект.

| Сервер | Как подключить |
|---|---|
| **GitHub** | Создайте [токен](https://github.com/settings/personal-access-tokens) с доступом только к нужным репозиториям и введите его через `/plugin configure github@kotleta` |
| **DBHub** | Введите строку вида `postgres://user:password@localhost:5432/db` через `/plugin configure dbhub@kotleta`. Лучше взять пользователя базы с правами только на чтение |
| **Tavily** | Откройте `/mcp`, выберите `tavily` и войдите через браузер |

В приложении Claude настройки плагина открываются из списка установленных плагинов, пункт **Configure options**.

## Почему ECC выключен

Описания скилов загружаются в каждую сессию ещё до вашего первого сообщения. Оценка команды `claude plugin details`:

| Плагин | Токенов в каждой сессии |
|---|---:|
| Graphify, DBHub | ~170 |
| Ponytail | ~560 |
| Superpowers | ~710 |
| Скилы Anthropic (`office-dev-skills`) | ~1 040 |
| Matt Pocock Skills | ~1 170 |
| **ECC** | **~35 300** |

На описания скилов Claude Code отводит [1% контекста](https://code.claude.com/docs/en/skills). Когда места не хватает, он отбрасывает часть описаний, и Claude хуже понимает, какой скил применить. То есть включённый ECC мешает работать остальным.

Включайте его под конкретную задачу, а потом выключайте:

```bash
claude plugin enable ecc@kotleta
claude plugin disable ecc@kotleta
```

## Что попросить после установки

| Задача | Что написать Claude |
|---|---|
| Продумать идею до кода | `/mattpocock-skills:grill-me` и описание идеи |
| Большая функция | «Используй superpowers: сначала план, потом код» |
| Разобраться в большом проекте | «Построй граф проекта через graphify и объясни архитектуру» |
| Убрать лишний код | «Проверь мои изменения через ponytail-review» |
| Код с новой библиотекой | «Посмотри актуальную документацию через context7» |
| Проверить сайт | «Открой localhost:3000 в playwright и пройди регистрацию» |

## Обновление и удаление

Обновить список плагинов и один из них:

```bash
claude plugin marketplace update kotleta
claude plugin update superpowers@kotleta
```

Отключить один плагин. Сначала выключается `kit`, потому что он требует все остальные. Прочие плагины продолжат работать:

```bash
claude plugin disable kit@kotleta
claude plugin disable graphify@kotleta
```

Удалить всё:

```bash
claude plugin uninstall kit@kotleta --prune -y
claude plugin uninstall ecc@kotleta
```

---

## Инструкция для Claude

Этот раздел для Claude, которому пользователь дал ссылку на репозиторий и попросил установить набор или рассказать о нём.

1. **Проверь окружение.** Нужны `claude`, `git`, `node` 24+ и `uv`. Если `claude` нет в `PATH` (так бывает в приложении Claude), вызывай его через `"$CLAUDE_CODE_EXECPATH"` в Bash или `& $env:CLAUDE_CODE_EXECPATH` в PowerShell. Если не хватает `node` или `uv`, скажи, что без них не заработает, и предложи установить.
2. **Проверь, что уже стоит:** `claude plugin list`. Если какой-то плагин уже установлен из другого маркетплейса, предупреди, что получится дубль, и спроси, какую копию оставить.
3. **Предупреди пользователя:** это сторонние плагины, у Ponytail, Superpowers, Graphify и ECC есть хуки, то есть их команды запускаются автоматически. Если пользователь ещё не просил установку прямо, дождись согласия.
4. **Установи** четырьмя командами из раздела «Быстрый старт». Если загрузка оборвалась, повтори ту же команду: уже скачанное не пострадает.
5. **Проверь результат:** в `claude plugin list` у каждого плагина `@kotleta` должно быть `enabled`, у `ecc` — `disabled`. Не говори, что всё установлено, пока не увидел это сам.
6. **Объясни пользу.** Дай короткую таблицу: инструмент, что делает простыми словами, насколько полезен именно этому пользователю. Опирайся на таблицы выше и на то, чем он занимается. Честно назови то, что ему вряд ли пригодится.
7. **Скажи, что осталось сделать:** открыть новую сессию и при желании подключить GitHub, DBHub и Tavily. Не проси присылать токены и пароли в чат, направляй в форму настройки.

Если ты работаешь в обычном чате claude.ai и не можешь выполнять команды, расскажи о наборе и дай пользователю команды из «Быстрого старта» для Claude Code.
