---
type: "Practice"
title: "Как вопрос о Skills привёл к исправлению Tachyon"
description: "Первоначальная гипотеза не подтвердилась, а два клиента по-разному разобрали один ответ."
x-nsz-parent: "open-source-history"
---

# Как вопрос о Skills привёл к исправлению Tachyon

20 декабря владелец выбрал поиск постоянной темы в MCP. У [Agents IG](https://github.com/modelcontextprotocol/agents-ig/blob/5482e2726944398c192e5af7e40951a2328eac46/CONTRIBUTING.md#recognition) нашлись разные формулировки условий признания вклада. [Реорганизация групп](https://github.com/modelcontextprotocol/modelcontextprotocol/pull/3440) тоже изменила контекст для Tasks. Две встречи или один комментарий не давали основания объявлять участника членом группы.

Для [Agent Discovery](https://github.com/modelcontextprotocol/conformance/pull/556) часть сравнений уже взяли другие люди. В [Progressive Disclosure](https://github.com/modelcontextprotocol/progressive-disclosure-wg/pull/19) требовалось собственное измерение, а приглашение относилось к уже начатой работе. В [Skills #188](https://github.com/modelcontextprotocol/ext-skills/pull/188) оставался вопрос, кому нужен отдельный признак `directoryRead` со стороны клиента. Выбрали последний путь.

## Гипотеза, которую сняли

[Предложение](https://github.com/modelcontextprotocol/ext-skills/blob/87280d841591296bab1ccc6db219e62a2ba9eb75/docs/decisions.md#L467-L475) называло два метода, `skills/list` и `skills/get`. А что с `resources/directory/read`? Для [динамического навыка](https://github.com/modelcontextprotocol/ext-skills/blob/1556add740cef9fb4322ee084f6ecaa4574fdece/specification/beta/skills.mdx#L599-L621) это способ узнать состав каталога. У [mcpc](https://github.com/apify/mcpc/blob/76417a0b506a40dcc071d3fcde159a586ac9a239/src/core/extensions.ts#L107-L113) есть вызов, хотя клиент опускает объявление Skills. У [Inspector](https://github.com/modelcontextprotocol/inspector/blob/635d44578c626287ecc31344199f28aaa1372c36/core/mcp/extensions.ts#L115-L126) по умолчанию объявление есть.

По [тестам и документации Tachyon](https://github.com/tachyonmcp/tachyon/blob/0e7b616ae0a3f9e4c0122b0fb68940872d59cd3d/docs/extensions/skills.md#L227-L265) политика оказалась общей для трёх методов. При `OPTIONAL` запросы проходят и с `{}`, и без ключа. При `REQUIRED` все три отклоняются без объявления с кодом `-32021`, а с объявлением ожидается успех. Один положительный случай для `get` в строгом режиме выведен из кода. Это разбор существующих тестов. Свой HTTP-опыт ниже ограничен `OPTIONAL`.

В 16 примерах JSON из Beta нашли семь запросов с пустым объявлением возможностей клиента. Оба примера чтения каталога обходились без ключа Skills. Особенно важное ограничение — они не демонстрировали сбой динамического навыка. Переговоры уже проверялись в [Inspector #2374](https://github.com/modelcontextprotocol/inspector/pull/2374). Доказательства избирательного отказа каталога не получили, поэтому в #188 не стали посылать предположение.

Ещё два примера помогли отделить поддержку метода от решения его применить. [fast-agent](https://github.com/evalstate/fast-agent/blob/986ec896666e67395f74c1f8b01d485aaa4decb4/src/fast_agent/skills/mcp_runtime.py#L671-L746) может прочитать полный манифест локально или по политике отказаться от динамического навыка. [Skilljack](https://github.com/olaservo/skilljack-mcp/blob/7654952fd1f1d67d389d82ebef7eb7ab075059ed/README.md#L62-L64) использует общее объявление при `initialize`. Это не демонстрирует необходимость отдельного флага чтения каталога. Изучили также [прежнее предложение #153](https://github.com/modelcontextprotocol/ext-skills/pull/153) и [обновление реализаций](https://github.com/modelcontextprotocol/ext-skills/pull/186).

## Новый вопрос. Примет ли клиент успешный ответ

В четырёх из восьми просмотренных примеров Tachyon ответ каталога обходился без двух полей, обязательных в [схеме Beta](https://github.com/modelcontextprotocol/ext-skills/blob/1556add740cef9fb4322ee084f6ecaa4574fdece/schema/beta/schema.json#L331-L350). [Сервер](https://github.com/tachyonmcp/tachyon/blob/0e7b616ae0a3f9e4c0122b0fb68940872d59cd3d/extensions/tachyon-extensions-skills/src/main/java/dev/tachyonmcp/extensions/skills/SkillsExtension.java#L169-L181) и [его тест](https://github.com/tachyonmcp/tachyon/blob/0e7b616ae0a3f9e4c0122b0fb68940872d59cd3d/extensions/tachyon-extensions-skills/src/test/java/dev/tachyonmcp/extensions/skills/SkillsExtensionE2eTest.java#L226-L248) были согласованы между собой. Строгий [Inspector](https://github.com/modelcontextprotocol/inspector/blob/635d44578c626287ecc31344199f28aaa1372c36/core/extension/skills/schemas.ts#L239-L268) требовал оба поля, а [mcpc](https://github.com/apify/mcpc/blob/76417a0b506a40dcc071d3fcde159a586ac9a239/src/core/skills-schema.ts#L10-L17) допускал отсутствие. Это можно проверить независимо от первого вопроса.

Владелец одобрил опыт с настоящим HTTP на локальной машине. Синтетический **статический** навык `shape-proof` содержит `SKILL.md` и `notes/readme.txt`. Сервер объявляет чтение каталога. Обе клиентские библиотеки используют SDK 2.5.0 и MCP 2026-07-28. Сначала список и получение навыка, затем каталог. Оба клиента получили одинаковые 237 байт JSON-RPC. Прямой вызов без перехвата подтвердил различие.

| Вариант ответа до проверки схемой SDK | Inspector | mcpc |
|---|---|---|
| Исходный ответ и повтор без полей | `INVALID_RESULT` | 2 элемента |
| Добавили только `ttlMs: 0` | Требует `cacheScope` | 2 элемента |
| Добавили только `cacheScope: "public"` | Требует `ttlMs` | 2 элемента |
| Добавили оба | 2 элемента | 2 элемента |

В каждой из четырёх комбинаций клиента и объявления Skills проверили два первых метода и пять вариантов каталога, включая повтор. Все 28 вызовов получили HTTP 200. Результат зависел от формы ответа. Интерфейс браузера и оболочку CLI не проверяли. Контрольные поля добавляли при передаче тестового ответа клиенту.

## Что изменилось вне стенда

После согласования открыли [Tachyon #561](https://github.com/tachyonmcp/tachyon/issues/561). Вопрос о кешировании в [conformance #559](https://github.com/modelcontextprotocol/conformance/pull/559) не решал проблему самого сервера. 21 декабря в 11:41 UTC приняли [#564](https://github.com/tachyonmcp/tachyon/pull/564) в [основную ветку](https://github.com/tachyonmcp/tachyon/commit/d686ca4156ececeefd0af786a009e7d13dc80156), задача закрыта. [Сопровождающий подтвердил исправление и поблагодарил за воспроизведение](https://github.com/tachyonmcp/tachyon/issues/561#issuecomment-7910874492).

В описании PR указаны проверка обычных и заданных значений, успешный целевой тест, проблема с порогом покрытия после ограниченного прогона и отсутствие повторной проверки Inspector. В этом разборе нет подтверждения выпуска или повторного прохождения обоих клиентов на исправленной версии. Если потребуется такое подтверждение, сравни тот же вход с настройками по умолчанию и с нестандартными значениями, убрав всякое исправление ответа в самом опыте.

[К маршруту](open-source-history.md) · [Продолжить сейчас](open-source-next.md)
