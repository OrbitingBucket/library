---
type: "Practice"
title: "Что действительно отправили и где появился ответ"
description: "Даты и прямые ссылки на 13 комментариев, один отчёт и один PR с тестами."
x-nsz-parent: "open-source-history"
---

# Что действительно отправили и где появился ответ

Срез на 22 декабря 2026 года, время в UTC. Это указатель внешних действий инициативы в проектах, о которых идёт речь. Каждая строка с комментарием ведёт на конкретное сообщение. Участие в подготовке учебной библиотеки учитывается отдельно. Старый результат не говорит о статусе сегодня.

## Одиннадцать обсуждений, тринадцать комментариев

| Дата | Отправленный материал | Что известно к срезу |
|---|---|---|
| 19.12 | [BB #9775, аудио](https://github.com/get-bb/bb/issues/9775#issuecomment-7863286804) | Предложен объём функции. Разрешение на PR не подтверждено |
| 19.12 | [Codex #67856, задержка](https://github.com/openai/codex/issues/67856#issuecomment-7863595883) | Замеры клиента. Тема открыта |
| 19.12 | [kagent #4080, остановка](https://github.com/kagent-dev/kagent/issues/4080#issuecomment-7865165224) | [Другой участник сослался на вопрос](https://github.com/kagent-dev/kagent/issues/4080#issuecomment-7893427069). Политика продолжения разговора не согласована |
| 19.12 | [vLLM #53501, история Qwen](https://github.com/vllm-project/vllm/pull/53501#issuecomment-7866145852) | PR открыт, принятие проверки не установлено |
| 19.12 | [llama.cpp #34132, два вызова](https://github.com/ggml-org/llama.cpp/issues/34132#issuecomment-7866152373) | Открытый вопрос. Проверяли грамматику |
| 20.12 | [vLLM #68267, заголовок Harmony](https://github.com/vllm-project/vllm/pull/68267#discussion_r4991814408) | Ответ в строке ревью. PR открыт |
| 20.12 | [Agents IG #31, ошибка первого запуска и повтора](https://github.com/modelcontextprotocol/agents-ig/pull/31#issuecomment-7882259828) | [Автор подтвердил и исправил](https://github.com/modelcontextprotocol/agents-ig/pull/31#issuecomment-7889969602) в своей ветке |
| 20.12 | [TypeScript SDK #2739, разные протоколы](https://github.com/modelcontextprotocol/typescript-sdk/issues/2739#issuecomment-7882833880) | [PR #3210](https://github.com/modelcontextprotocol/typescript-sdk/pull/3210) открыт. Последующее воспроизведение другого участника имеет иные условия |
| 20.12 | [Vercel AI #26449, раздельные тесты](https://github.com/vercel/ai/pull/26449#issuecomment-7883401586) | Закрыт без слияния. [#26535](https://github.com/vercel/ai/pull/26535) принят, использование предложенного теста не доказано |
| 20.12 | [Agents IG #31, пауза до записи статуса](https://github.com/modelcontextprotocol/agents-ig/pull/31#issuecomment-7891011128) | [Автор запросил три теста](https://github.com/modelcontextprotocol/agents-ig/pull/31#issuecomment-7891368911) |
| 20.12 | [Agents IG #31, результат без подтверждения](https://github.com/modelcontextprotocol/agents-ig/pull/31#issuecomment-7892629745) | [Ответ](https://github.com/modelcontextprotocol/agents-ig/pull/31#issuecomment-7892759752) и [правка предложения](https://github.com/modelcontextprotocol/agents-ig/blob/37c79a9462c77aae00b8a98220a5d5dc551d8102/proposals/0000-amep-evidence-extension.md#L339). Само предложение открыто |
| 21.12 | [BB #7008, имя приложения](https://github.com/get-bb/bb/issues/7008#issuecomment-7908115758) | Предложен случай для приёмки. Нового ответа не видно |
| 21.12 | [Goose #13803, смена инструкции](https://github.com/aaif-goose/goose/issues/13803#issuecomment-7908118658) | Предложен случай после загрузки. Нового ответа не видно |

## Две отдельные передачи 20 декабря

- **[Tachyon #561](https://github.com/tachyonmcp/tachyon/issues/561)** — наш отчёт. [#564](https://github.com/tachyonmcp/tachyon/pull/564) — чужое исправление на его основе. Принято в `main` 21 декабря. [Ответ сопровождающего](https://github.com/tachyonmcp/tachyon/issues/561#issuecomment-7910874492) подтверждает связь. Проверку опубликованного выпуска пока не предъявляли.
- **[AMEP #246](https://github.com/stafordtituss/amep/pull/246)** — наши три теста. PR открыт в рабочую ветку [#171](https://github.com/stafordtituss/amep/pull/171). Оба перехода ещё не совершились. [Упоминание опыта](https://github.com/stafordtituss/amep/blob/2e47b58e5c3036c89a48dd1cd955d9ba2266584b/packages/mcp-evidence/README.md#L159) в репозитории и [изменение кода](https://github.com/stafordtituss/amep/commit/2e47b58e5c3036c89a48dd1cd955d9ba2266584b) уже есть.

Из 13 комментариев один оставлен непосредственно в ревью. Несколько сообщений в одном обсуждении не считались разными проектами. Публикация текста не равна передаче файла. Автоматический ответ, реакция, приглашение, ссылка на чужое наблюдение, слияние в рабочую ветку и выпуск отмечаются по отдельности.

**Что намеренно не отправляли.** Подтверждение уже ожидаемого поведения снимка AMEP, замечание о числах, результаты Python SDK, предположение по Skills #188, отрицательный результат по рамке omp, измерения Worktrunk. По Tern, фоновой нагрузке omp и уведомлениям Parallel Code остаются предложения для продолжения. См. [как проверять допуск](open-source-method.md).

[К маршруту](open-source-history.md) · [Продолжить сейчас](open-source-next.md)
