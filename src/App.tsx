import './index.css'

function App() {
  return (
    <main className="min-h-screen overflow-hidden">
      <section className="mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-5 py-24 lg:grid-cols-[1.05fr_.95fr] lg:px-8">
        <div>
          <p className="text-sm font-black uppercase tracking-[0.28em] text-jade">
            ремонт · AI-заявка · Telegram-flow
          </p>

          <h1 className="mt-6 max-w-4xl text-5xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl">
            Ремонт квартир без хаоса, смет “на глаз” и потерянных заявок.
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-mist">
            RenovaFlow — демонстрационный бизнес-сайт для студии ремонта: квиз собирает вводные,
            AI-помощник объясняет этапы, а заявка уходит в Telegram уже с контекстом.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a href="#quiz" className="rounded-2xl bg-jade px-7 py-4 text-center text-sm font-black text-ink shadow-glow transition hover:-translate-y-1">
              Рассчитать проект
            </a>
            <a href="#cases" className="rounded-2xl border border-white/15 bg-white/[0.04] px-7 py-4 text-center text-sm font-black text-white transition hover:border-jade/40 hover:bg-jade/10">
              Смотреть кейсы
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-8 rounded-[3rem] bg-jade/10 blur-3xl" />

          <div className="card-hover relative rounded-[2.5rem] border border-white/10 bg-white/[0.05] p-6 shadow-soft">
            <div className="rounded-[2rem] border border-white/10 bg-graphite p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-black uppercase tracking-[0.22em] text-jade">
                  AI project assistant
                </p>
                <span className="rounded-full bg-jade/15 px-3 py-1 text-xs font-black text-jade">
                  online
                </span>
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
    </main>
  )
}

export default App
