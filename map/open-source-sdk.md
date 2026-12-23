---
type: "Practice"
title: "Поток оборвался. Что получит приложение"
description: "В TypeScript ожидание зависит от версии протокола, в Python прогресс иногда приходит дважды."
x-nsz-parent: "open-source-history"
---

# Поток оборвался. Что получит приложение

20 декабря сравнили два пути. Можно расширить проверку совместимости MCP или проверить открытый случай через публичный клиент. Для первого пути не хватило работающего примера подписки. Для второго нашлись два эксперимента с разными уровнями наблюдения.

## TypeScript. Ошибка соединения или тайм-аут

В [#2739](https://github.com/modelcontextprotocol/typescript-sdk/issues/2739) важна указанная участником версия протокола [2025-06-18](https://github.com/modelcontextprotocol/typescript-sdk/issues/2739#issuecomment-7683621564). В [PR #3210](https://github.com/modelcontextprotocol/typescript-sdk/pull/3210) обработка обрыва зависит от согласованного режима. При сравнении только на новом протоколе можно было бы решить, что исходный случай уже закрыт.

Проверили `StreamableHTTPClientTransport` на Node 22.23.1 с имитацией `fetch`. Два параллельных `tools/call` получили независимые потоки. У A после одного комментария SSE убрали ответ, закончив поток либо штатно, либо ошибкой чтения. B завершался нормально. Затем на том же клиенте начинали C. Тайм-аут опыта составлял 300 мс.

| Сборка | 2025-06-18 | 2026-07-28 |
|---|---|---|
| [SDK 2.6.0](https://github.com/modelcontextprotocol/typescript-sdk/commit/fae78de4b96fac9a5999e8dbbaf089750e60461f) | `REQUEST_TIMEOUT` | `REQUEST_TIMEOUT` |
| [Родитель PR](https://github.com/modelcontextprotocol/typescript-sdk/commit/5ee54ee30ddc00a914a3d981880f87fdce0e6246) | `REQUEST_TIMEOUT` | `REQUEST_TIMEOUT` |
| [Версия PR](https://github.com/modelcontextprotocol/typescript-sdk/commit/3e50bd014ed5efa4ce1042306600132fc21f4833) | `REQUEST_TIMEOUT` | `CONNECTION_CLOSED` за 0,738–1,234 мс |

В 36 сценариях B и C завершились успешно. Все 12 успешных контрольных пар прошли. В [опубликованном комментарии](https://github.com/modelcontextprotocol/typescript-sdk/issues/2739#issuecomment-7882833880) указали ограничения имитации. В исходном сообщении упоминался и `tools/list`, его поведение из нашего опыта не следует. Позднее [независимый участник](https://github.com/modelcontextprotocol/typescript-sdk/issues/2739#issuecomment-7886242270) привёл опыт с настоящим сервером и длинным вызовом. Он исследовал другой режим ожидания. На срезе issue и PR открыты.

## Python. Какой курсор передаст повторное соединение

В [#4118](https://github.com/modelcontextprotocol/python-sdk/issues/4118) уже было известно об устаревшем `Last-Event-ID`. Нужен был наблюдаемый эффект у пользователя библиотеки. В [2.4.0](https://github.com/modelcontextprotocol/python-sdk/commit/4e6c17e5f16069c97778cdffe673e6fe2fafcaf7) и [снимке основной ветки](https://github.com/modelcontextprotocol/python-sdk/commit/cd8cbdc11b0e4cde4e893850a42bc91c776c012b) проверили `Client(mode="legacy")` на протоколе 2025-11-25. Источник через имитацию транспорта возвращал только события строго после полученного курсора.

1. Первое событие прогресса получило ID `evt-1`. Первый GET возобновил передачу и доставил `evt-2`.
2. Если соединение завершалось обычным концом потока, второй GET отправлял `evt-2`. Приложение видело шаги 1, 2.
3. При `ReadError` второй GET отправлял `evt-1`. Приложение видело 1, 2, 2. В обоих вариантах инструмент вызван и исполнен один раз. Успешный итог получен один раз.

По два прогона каждой комбинации на asyncio дали восемь наблюдений. Их сверили ещё на восьми запусках из свежих копий. Четыре диагностических случая Trio дали те же последовательности, но завершились ошибкой очистки генераторов. Их исключили из успешных. Для будущей правки критерий успеха — по одному уведомлению каждого шага и один итог в обоих режимах.

[PR #4119](https://github.com/modelcontextprotocol/python-sdk/pull/4119) закрыт без слияния. Его автор [попросил назначение для продолжения](https://github.com/modelcontextprotocol/python-sdk/issues/4118#issuecomment-7797555803). На срезе назначение в открытой задаче отсутствовало. Патч не запускали, конкурирующий PR и комментарий не отправляли. Имеет смысл вернуться при возобновлении работы. Реальную сеть и новый протокол этим опытом не проверяли.

## Почему отложили другие пути

Для проверки `notifications/progress` и `notifications/message` при подписке на задачу нужен сервер, который сначала **подтверждает эту подписку**. Поддержка опроса в [#2782](https://github.com/modelcontextprotocol/typescript-sdk/pull/2782) такого контроля не даёт. Изучили [фильтры в #3203](https://github.com/modelcontextprotocol/typescript-sdk/pull/3203) и [сервер совместимости #545](https://github.com/modelcontextprotocol/conformance/pull/545). До положительного контроля тишина в канале ничего не доказывает.

В TypeScript отсекли уже покрытые [отмену](https://github.com/modelcontextprotocol/typescript-sdk/pull/2330), [EventSource](https://github.com/modelcontextprotocol/typescript-sdk/pull/3209), [#3249](https://github.com/modelcontextprotocol/typescript-sdk/issues/3249) с [принятой работой](https://github.com/modelcontextprotocol/typescript-sdk/pull/3354), готовый [#3107](https://github.com/modelcontextprotocol/typescript-sdk/pull/3107) и конкурирующие варианты [#3195](https://github.com/modelcontextprotocol/typescript-sdk/issues/3195). У Python различали [счётчик повторов](https://github.com/modelcontextprotocol/python-sdk/pull/2395) и [параллельность обработчиков](https://github.com/modelcontextprotocol/python-sdk/pull/4081). Ещё четыре кандидата [#4133](https://github.com/modelcontextprotocol/python-sdk/issues/4133), [#4151](https://github.com/modelcontextprotocol/python-sdk/issues/4151), [#3947](https://github.com/modelcontextprotocol/python-sdk/issues/3947), [#3886](https://github.com/modelcontextprotocol/python-sdk/issues/3886) уже сопровождались проверками, у [#4132](https://github.com/modelcontextprotocol/python-sdk/issues/4132) [обсуждали удаление](https://github.com/modelcontextprotocol/python-sdk/pull/3865) самого предмета опыта. Выбор касался новизны конкретного теста. За выводом о повторах задачи см. [AMEP](open-source-tasks.md).

[К маршруту](open-source-history.md) · [Продолжить сейчас](open-source-next.md)
