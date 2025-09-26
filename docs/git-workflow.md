# Git Workflow

## Ветки
- `main` — стабильные релизы
- `develop` — активная разработка
- `feature/*`, `fix/*`, `release/*`

## Коммиты
Формат Conventional Commits:
```
<type>(<scope>): <subject>
```
Примеры:
- `feat(navbar): add catalog menu`
- `fix(axios): refresh token on 401`

## PR/Review
- Малые атомарные PR
- Описание изменений и мотивации
- Скриншоты UI

## Релизы
- Теги по `vMAJOR.MINOR.PATCH`
- Чейнджлог на основе коммитов
