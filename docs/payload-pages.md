# Перенос страниц JMF в Payload CMS

## Задача для разработчика

Подключи Payload CMS к существующему сайту JMF на Next.js App Router.
Начни с /donate. Сохрани адрес страницы, оформление и адаптивную вёрстку.
Редактор должен иметь возможность менять содержимое без правок TSX,
сохранять черновик, просматривать результат и публиковать его.

Перед установкой проверь совместимость версий Next.js и Payload.
Сохрани существующие маршруты сайта. Для страниц с готовой вёрсткой
оставь их page.tsx и получай данные по фиксированному slug на сервере.
Не добавляй второй Container внутри SitePageLayout.

## Поля коллекции Pages

| Поле            | Тип            | Назначение                                             |
| --------------- | -------------- | ------------------------------------------------------ |
| title           | text           | Заголовок баннера и подпись в хлебных крошках          |
| slug            | text           | Уникальный ключ без слеша, для Donate закрепить donate |
| backgroundImage | upload → media | Фон баннера                                            |
| content         | richText       | Заголовки, абзацы, выделение, ссылки и списки          |
| donation        | group          | Поля пожертвований, видны только для donate            |

Для content используй Lexical. Поддержи вывод заголовка H2 и жирного
текста в стилях сайта. Передавай title и URL изображения в SitePageLayout.
В DonatePage сначала выведи content единым блоком, затем donation.
Оставь расположение элементов, стили, иконку и компонент Button в React.
Проверяй, что ссылка пожертвования ведёт на разрешённый HTTPS-домен.
Доступ к изменению ссылки и платёжных реквизитов дай только уполномоченным
пользователям.

## Первая запись для Pages

- title — Donate
- slug — donate
- backgroundImage — загрузить web/public/images/backgrounds/donate-bg.webp

### Текст для поля content

Первая строка ниже — заголовок H2. Сохрани разбиение на абзацы и
выделение жирным. При автоматическом импорте преобразуй текст в формат
Lexical, чтобы символы Markdown не отображались на странице.

## Thank you for your interest in contributing to our work in the region.

**Your donation will directly support vulnerable populations in Armenia.**
With your help, we are implementing **27 active programs** that reach
more than 45,000 people.

These initiatives provide **essential assistance, foster economic
resilience, and invest in the leadership of young people** striving to
create a better future. Your generosity strengthens communities facing
the lasting effects of conflict and economic instability.

Thank you once again for your incredible generosity and for being a
shining light in the lives of those who need it most.

### Поля группы donation

| Поле             | Значение                                                    |
| ---------------- | ----------------------------------------------------------- |
| intro            | Please see the options to contribute below:                 |
| onlineTitle      | Give online                                                 |
| buttonLabel      | Donate through PC(USA)                                      |
| buttonUrl        | https://pma.pcusa.org/donate/make-a-gift/gift-info/E051792/ |
| checkTitle       | Give by check                                               |
| checkInstruction | Mail a check to:                                            |
| mailingAddress   | PC(USA) P.O. Box 643700 Pittsburgh, PA 15264                |

Покажи intro один раз перед обоими способами пожертвования. На широком
экране оставь варианты рядом, на телефоне расположи их друг под другом.

## Публикация и проверка

1. Включи версии и черновики для Pages. Ограничь просмотр черновиков
   авторизованными редакторами. Публично отдавай только опубликованные
   данные. Настрой предпросмотр в существующей вёрстке сайта.
2. При публикации и снятии с публикации обновляй кеш нужного маршрута.
   Повторный импорт не должен перезаписывать ручные правки редактора.
3. Сохрани изменение заголовка как черновик. Убедись, что оно видно
   в предпросмотре и скрыто от посетителей. После публикации проверь
   изменение на /donate без пересборки сайта. Проверь адрес, URL кнопки,
   пробелы у жирного текста и отображение на телефоне.
4. Для следующих страниц переиспользуй общие поля Pages. Для Donors and
   Partners перенеси logos.json и donors.json в упорядоченные массивы
   логотипов и имён. Сохрани Slider и DonorList. Если потребуется менять
   порядок целых секций, добавь поле blocks с разрешёнными типами секций.

## Как редактору изменить Donate после подключения

1. Войди в /admin и открой Pages → Donate.
2. В content измени текст и выделения. Для изменения кнопки открой
   donation и отредактируй buttonLabel или buttonUrl. Почтовый адрес
   хранится отдельно в mailingAddress.
3. Сохрани черновик, открой предпросмотр, проверь текст и адрес ссылки.
4. Опубликуй запись и проверь /donate в окне без авторизации.

## Оформление текста на сайте

Для вывода поля content используй класс rich-text на корневом элементе
отрендеренного текста. Стили подключены в web/src/app/rich-text.css.
Оставь кнопки, формы и остальные интерактивные блоки за его пределами.

- H1 уже есть в баннере. Начинай заголовки текста с H2.
- Новый абзац выводи как p, перенос внутри абзаца как br.
- Для списков используй ul и ol, для цитаты — blockquote.
- Для выделения фоном используй mark. Для фирменных цветов передавай
  класс rich-text__primary или rich-text__accent на span.
- При подключении редактора отдельно настрой выбор этих форматов
  и их преобразование в HTML. Не сохраняй произвольные стили из вставки.
