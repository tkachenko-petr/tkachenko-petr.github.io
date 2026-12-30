import { useLayoutEffect, useRef } from 'react'
import { SiteLayout } from '../components/SiteLayout'
import { ImagePreview } from '../components/Lightbox'
import { ProjectActions } from '../components/ProjectCard'
import { cleaningProject as project } from '../data/projects'
import mobile from '../assets/cleaning/mobile.png'
import calculator from '../assets/cleaning/calculator.png'
import form from '../assets/cleaning/form.png'
import crm from '../assets/cleaning/crm.png'
import request from '../assets/cleaning/request.png'
import './case.css'

const images = [
  project.screenshot,
  { src: mobile, width: 390, height: 949, caption: 'Главная на смартфоне', alt: 'Мобильное меню и кнопки расчёта и заявки под заголовком' },
  { src: calculator, width: 1440, height: 1040, caption: 'Калькулятор с расшифровкой цены', alt: 'Расчёт уборки 40 м² с дополнительной чисткой духовки' },
  { src: form, width: 1440, height: 1540, caption: 'Заявка с готовым расчётом', alt: 'Тестовая форма заявки с параметрами уборки, итоговой стоимостью 5 200 ₽ и полями для связи' },
  { src: crm, width: 1440, height: 960, caption: 'Кабинет менеджера · Обзор заявок', alt: 'Сводка CRM по статусам заявок и состоянию уведомлений' },
  { src: request, width: 1440, height: 1081, caption: 'Карточка тестовой заявки', alt: 'Тестовый заказ на 4 400 ₽ в CRM, назначение менеджера и история заявки' },
]

function ReadingProgress() {
  const bar = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const root = document.documentElement
    let frame = 0

    function update() {
      frame = 0
      const range = root.scrollHeight - root.clientHeight
      const fraction = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0
      if (bar.current) bar.current.style.transform = `scaleX(${fraction})`
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }

    const observer = new ResizeObserver(schedule)
    observer.observe(document.body)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    window.addEventListener('pageshow', schedule)
    update()
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      window.removeEventListener('pageshow', schedule)
      cancelAnimationFrame(frame)
    }
  }, [])

  return <div ref={bar} className="reading-progress" aria-hidden="true" />
}

function BackLink() {
  return <a className="case-back" href="/#projects">← К избранным проектам</a>
}

export default function CleaningServicePage() {
  return (
    <SiteLayout isCase>
      <ReadingProgress />
      <article id="home" className="case" tabIndex={-1}>
        <BackLink />
        <header className="case-hero">
          <div className="intro-enter intro-title">
            <div className="project-meta text-caption">
              <span className="project-kind">{project.kind}</span>
              <span className="text-muted">{project.status}</span>
            </div>
            <h1>Чисто <span>и Ясно</span></h1>
            <p className="text-body">Сайт клининговой компании в Казани. Посетитель рассчитывает стоимость уборки, а менеджер ведёт заявку в закрытой CRM.</p>
            <ProjectActions project={project} showCase={false} />
            <p className="project-note">Демо не принимает реальные заказы. Серверная часть и CRM закрыты и к демоверсии не подключены.</p>
          </div>
          <div className="glass-card case-cover">
            <ImagePreview images={images} index={0} eager />
          </div>
          <p className="scroll-hint">
            Прокручивайте вниз, чтобы изучить все этапы создания проекта
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m5 4 7 6 7-6" />
              <path d="m5 12 7 6 7-6" />
            </svg>
          </p>
        </header>

        <section className="case-pair case-design">
          <div data-scroll-reveal>
            <h2>Задача и решение</h2>
            <p>По условиям проекта посетителю нужно выбрать услугу и узнать примерную цену до звонка. Сотруднику важно видеть, что именно заказали и кто отвечает за заявку.</p>
            <p>Я связал каталог с калькулятором и формой. В полной версии параметры уборки попадают в карточку менеджера, поэтому клиенту не приходится повторять детали заказа.</p>
            <h3>Интерфейс и адаптивность</h3>
            <p>В основе Fresh Clean — светлый фон, бирюзовые акценты и фотографии интерьеров. На смартфоне навигация сворачивается в меню, а кнопки расчёта и заявки остаются на первом экране. Галерея «До и после» помогает сравнить результат уборки.</p>
          </div>
          <div className="case-phone" data-scroll-reveal><ImagePreview images={images} index={1} /></div>
        </section>

        <div id="journey">
          <section className="case-pair">
            <div data-scroll-reveal>
              <h2>Кальку&shy;лятор стои&shy;мости</h2>
              <p>Посетитель выбирает тип уборки и вводит площадь. Калькулятор применяет тариф, учитывает минимальную стоимость и отдельно показывает доплаты.</p>
              <div className="glass-card calculation">
                <strong>Пример расчёта для 40 м²</strong>
                <p>Поддерживающая уборка <b>4 400 ₽</b></p>
                <p>Чистка духовки <b>+ 800 ₽</b></p>
                <p>Предварительно <b>5 200 ₽</b></p>
              </div>
              <p>Для нестандартных окон цену уточняет менеджер. Выбранные услуги и известная сумма переходят в заявку.</p>
            </div>
            <ImagePreview images={images} index={2} reveal />
          </section>
          <section className="case-pair case-form">
            <div data-scroll-reveal>
              <h2>Оформ&shy;ление заявки</h2>
              <ol className="case-steps">
                <li><strong>После расчёта</strong>Клиент проверяет состав заказа и оставляет контакты.</li>
                <li><strong>Быстрая заявка</strong>Можно сразу запросить обратный звонок без расчёта цены.</li>
                <li><strong>Индиви&shy;дуальный расчёт</strong>Менеджер уточняет условия и стоимость нестандартных работ.</li>
              </ol>
              <p>Форма проверяет имя и телефон, подсказывает, что исправить, и защищает от повторного нажатия. В публичной версии отправка только имитируется.</p>
            </div>
            <ImagePreview images={images} index={3} reveal />
          </section>
        </div>

        <section id="crm">
          <h2 data-scroll-reveal>Закрытая CRM</h2>
          <div className="case-columns">
            <p data-scroll-reveal>После авторизации менеджер видит сводку и список заявок. Поиск и фильтры помогают найти заказ, взять его в работу и изменить статус.</p>
            <p data-scroll-reveal>Карточка сохраняет параметры уборки и историю изменений. Права зависят от роли сотрудника. Управление сотрудниками доступно только с соответствующими правами.</p>
            <ImagePreview images={images} index={4} reveal />
            <ImagePreview images={images} index={5} reveal />
          </div>
          <p data-scroll-reveal className="project-note">На снимках вымышленные данные. В CRM показан отдельный тестовый заказ без чистки духовки. Рабочая CRM и её исходный код публично не предоставляются.</p>
        </section>

        <div id="engineering">
          <section>
            <h2 data-scroll-reveal>Как устроена сервер&shy;ная часть</h2>
            <figure className="glass-card case-flow">
              <figcaption>Полная закрытая версия · Публичное демо работает отдельно</figcaption>
              <div className="flow-map">
                <div><strong>Сайт</strong><small>Заявка клиента</small></div>
                <span aria-hidden="true">→</span>
                <div><strong>REST API</strong><small>Node.js · Fastify</small></div>
                <span aria-hidden="true">↔</span>
                <div><strong>PostgreSQL</strong><small>Заявки и история</small></div>
                <div className="flow-crm"><span aria-hidden="true">↕</span><strong>CRM</strong><small>Кабинет менеджера</small></div>
              </div>
            </figure>
            <p data-scroll-reveal>Сайт и CRM обращаются к API. Сервер повторно проверяет данные и пересчитывает цену. При повторной отправке одной заявки он не создаёт дубликат. Доступ к данным в PostgreSQL зависит от прав сотрудника. Для очереди уведомлений используются демонстрационные адаптеры без внешней отправки.</p>
          </section>
          <section>
            <h2 data-scroll-reveal>Реали&shy;зация проекта</h2>
            <p data-scroll-reveal>Самостоятельно выполнил полный цикл создания веб-приложения — от идеи и проектирования до разработки, тестирования и публикации. Использовал ChatGPT и Codex для ускорения разработки.</p>
            <ol className="case-work" role="list">
              <li className="glass-card">
                <h3>Проекти&shy;рование</h3>
                <p>Сформулировал функциональные требования, проработал пользовательские сценарии, архитектуру приложения и визуальную концепцию.</p>
              </li>
              <li className="glass-card">
                <h3>Разра&shy;ботка и контроль качества</h3>
                <p>Организовал поэтапную разработку с помощью ИИ-ассистентов. Ставил задачи, контролировал изменения кода, тестировал функциональность и добивался устранения выявленных ошибок.</p>
              </li>
              <li className="glass-card">
                <h3>Запуск и публи&shy;кация</h3>
                <p>Развернул полную версию приложения на VPS, проверил её работу и подготовил отдельную публичную демоверсию проекта.</p>
              </li>
            </ol>
          </section>
          <section className="case-infra">
            <h2 data-scroll-reveal>Инфра&shy;структура и развёр&shy;тывание</h2>
            <p data-scroll-reveal>Настроил сервер на Ubuntu, запустил приложение в Docker, настроил Nginx, DNS и HTTPS с сертификатом Let's Encrypt. Проверил процесс обновления приложения через GitHub.</p>
            <p data-scroll-reveal>После завершения технической проверки временный сервер был удалён. Публичная демоверсия размещена на GitHub Pages.</p>
            <ul data-scroll-reveal className="project-stack" role="list" aria-label="Инфраструктура">
              {['VPS', 'Ubuntu', 'Docker', 'Nginx', 'DNS', 'HTTPS', 'GitHub Pages'].map(tag => <li key={tag}>{tag}</li>)}
            </ul>
          </section>
          <section>
            <h2 data-scroll-reveal>Результат</h2>
            <p data-scroll-reveal>Интерфейс можно попробовать онлайн, а полная версия с API, базой данных и CRM доступна мне для локальной работы.</p>
            <div className="case-stats">
              <div className="glass-card"><strong>3</strong>Сценария оформления заявки</div>
              <div className="glass-card"><strong>1&nbsp;262</strong>Автоматические проверки пройдены</div>
              <div className="glass-card"><strong>29</strong>Миграций PostgreSQL проверено</div>
            </div>
            <p data-scroll-reveal>При комплексной приёмке полной версии проекта успешно проверены пользовательский интерфейс, серверная логика, база данных и основные сценарии работы. При тестовом развёртывании серверной части проверены миграции PostgreSQL.</p>
          </section>
        </div>
        <section className="glass-card case-cta">
          <h2>Хотите похожий проект?</h2>
          <p>Расскажите о своей задаче — обсудим возможности реализации.</p>
          <a className="button button-primary" href="/#contacts">Обсудим ваш проект</a>
          <BackLink />
        </section>
      </article>
    </SiteLayout>
  )
}
