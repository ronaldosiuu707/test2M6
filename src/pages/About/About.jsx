import { useNavigate } from 'react-router-dom'

export default function About() {
  const navigate = useNavigate()

  return (
    <section className="about-page">
      <div className="about-intro">
        <div className="intro-text">
          <p>Наше приложение помогает организовать задачи, следить за прогрессом и достигать целей каждый день легко, удобно и без лишнего хаоса.</p>
          <button onClick={() => navigate('/')} type="button">Перейти к задачам</button>
        </div>
        <div aria-hidden="true" className="clipboard-illustration">
          <div className="clipboard-clip" />
          <div className="clipboard-sheet">
            <i>✓</i><i>✓</i><i>✓</i><i>✓</i>
            <span /><span /><span /><span />
          </div>
          <div className="illustration-spark spark-one">✦</div>
          <div className="illustration-spark spark-two">✦</div>
        </div>
      </div>

      <h1>Наши ценности</h1>
      <p className="about-subtitle">Коротко и ясно о том, что делает наше приложение удобным, полезным и незаменимым для вашего ежедневного планирования.</p>

      <div className="values">
        <article>
          <strong>01.</strong>
          <h3>Просто и эффективно</h3>
          <p>Наше приложение объединяет задачи и помогает организовать повседневные дела, экономя ваше время.</p>
        </article>
        <article>
          <strong>02.</strong>
          <h3>Умный трекинг</h3>
          <p>Система отслеживания помогает видеть прогресс, контролировать выполнение и структурировать задачи в одном месте.</p>
        </article>
        <article>
          <strong>03.</strong>
          <h3>Современный дизайн</h3>
          <p>Интерфейс, который приятно использовать: минимализм и удобные инструменты для планирования.</p>
        </article>
        <article>
          <strong>04.</strong>
          <h3>Персональные настройки</h3>
          <p>Гибкие настройки, напоминания и приоритеты помогут адаптировать приложение под ваш ритм.</p>
        </article>
      </div>
    </section>
  )
}
