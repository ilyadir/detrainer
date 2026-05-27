const QUESTIONS = [
  {
    id: "dwh-oltp-olap",
    topic: "DWH",
    question: "Что такое OLTP и OLAP? Чем они отличаются?",
    answer: `OLTP (Online Transaction Processing) — системы для частых коротких транзакций: вставка/обновление/удаление. Ключевые требования: целостность, конкурентность, низкая задержка на точечные операции. Примеры: PostgreSQL, MySQL в продуктовых системах.

OLAP (Online Analytical Processing) — системы для аналитики и чтения больших объемов данных: агрегаты, сканы, джойны, витрины. Ключевые требования: высокая скорость сложных запросов, масштабирование хранения и чтения. Примеры: ClickHouse, Greenplum, BigQuery, Snowflake.

Главные различия:
1) Нагрузка: OLTP — write-heavy и point-lookups; OLAP — read-heavy и scan/aggregate.
2) Схема: OLTP часто нормализована; OLAP часто денормализована (звезда/снежинка).
3) SLA: OLTP — миллисекунды и высокая ACID-строгость; OLAP — секунды/десятки секунд на сложные отчеты.
4) Хранение: OLTP чаще row-store, OLAP чаще column-store.` ,
    source: "https://roadmapde.roadmappers.ru/content/QUESTIONS/dwh_q"
  },
  {
    id: "dwh-scd",
    topic: "DWH",
    question: "Что такое SCD и какие типы обычно применяют?",
    answer: `SCD (Slowly Changing Dimension) — подход хранения изменений в измерениях.

SCD Type 1: перезапись значения без истории (например, исправили опечатку в ФИО).
SCD Type 2: добавление новой версии записи с периодом действия (valid_from/valid_to, is_current) — полный аудит изменений.
SCD Type 3: ограниченная история через дополнительные колонки (old_value/new_value).

Для middle DE важно:
- четко определить бизнес-ключ и surrogate key;
- выбирать Type 2, если нужна историческая аналитика по состоянию на дату;
- учитывать late-arriving data и идемпотентность загрузок.` ,
    source: "https://roadmapde.roadmappers.ru/content/QUESTIONS/dwh_q"
  },
  {
    id: "dwh-layers",
    topic: "DWH",
    question: "На какие слои обычно делится хранилище и зачем?",
    answer: `Типовая структура:
- Raw/Bronze: приземление исходных данных «как есть», минимум трансформаций.
- ODS/Silver: стандартизация типов, дедупликация, базовые проверки качества.
- DDS/Gold/Core: бизнес-сущности, историзация, согласованные модели (Kimball/Data Vault).
- Data Marts: витрины под конкретные домены/BI-отчеты.

Зачем это нужно:
1) Трассируемость и аудит: можно восстановить путь данных.
2) Повышение качества: дефекты локализуются на ранних слоях.
3) Переиспользование: разные витрины питаются из единого ядра.` ,
    source: "https://roadmapde.roadmappers.ru/content/QUESTIONS/dwh_q"
  },
  {
    id: "pipeline-late-data",
    topic: "ETL",
    question: "Что делать, если данные приходят с задержкой?",
    answer: `Практический алгоритм:
1) Определить тип задержки: источник, транспорт, пайплайн, витрина.
2) Ввести watermark и «окно пересчета» (например, пересчитывать последние N дней).
3) Реализовать upsert/idempotent-load, чтобы переигровка не создавала дублей.
4) Настроить SLA-мониторинг и алерты (время поступления, freshness).
5) Коммуницировать потребителям данных: статус инцидента и ETA.

Технически часто применяются backfill DAG'и и отдельные стратегии для late-arriving dimensions/facts.` ,
    source: "https://roadmapde.roadmappers.ru/content/QUESTIONS/dwh_q"
  },
  {
    id: "cdc-basics",
    topic: "Streaming",
    question: "Что такое CDC и как его применяют в data engineering?",
    answer: `CDC (Change Data Capture) — извлечение изменений (insert/update/delete) из источника почти в реальном времени.

Как работает:
- чтение лога транзакций (например, WAL/binlog);
- публикация событий в шину (Kafka);
- применение событий в целевом хранилище (upsert/merge).

Плюсы: низкая задержка, меньше нагрузки на источник, ближе к event-driven архитектуре.
Риски: порядок событий, exactly-once семантика, schema evolution, повторная доставка.

Для middle DE важно понимать offset management, дедупликацию по ключам и корректную обработку retractions/deletes.` ,
    source: "https://roadmapde.roadmappers.ru/content/QUESTIONS/dwh_q"
  }
];
