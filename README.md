# Набор скилов, плагинов и MCP для Claude Code

![Схема набора для Claude Code. Лучше пишет код: Ponytail, Superpowers, Matt Pocock Skills, Graphify, Context7. Делает готовые вещи: документы Word, Excel, PowerPoint и PDF, frontend-design, webapp-testing, mcp-builder, skill-creator. Получает доступ: Playwright, Filesystem, GitHub, DBHub, Tavily.](assets/overview.png)

11 плагинов ставятся двумя командами. Репозиторий ничего не копирует: каждый плагин скачивается у своего автора.

## Содержание

Нажмите на карточку: откроется страница с картинкой, где написано, для чего инструмент и как им пользоваться.

<p align="center">
<a href="#лучше-пишет-код"><img src="assets/cards/code.png" width="32%" alt="Лучше пишет код"></a>
<a href="#делает-готовые-вещи"><img src="assets/cards/make.png" width="32%" alt="Делает готовые вещи"></a>
<a href="#получает-доступ"><img src="assets/cards/out.png" width="32%" alt="Получает доступ"></a>
</p>

<p align="center">
<a href="guide/ponytail.md"><img src="assets/cards/ponytail.png" width="32%" alt="Ponytail"></a>
<a href="guide/documents.md"><img src="assets/cards/documents.png" width="32%" alt="Документы Word, Excel, PowerPoint, PDF"></a>
<a href="guide/playwright.md"><img src="assets/cards/playwright.png" width="32%" alt="Playwright"></a>
</p>

<p align="center">
<a href="guide/superpowers.md"><img src="assets/cards/superpowers.png" width="32%" alt="Superpowers"></a>
<a href="guide/frontend-design.md"><img src="assets/cards/frontend-design.png" width="32%" alt="frontend-design"></a>
<a href="guide/filesystem.md"><img src="assets/cards/filesystem.png" width="32%" alt="Filesystem"></a>
</p>

<p align="center">
<a href="guide/matt-pocock.md"><img src="assets/cards/matt-pocock.png" width="32%" alt="Matt Pocock Skills"></a>
<a href="guide/webapp-testing.md"><img src="assets/cards/webapp-testing.png" width="32%" alt="webapp-testing"></a>
<a href="guide/github.md"><img src="assets/cards/github.png" width="32%" alt="GitHub"></a>
</p>

<p align="center">
<a href="guide/graphify.md"><img src="assets/cards/graphify.png" width="32%" alt="Graphify"></a>
<a href="guide/mcp-builder.md"><img src="assets/cards/mcp-builder.png" width="32%" alt="mcp-builder"></a>
<a href="guide/dbhub.md"><img src="assets/cards/dbhub.png" width="32%" alt="DBHub"></a>
</p>

<p align="center">
<a href="guide/context7.md"><img src="assets/cards/context7.png" width="32%" alt="Context7"></a>
<a href="guide/skill-creator.md"><img src="assets/cards/skill-creator.png" width="32%" alt="skill-creator"></a>
<a href="guide/tavily.md"><img src="assets/cards/tavily.png" width="32%" alt="Tavily"></a>
</p>

**На этой странице:** [Быстрый старт](#быстрый-старт) · [Что внутри и зачем](#что-внутри-и-зачем) · [Настройка доступов](#настройка-доступов) · [Сколько контекста занимает](#сколько-контекста-занимает) · [Что попросить](#что-попросить-после-установки) · [Обновление и удаление](#обновление-и-удаление) · [Инструкция для Claude](#инструкция-для-claude)

## Быстрый старт

Отправьте Claude Code это сообщение:

> Установи набор из https://github.com/1Kotleta1/CLAUDE по инструкции в README и коротко объясни, что мне даёт каждый инструмент.

Или выполните команды сами:

```bash
claude plugin marketplace add https://github.com/1Kotleta1/CLAUDE.git
claude plugin install kit@kotleta
```

Затем откройте новую сессию Claude Code.

**Что нужно на компьютере:** Git, [Node.js 24+](https://nodejs.org) для MCP-серверов и хуков, [uv](https://docs.astral.sh/uv/getting-started/installation/) для Graphify.

## Что внутри и зачем

### Лучше пишет код

| Инструмент | Что делает | Реальная польза | Когда не поможет |
|---|---|---|---|
| **[Ponytail](guide/ponytail.md)** | Сначала ищет готовое решение в проекте, потом пишет новое | **Высокая.** По тестам самого автора, кода меньше на 53% | Если нужна архитектура на вырост |
| **[Superpowers](guide/superpowers.md)** | Ведёт по этапам: обсуждение, план, код, проверка | **Высокая** для больших задач | На мелких правках: лишние вопросы |
| **[Matt Pocock Skills](guide/matt-pocock.md)** | 27 скилов: разбор идеи, описание задач, тесты, поиск багов, проверка кода | **Высокая.** Находит пробелы в идее до начала работы | Если задача уже чётко описана |
| **[Graphify](guide/graphify.md)** | Строит карту связей между кодом, документами и SQL | **Высокая на больших проектах.** Видно, что сломает изменение | На маленьких проектах. Добавляет около 0,7 с к каждому чтению файла, поиску и команде |
| **[Context7](guide/context7.md)** | Находит документацию библиотек нужной версии | **Высокая.** Меньше выдуманных и устаревших функций | Если вы не используете сторонние библиотеки |

### Делает готовые вещи

Эти официальные скилы Anthropic ставятся одним плагином `office-dev-skills`.

| Инструмент | Что делает | Реальная польза | Когда не поможет |
|---|---|---|---|
| **[Word, Excel, PowerPoint, PDF](guide/documents.md)** | Создаёт и правит документы | **Высокая**, если вы работаете с документами | В аккаунте Claude такие скилы могут быть уже включены |
| **[frontend-design](guide/frontend-design.md)** | Делает интерфейсы, не похожие на типовой шаблон | **Высокая** для сайтов и приложений | Если дизайн уже готов |
| **[webapp-testing](guide/webapp-testing.md)** | Проверяет веб-приложение скриптами на Python | **Средняя**, частично повторяет Playwright | Для разовой проверки |
| **[mcp-builder](guide/mcp-builder.md)** | Помогает подключить Claude к вашему сервису | **Высокая**, но только если вы пишете такие подключения | Если готовый сервер уже есть |
| **[skill-creator](guide/skill-creator.md)** | Превращает ваши частые задачи в скилы | **Высокая**, если задачи повторяются | Для разовых задач |

### Получает доступ

| Инструмент | Что даёт Claude | Реальная польза | Что настроить |
|---|---|---|---|
| **[Playwright](guide/playwright.md)** | Настоящий браузер: клики, формы, снимки экрана | **Высокая** для веб-разработки | Ничего |
| **[Filesystem](guide/filesystem.md)** | Файлы в папке проекта | **Низкая в Claude Code:** он и так умеет работать с файлами | Ничего |
| **[GitHub](guide/github.md)** | Репозитории, задачи и pull requests | **Высокая**, если вы работаете через GitHub | Токен |
| **[DBHub](guide/dbhub.md)** | Данные из PostgreSQL, MySQL, SQLite и других баз, только чтение | **Высокая** для проектов с базой | Строка подключения |
| **[Tavily](guide/tavily.md)** | Глубокий поиск в интернете с источниками | **Средняя.** В Claude Code уже есть свой поиск | Вход в аккаунт |

## Настройка доступов

Без настройки GitHub и DBHub просто не запускаются и ничему не мешают. Вводите секреты только в форме Claude Code: не отправляйте их в чат и не сохраняйте в проект.

| Сервер | Как подключить |
|---|---|
| **GitHub** | Создайте [токен](https://github.com/settings/personal-access-tokens) с доступом только к нужным репозиториям и введите его через `/plugin configure github@kotleta` |
| **DBHub** | Введите строку вида `postgres://user:password@localhost:5432/db` через `/plugin configure dbhub@kotleta`. Лучше взять пользователя базы с правами только на чтение |
| **Tavily** | Откройте `/mcp`, выберите `tavily` и войдите через браузер |

В приложении Claude настройки плагина открываются из списка установленных плагинов, пункт **Configure options**.

## Сколько контекста занимает

Описания скилов загружаются в каждую сессию ещё до вашего первого сообщения. Оценка команды `claude plugin details`:

| Плагин | Токенов в каждой сессии |
|---|---:|
| Graphify, DBHub | ~170 |
| Ponytail | ~560 |
| Superpowers | ~710 |
| Скилы Anthropic (`office-dev-skills`) | ~1 040 |
| Matt Pocock Skills | ~1 170 |
| **Всего** | **~3 650** |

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
```

---

## Инструкция для Claude

Этот раздел для Claude, которому пользователь дал ссылку на репозиторий и попросил установить набор или рассказать о нём.

1. **Проверь окружение.** Нужны `claude`, `git`, `node` 24+ и `uv`. Если `claude` нет в `PATH` (так бывает в приложении Claude), вызывай его через `"$CLAUDE_CODE_EXECPATH"` в Bash или `& $env:CLAUDE_CODE_EXECPATH` в PowerShell. Если не хватает `node` или `uv`, скажи, что без них не заработает, и предложи установить.
2. **Проверь, что уже стоит:** `claude plugin list`. Если какой-то плагин уже установлен из другого маркетплейса, предупреди, что получится дубль, и спроси, какую копию оставить.
3. **Предупреди пользователя:** это сторонние плагины, у Ponytail, Superpowers и Graphify есть хуки, то есть их команды запускаются автоматически. Если пользователь ещё не просил установку прямо, дождись согласия.
4. **Установи** двумя командами из раздела «Быстрый старт». Если загрузка оборвалась, повтори ту же команду: уже скачанное не пострадает.
5. **Проверь результат:** в `claude plugin list` у каждого плагина `@kotleta` должно быть `enabled`. Не говори, что всё установлено, пока не увидел это сам.
6. **Объясни пользу.** Дай короткую таблицу: инструмент, что делает простыми словами, насколько полезен именно этому пользователю. Опирайся на таблицы выше, на страницы из папки `guide/` и на то, чем он занимается. Дай ссылки на страницы самых полезных инструментов. Честно назови то, что ему вряд ли пригодится.
7. **Скажи, что осталось сделать:** открыть новую сессию и при желании подключить GitHub, DBHub и Tavily. Не проси присылать токены и пароли в чат, направляй в форму настройки.

Если ты работаешь в обычном чате claude.ai и не можешь выполнять команды, расскажи о наборе и дай пользователю команды из «Быстрого старта» для Claude Code.
