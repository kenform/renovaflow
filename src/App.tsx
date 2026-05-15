import { useMemo, useState } from 'react'
import './index.css'

const telegramUrl = 'https://t.me/kenform'

const services = [
  {
    title: 'Ремонт под ключ',
    text: 'От замера и сметы до чистовой отделки, финальной уборки и сдачи квартиры без хаоса.',
    tag: 'Full cycle',
  },
  {
    title: 'Дизайн-проект',
    text: 'Планировка, материалы, визуальная концепция и понятная база для ремонта до старта работ.',
    tag: 'Design',
  },
  {
    title: 'Черновой ремонт',
    text: 'Инженерия, электрика, сантехника, стены, полы и подготовка объекта под чистовую отделку.',
    tag: 'Base works',
  },
  {
    title: 'Коммерческие помещения',
    text: 'Офисы, студии, кабинеты и небольшие пространства, где важны сроки, бюджет и аккуратный вид.',
    tag: 'Business',
  },
]

const process = [
  ['01', 'Бриф', 'Квиз собирает тип объекта, площадь, уровень ремонта, бюджет и сроки.'],
  ['02', 'AI-подготовка', 'Ассистент объясняет этапы и помогает сформулировать понятную заявку.'],
  ['03', 'Смета', 'Менеджер получает контекст и быстрее готовит предварительную оценку.'],
  ['04', 'Замер', 'Команда уточняет объект, материалы, ограничения и реальные объёмы.'],
  ['05', 'Работы', 'Проект идёт по этапам: черновые работы, чистовая отделка, контроль качества.'],
  ['06', 'Сдача', 'Финальная проверка, фотоотчёт, передача объекта и рекомендации по уходу.'],
]

const cases = [
  {
    title: 'ЖК Северный парк',
    meta: '72 м² · ремонт под ключ',
    text: 'Семейная квартира с детской, рабочей зоной и спокойной светлой палитрой.',
  },
  {
    title: 'City Line Apartments',
    meta: '48 м² · дизайн + ремонт',
    text: 'Компактное пространство с дорогой визуальной подачей, скрытым хранением и акцентным светом.',
  },
  {
    title: 'Студия под аренду',
    meta: '31 м² · быстрый запуск',
    text: 'Практичный ремонт под сдачу: контроль бюджета, износостойкие материалы и понятные сроки.',
  },
]

const faq = [
  ['Можно ли заранее понять примерную стоимость?', 'Да. Квиз собирает основные вводные: площадь, тип объекта, уровень ремонта, бюджет и сроки. После этого менеджер может быстрее дать ориентир.'],
  ['AI-помощник настоящий?', 'Сейчас это frontend-demo для портфолио. Его можно подключить к реальному AI API, базе услуг, CRM или Telegram-боту.'],
  ['Куда отправляется заявка?', 'В демо-версии сайт копирует brief и открывает Telegram. В реальном проекте можно подключить Telegram Bot API, email или CRM.'],
  ['Можно адаптировать под реальную компанию?', 'Да. Структура подходит для студии ремонта, строительной компании, дизайн-бюро или локального бизнеса услуг.'],
]

function SectionLabel({ children }: { children: string }) {
  return <p className="text-sm font-black uppercase tracking-[0.28em] text-jade">{children}</p>
}

function App() {
  const [openFaq, setOpenFaq] = useState(0)
  const [quiz, setQuiz] = useState({
    type: 'Квартира',
    size: '60',
    level: 'Комфорт',
    budget: '1.5–2.5 млн ₽',
    deadline: '2–3 месяца',
  })

  const brief = useMemo(() => {
    return `Здравствуйте! Хочу обсудить ремонт. Тип объекта: ${quiz.type}. Площадь: ${quiz.size} м². Уровень: ${quiz.level}. Бюджет: ${quiz.budget}. Сроки: ${quiz.deadline}.`
  }, [quiz])

  const openTelegram = async () => {
    try {
      await navigator.clipboard.writeText(brief)
    } catch {}
    window.open(telegramUrl, '_blank')
  }

  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="renova-material-layer" />
      <div className="relative z-10">
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-ink/72 backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <a href="#" className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-2xl border border-jade/30 bg-jade/10 text-lg font-black text-jade shadow-glow">R</span>
            <span>
              <span className="block text-sm font-black uppercase tracking-[0.22em] text-white">RenovaFlow</span>
              <span className="block text-xs font-bold text-mist">Interior · Brief · Leads</span>
            </span>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-bold text-mist lg:flex">
            <a className="transition hover:text-white" href="#services">Услуги</a>
            <a className="transition hover:text-white" href="#quiz">Квиз</a>
            <a className="transition hover:text-white" href="#process">Процесс</a>
            <a className="transition hover:text-white" href="#visual">Визуал</a>
            <a className="transition hover:text-white" href="#cases">Кейсы</a>
            <a className="transition hover:text-white" href="#faq">FAQ</a>
          </nav>

          <button onClick={openTelegram} className="rounded-2xl border border-jade/35 bg-jade/10 px-5 py-3 text-sm font-black text-white transition hover:bg-jade/20">
            Заявка
          </button>
        </div>
      </header>

      <section className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-5 pb-20 pt-32 lg:grid-cols-[1.05fr_.95fr] lg:px-8">
        <div>
          <SectionLabel>interior studio · smart brief · warm premium</SectionLabel>
          <h1 className="mt-6 max-w-4xl text-5xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl">
            Ремонт квартир без хаоса, смет “на глаз” и потерянных заявок.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-mist">
            RenovaFlow — демонстрационный бизнес-сайт для студии ремонта: квиз собирает вводные, AI-помощник объясняет этапы, а заявка уходит в Telegram уже с контекстом.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a href="#quiz" className="rounded-2xl bg-jade px-7 py-4 text-center text-sm font-black text-ink shadow-[0_18px_50px_rgba(215,161,95,.20)] shadow-glow transition hover:-translate-y-1">
              Рассчитать проект
            </a>
            <a href="#cases" className="rounded-2xl border border-white/15 bg-white/[0.04] px-7 py-4 text-center text-sm font-black text-white transition hover:border-jade/40 hover:bg-jade/10">
              Смотреть кейсы
            </a>
          </div>

          <div className="mt-10 grid max-w-2xl grid-cols-3 gap-3">
            {[
              ['24ч', 'первичный ответ'],
              ['AI', 'brief-подготовка'],
              ['TG', 'заявка с контекстом'],
            ].map(([value, label]) => (
              <div key={value} className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                <p className="text-2xl font-black text-white">{value}</p>
                <p className="mt-1 text-sm font-bold text-mist">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-8 rounded-[3rem] bg-jade/10 blur-3xl" />
          <div className="card-hover relative rounded-[2.5rem] border border-white/10 bg-white/[0.05] p-6 shadow-soft">
            <div className="rounded-[2rem] border border-white/10 bg-graphite p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-black uppercase tracking-[0.22em] text-jade">renovation brief assistant</p>
                <span className="rounded-full bg-jade/15 px-3 py-1 text-xs font-black text-jade">online</span>
              </div>

              <div className="mt-6 space-y-4">
                <div className="max-w-[86%] rounded-3xl bg-white/[0.07] p-4 text-sm leading-6 text-mist">
                  Я помогу подготовить заявку: тип объекта, площадь, уровень ремонта, сроки и бюджет.
                </div>
                <div className="ml-auto max-w-[86%] rounded-3xl bg-jade/15 p-4 text-sm font-bold leading-6 text-white">
                  Нужен ремонт квартиры 60 м² в комфорт-сегменте.
                </div>
                <div className="max-w-[90%] rounded-3xl bg-white/[0.07] p-4 text-sm leading-6 text-mist">
                  Отлично. Я соберу вводные и передам менеджеру в Telegram для быстрой оценки.
                </div>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4">
              <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                <p className="text-3xl font-black text-white">5</p>
                <p className="mt-1 text-sm text-mist">параметров заявки</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
                <p className="text-3xl font-black text-white">TG</p>
                <p className="mt-1 text-sm text-mist">передача brief</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <SectionLabel>услуги</SectionLabel>
        <div className="mt-5 grid gap-8 lg:grid-cols-[.8fr_1.2fr]">
          <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
            Сайт сразу объясняет, что делает компания и почему ей можно доверять.
          </h2>
          <p className="text-lg leading-8 text-mist">
            Структура построена как коммерческая воронка: оффер, услуги, доверие, квиз, процесс, ответы на возражения и быстрый контакт.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {services.map((item) => (
            <article key={item.title} className="card-hover rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
              <p className="mb-8 inline-flex rounded-full border interior-chip px-3 py-1 text-xs font-black uppercase tracking-[0.16em] text-sand">{item.tag}</p>
              <h3 className="text-xl font-black text-white">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-mist">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="quiz" className="mx-auto grid max-w-7xl gap-8 px-5 py-20 lg:grid-cols-[.9fr_1.1fr] lg:px-8">
        <div>
          <SectionLabel>квиз заявки</SectionLabel>
          <h2 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-5xl">
            Заявка приходит не пустой, а уже с вводными по проекту.
          </h2>
          <p className="mt-6 text-lg leading-8 text-mist">
            Это frontend-демо механики, которую можно подключить к Telegram Bot API, CRM или email-уведомлениям.
          </p>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/[0.045] p-6 shadow-soft">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="text-sm font-bold text-mist">Тип объекта</span>
              <select value={quiz.type} onChange={(e) => setQuiz({ ...quiz, type: e.target.value })} className="mt-2 w-full rounded-2xl border border-white/10 bg-ink px-4 py-4 font-bold text-white">
                <option>Квартира</option>
                <option>Дом</option>
                <option>Офис</option>
                <option>Студия</option>
              </select>
            </label>

            <label className="block">
              <span className="text-sm font-bold text-mist">Площадь, м²</span>
              <input value={quiz.size} onChange={(e) => setQuiz({ ...quiz, size: e.target.value })} className="mt-2 w-full rounded-2xl border border-white/10 bg-ink px-4 py-4 font-bold text-white" />
            </label>

            <label className="block">
              <span className="text-sm font-bold text-mist">Уровень ремонта</span>
              <select value={quiz.level} onChange={(e) => setQuiz({ ...quiz, level: e.target.value })} className="mt-2 w-full rounded-2xl border border-white/10 bg-ink px-4 py-4 font-bold text-white">
                <option>Базовый</option>
                <option>Комфорт</option>
                <option>Премиум</option>
              </select>
            </label>

            <label className="block">
              <span className="text-sm font-bold text-mist">Бюджет</span>
              <select value={quiz.budget} onChange={(e) => setQuiz({ ...quiz, budget: e.target.value })} className="mt-2 w-full rounded-2xl border border-white/10 bg-ink px-4 py-4 font-bold text-white">
                <option>до 1 млн ₽</option>
                <option>1.5–2.5 млн ₽</option>
                <option>2.5–5 млн ₽</option>
                <option>нужна оценка</option>
              </select>
            </label>

            <label className="block sm:col-span-2">
              <span className="text-sm font-bold text-mist">Сроки</span>
              <select value={quiz.deadline} onChange={(e) => setQuiz({ ...quiz, deadline: e.target.value })} className="mt-2 w-full rounded-2xl border border-white/10 bg-ink px-4 py-4 font-bold text-white">
                <option>1 месяц</option>
                <option>2–3 месяца</option>
                <option>3–6 месяцев</option>
                <option>Пока изучаю варианты</option>
              </select>
            </label>
          </div>

          <div className="mt-6 rounded-3xl border border-jade/20 bg-jade/10 p-5">
            <p className="text-sm font-black uppercase tracking-[0.2em] text-jade">Собранный brief</p>
            <p className="mt-3 text-sm leading-7 text-white">{brief}</p>
          </div>

          <button onClick={openTelegram} className="mt-6 w-full rounded-2xl bg-jade px-7 py-5 text-sm font-black text-ink shadow-[0_18px_50px_rgba(215,161,95,.20)] transition hover:-translate-y-1">
            Скопировать brief и открыть Telegram
          </button>
        </div>
      </section>

      <section id="process" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <SectionLabel>процесс</SectionLabel>
        <h2 className="mt-5 max-w-4xl text-4xl font-black tracking-tight text-white sm:text-5xl">
          От первого клика до понятной заявки менеджеру.
        </h2>

        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {process.map(([num, title, text]) => (
            <article key={num} className="card-hover rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
              <p className="text-sm font-black text-jade">{num}</p>
              <h3 className="mt-8 text-xl font-black text-white">{title}</h3>
              <p className="mt-4 text-sm leading-7 text-mist">{text}</p>
            </article>
          ))}
        </div>
      </section>


      <section id="visual" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <SectionLabel>визуальная система</SectionLabel>
        <div className="mt-5 grid gap-8 lg:grid-cols-[.85fr_1.15fr]">
          <div>
            <h2 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
              Не просто форма заявки, а ощущение студии, которая держит ремонт под контролем.
            </h2>
            <p className="mt-6 text-lg leading-8 text-mist">
              Для портфолио здесь показана логика будущего коммерческого сайта: визуальный план, материалы, этапность и “до/после” как элементы доверия.
            </p>
          </div>

          <div className="grid gap-5">
            <div className="before-after-panel overflow-hidden rounded-[2rem] border border-white/10 p-5 shadow-soft">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-[1.5rem] border border-white/10 bg-black/25 p-5">
                  <p className="text-xs font-black uppercase tracking-[0.22em] text-sand">before</p>
                  <div className="mt-8 h-40 rounded-3xl bg-[linear-gradient(135deg,#1a1511,#0c0907)] border border-white/10" />
                  <p className="mt-4 text-sm leading-7 text-mist">Разрозненные вводные, примерные ожидания и непонятный бюджет.</p>
                </div>
                <div className="rounded-[1.5rem] border border-sand/25 bg-sand/10 p-5">
                  <p className="text-xs font-black uppercase tracking-[0.22em] text-sand">after</p>
                  <div className="mt-8 h-40 rounded-3xl bg-[radial-gradient(circle_at_35%_20%,rgba(234,215,176,.22),transparent_28%),linear-gradient(135deg,#382416,#140d09)] border border-sand/20" />
                  <p className="mt-4 text-sm leading-7 text-mist">Собранный brief, понятный сценарий, заявка в Telegram и быстрый старт общения.</p>
                </div>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-[1.1fr_.9fr]">
              <div className="plan-grid rounded-[2rem] border border-white/10 p-6">
                <p className="text-xs font-black uppercase tracking-[0.22em] text-sand">smart plan</p>
                <div className="mt-8 grid grid-cols-3 gap-3">
                  {['Кухня', 'Гостиная', 'Спальня', 'Санузел', 'Холл', 'Балкон'].map((room) => (
                    <div key={room} className="rounded-2xl border border-sand/20 bg-black/25 p-4 text-sm font-black text-white">{room}</div>
                  ))}
                </div>
              </div>

              <div className="rounded-[2rem] border border-white/10 bg-white/[0.035] p-6">
                <p className="text-xs font-black uppercase tracking-[0.22em] text-sand">materials</p>
                <div className="mt-8 grid grid-cols-2 gap-4">
                  {[
                    ['Дуб', 'bg-[#8b5e35]'],
                    ['Камень', 'bg-[#c4b8a3]'],
                    ['Графит', 'bg-[#24201d]'],
                    ['Латунь', 'bg-[#d7a15f]'],
                  ].map(([name, color]) => (
                    <div key={name} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-black/20 p-3">
                      <span className={`material-dot h-9 w-9 rounded-full ${color}`} />
                      <span className="text-sm font-black text-white">{name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="cases" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <SectionLabel>демо-кейсы</SectionLabel>
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {cases.map((item) => (
            <article key={item.title} className="card-hover overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04]">
              <div className="interior-case-visual"><span className="absolute left-6 top-6 rounded-full border border-sand/20 bg-ink/55 px-3 py-1 text-xs font-black uppercase tracking-[0.18em] text-sand">interior preview</span></div>
              <div className="p-6">
                <p className="text-xs font-black uppercase tracking-[0.22em] text-sand">{item.meta}</p>
                <h3 className="mt-4 text-2xl font-black text-white">{item.title}</h3>
                <p className="mt-4 text-sm leading-7 text-mist">{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="grid gap-5 lg:grid-cols-4">
          {[
            ['Прозрачная смета', 'Структура заявки помогает быстрее оценить бюджет и избежать пустых созвонов.'],
            ['Контроль сроков', 'Процесс разбит на этапы, чтобы клиент понимал, что происходит дальше.'],
            ['Фотоотчёты', 'Для реального проекта можно добавить личный кабинет или Telegram-отчёты.'],
            ['AI-ready логика', 'Сайт уже спроектирован так, чтобы позже подключить настоящего ассистента.'],
          ].map(([title, text]) => (
            <article key={title} className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6">
              <h3 className="text-lg font-black text-white">{title}</h3>
              <p className="mt-4 text-sm leading-7 text-mist">{text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="faq" className="mx-auto grid max-w-7xl gap-8 px-5 py-20 lg:grid-cols-[.8fr_1.2fr] lg:px-8">
        <div>
          <SectionLabel>FAQ</SectionLabel>
          <h2 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-5xl">
            Вопросы, которые закрывают сомнения до заявки.
          </h2>
        </div>

        <div className="space-y-4">
          {faq.map(([question, answer], index) => (
            <article key={question} className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.04]">
              <button onClick={() => setOpenFaq(openFaq === index ? -1 : index)} className="flex w-full items-center justify-between gap-5 px-6 py-5 text-left">
                <span className="text-lg font-black text-white">{question}</span>
                <span className="text-3xl text-jade">{openFaq === index ? '×' : '+'}</span>
              </button>
              {openFaq === index && <p className="px-6 pb-6 text-base leading-8 text-mist">{answer}</p>}
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="rounded-[2.5rem] border border-jade/20 bg-jade/10 p-8 text-center sm:p-12">
          <SectionLabel>контакт</SectionLabel>
          <h2 className="mx-auto mt-5 max-w-4xl text-4xl font-black tracking-tight text-white sm:text-6xl">
            Готовы обсудить ремонт без хаоса?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-mist">
            Нажмите кнопку — brief скопируется, а Telegram откроется для быстрой отправки заявки.
          </p>
          <button onClick={openTelegram} className="mt-8 rounded-2xl bg-jade px-8 py-5 text-sm font-black text-ink shadow-[0_18px_50px_rgba(215,161,95,.20)] transition hover:-translate-y-1">
            Скопировать brief и открыть Telegram
          </button>
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-10 text-center text-sm font-bold text-mist">
        RenovaFlow · AI-ready business website · demo portfolio case
      </footer>
      </div>
    </main>
  )
}

export default App
