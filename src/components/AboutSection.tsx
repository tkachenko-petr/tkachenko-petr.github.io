const highlights = [
  {
    title: 'Проекти\u00adрование',
    description: 'Изучаю задачу, формирую требования и продумываю пользовательские сценарии.',
    icon: 'M8 3h8v5H8zM3 16h6v5H3zm12 0h6v5h-6zM12 8v4m-6 4v-4h12v4',
  },
  {
    title: 'Разработка',
    description: 'Создаю интерфейсы, реализую бизнес-логику и взаимодействие с сервером.',
    icon: 'm8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18',
  },
  {
    title: 'Адаптивность',
    description: 'Обеспечиваю удобство использования на компьютерах и смартфонах.',
    icon: 'M9 17H4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h16a1 1 0 0 1 1 1v3M6 20h3m4-9h7a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-8a1 1 0 0 1 1-1m3 7h1',
  },
  {
    title: 'Проверка качества',
    description: 'Проверяю функциональность, обработку ошибок и работу сайта перед публикацией.',
    icon: 'M20 11v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9m-7 8 4 4 9-10',
  },
]

export function AboutSection() {
  return (
    <section id="about" className="about-section" aria-labelledby="about-title" tabIndex={-1}>
      <header className="about-heading" data-scroll-reveal>
        <p className="about-eyebrow text-caption text-muted">Обо мне</p>
        <h2 id="about-title">Разра&shy;ботка с внима&shy;нием к деталям</h2>
      </header>
      <div className="about-grid">
        <div className="about-card about-bio text-body text-muted" data-scroll-reveal>
          <p>Я — <strong>Ткаченко Пётр</strong>, веб-разработчик. Создаю адаптивные сайты и веб-приложения с помощью современных технологий и ИИ-инструментов, включая ChatGPT и Codex.</p>
          <p>Проектирую пользовательские сценарии, разрабатываю интерфейсы, реализую бизнес-логику, работаю с серверным API и базами данных.</p>
          <p>В процессе разработки уделяю внимание удобству использования, тестированию, безопасности и качеству реализации. Имею практический опыт развёртывания веб-приложений на сервере.</p>
        </div>
        <ul className="about-highlights" role="list">
          {highlights.map(({ title, description, icon }) => (
            <li className="about-card about-highlight" key={title} data-scroll-reveal>
              <span className="about-icon" aria-hidden="true">
                <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d={icon} />
                </svg>
              </span>
              <div>
                <h3>{title}</h3>
                <p className="text-muted">{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
