# Frontend: структура и договорённости

## Структура каталогов
- `src/components/header` — Topbar, Navbar, CatalogMenu, SearchMenu, HeaderButtons
- `src/pages/Public` — доступно без авторизации
- `src/pages/Private` — только для авторизованных
- `src/pages/Admin` — только для админов
- `src/routes/ProtectedRole.jsx` — защита маршрутов

## Стили
- Всегда CSS Modules: `Component.module.css`
- Глобальные переменные в `styles/vars.css`
- Сетка/контейнер в `styles/container.css`

## Импорт ассетов
- Шрифты в `src/assets/fonts/*`
- Изображения — по типам в `src/assets/images/{png,jpg}`

## HTTP слой
- Используйте `src/utils/axiosInstance.js`
- Пути API централизованы в `src/utils/apiPaths.js`

## Именование и структура компонентов
- Малые компоненты — в `components/*`
- Страницы — в `pages/*` с подпапками и стилями
- Хуки/сервисы — по мере появления выносить в `src/services` или `src/hooks`

## Роутинг
- Главные маршруты описаны в `src/App.jsx`
- Роли и приватность — через `routes/ProtectedRole.jsx`
