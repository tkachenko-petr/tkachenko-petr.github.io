import cleaningScreenshot from '../assets/cleaning-service.webp'
import expenseScreenshot from '../assets/moi-raskhody-demo.jpg'

export type Project = {
  id: string
  title: string
  kind: string
  description: string
  features: readonly string[]
  technologies: readonly string[]
  status?: string
  repositoryLabel?: string
  note?: string
  caseUrl?: string
  demoUrl: string
  repositoryUrl?: string
  screenshot: {
    src: string
    alt: string
    caption: string
    width: number
    height: number
  }
}

export const cleaningProject = {
  id: 'cleaning-service',
  caseUrl: '/projects/cleaning-service/',
  title: 'Чисто и Ясно',
  kind: 'Сайт услуг · Fullstack',
  status: 'Демонстрационный проект по сценарию работы клининговой компании',
  description: 'Адаптивный сайт клининговой компании с интерактивным калькулятором стоимости, формой заявки и закрытой CRM. Проект прошёл полный цикл разработки от брифа до развёртывания на сервере.',
  features: [
    'Интерактивный калькулятор стоимости',
    'Три сценария оформления заявки',
    'Галерея «До и после»',
    'Серверное API и база данных',
    'Закрытая CRM для управления заявками',
    'Адаптивный интерфейс',
  ],
  technologies: ['React', 'TypeScript', 'Vite', 'Fastify', 'PostgreSQL', 'Docker'],
  demoUrl: 'https://tkachenko-petr.github.io/cleaning-service-demo/',
  repositoryUrl: 'https://github.com/tkachenko-petr/cleaning-service-demo',
  repositoryLabel: 'Исходный код демоверсии',
  note: 'Демо не принимает реальные заказы. Серверная часть и CRM представлены в описании проекта.',
  screenshot: {
    src: cleaningScreenshot,
    alt: 'Главная страница сайта клининговой компании «Чисто и Ясно»',
    caption: 'Главная страница сайта клининговой компании',
    width: 1440,
    height: 608,
  },
} satisfies Project

export const projects: readonly Project[] = [
  cleaningProject,
  {
    id: 'moi-raskhody',
    title: 'Мои расходы',
    kind: 'Веб-приложение',
    description: 'Веб-приложение для учёта личных расходов, управления записями и анализа трат',
    features: [
      'Добавление и редактирование расходов',
      'Категории и фильтрация',
      'Статистика и отчёты по категориям',
      'Экспорт CSV',
      'Резервное копирование и восстановление JSON',
      'Сохранение данных в браузере',
    ],
    technologies: ['React', 'TypeScript', 'Vite', 'CSS'],
    demoUrl: 'https://tkachenko-petr.github.io/moi-raskhody-demo/?demo=1',
    screenshot: {
      src: expenseScreenshot,
      alt: 'Интерфейс «Мои расходы» с итогами и диаграммой расходов по категориям',
      caption: 'Снимок приложения с демонстрационными данными',
      width: 1105,
      height: 750,
    },
  },
]
