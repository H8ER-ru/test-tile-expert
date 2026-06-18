# The Artisan Kiln — Форма заказа керамической плитки

Интерактивное одностраничное приложение для заказа керамической плитки.  
Стек: React + TypeScript + Vite + Tailwind CSS + Redux Toolkit.

## Быстрый старт

```bash
npm install
npm run dev
```

Открыть: http://localhost:5173

## Команды

```bash
npm run dev        # Дев-сервер
npm run build      # Продакшн-сборка (TypeScript проверка + Vite бандл)
npm run preview    # Предпросмотр продакшн-сборки
npm run test       # Юнит-тесты (Vitest)
npm run test:watch # Тесты в режиме наблюдения
npm run lint       # ESLint
```

## AI-ассистент

Инструкции для Claude Code находятся в [`CLAUDE.md`](./CLAUDE.md) — там описаны команды, архитектура и соглашения проекта.

## Технологический стек

| Слой | Выбор |
|------|-------|
| Фреймворк | React 19 + Vite (задание предполагало Next.js, но SSR/SSG не требуется) |
| Язык | TypeScript |
| Стилизация | Tailwind CSS v4 (кастомные цвета/шрифты через `@theme` в `index.css`) |
| Состояние | Redux Toolkit — `cartSlice` + `gridSlice` |
| Формы | React Hook Form + Zod валидация |
| Анимации | Framer Motion |
| Тесты | Vitest |

## Архитектура (Feature-Sliced Design)

Проект организован по методологии **FSD** (Feature-Sliced Design). Слои расположены снизу вверх — каждый слой может импортировать только из нижележащих.

```
src/
├── app/
│   ├── store/index.ts        # configureStore, типизированные хуки useAppDispatch/useAppSelector
│   └── App.tsx               # StrictMode + Redux Provider
│
├── pages/
│   └── order/                # Страница заказа (компонует все виджеты)
│
├── widgets/
│   ├── shopping-cart/        # Корзина: список позиций + итоги
│   ├── design-tool/          # Инструмент дизайна: сетка 7×7 + палитра
│   ├── checkout/             # Форма оформления заказа
│   │   └── model/schema.ts   # Zod-схема валидации (вынесена из компонента)
│   ├── header/               # Шапка сайта
│   └── footer/               # Подвал сайта
│
├── entities/
│   ├── cart/
│   │   └── model/            # cartSlice, селекторы, типы, тесты
│   ├── grid/
│   │   └── model/            # gridSlice, типы, тесты
│   └── tile/
│       └── model/catalog.ts  # Каталог плиток (TILE_CATALOG)
│
└── shared/
    ├── types/                # Интерфейсы: Tile, PaymentMethod, CheckoutFormData
    └── ui/Field.tsx          # Переиспользуемый компонент поля формы
```

**Псевдоним пути:** `@/` → `src/` (настроен в `vite.config.ts` и `tsconfig.app.json`).

## Функциональность

### Корзина

- 4 плитки в исходном состоянии: Ocean Wave ($28), Forest Fern ($30), Terracotta Dot ($26), Yellow Star ($29)
- Изменение количества через кнопки +/−
- Удаление позиции из корзины
- Динамический расчёт Subtotal / Shipping / Grand Total

### Бизнес-логика расчётов

- **Subtotal** = Σ (количество × цена за единицу)
- **Shipping** = $0 при Subtotal > $500, иначе $25
- **Grand Total** = Subtotal + Shipping

### Инструмент дизайна (только Desktop)

- Интерактивная сетка 7×7
- Выбор плитки из Design Palette → клик по ячейке для размещения
- Правый клик — очистить ячейку
- Кнопка «Clear Grid» — сброс всей сетки

### Форма оформления заказа

- Поля покупателя с Zod-валидацией (имя, телефон, email, адрес)
- 4 способа оплаты: Credit/Debit Card, PayPal, Apple Pay, Bank Transfer
- Поля карты (номер, срок, CVV) отображаются только при выборе кредитной карты
- Анимированное состояние успеха после отправки

### Адаптивность

- **Mobile** (`< 768px`): одна колонка — корзина → форма заказа
- **Desktop** (`≥ 768px`): три колонки — корзина | инструмент дизайна | оформление заказа

## Тесты

Тесты охватывают бизнес-логику трёх слоёв:

| Файл | Тестов | Что покрыто |
|------|--------|-------------|
| `entities/cart/model/cartSlice.test.ts` | 16 | Добавление/удаление/количество, расчёт Subtotal/Shipping/Grand Total |
| `entities/grid/model/gridSlice.test.ts` | 13 | Размещение плиток в сетке, очистка ячеек и всей сетки |
| `widgets/checkout/model/schema.test.ts` | 17 | Zod-валидация всех полей формы и способов оплаты |

## Обоснование технических решений

### Vite вместо Next.js

Задание предполагало Next.js, однако SSR и SSG в данном проекте не нужны: это полностью клиентское SPA без SEO-требований и серверного рендеринга. Next.js добавил бы лишний слой сложности (App Router, серверные компоненты, серверные экшны) без какой-либо практической пользы. Vite + React обеспечивает тот же результат с более быстрым dev-сервером и меньшим boilerplate.

### `key` в `DesignPalette`

В компоненте `widgets/design-tool/ui/DesignPalette.tsx` список плиток рендерится из статичного каталога `TILE_CATALOG`, который никогда не изменяется и не переупорядочивается в рантайме. Поэтому использование `tile.id` в качестве ключа (а не индекса) является стандартной практикой и полностью корректно: список стабилен, React не выполняет лишних reconciliation-операций.
