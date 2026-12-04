import { useState } from 'react'

const initialTasks = [
    { id: 1, title: 'Купить хлеб', description: 'Купить свежий хлеб в ближайшем магазине, выбрать белый и зерновой.', priority: 'High' },
    { id: 2, title: 'Выполнить дз', description: 'Выполнить домашнее задание по математике и проверить ответы.', priority: 'Normal' },
    { id: 3, title: 'Сделать уборку', description: 'Помыть полы, протереть пыль и навести порядок в комнате.', priority: 'Middle' },
    { id: 4, title: 'Приготовить обед', description: 'Приготовить вкусный и полезный обед для всей семьи.', priority: 'Normal' },
    { id: 5, title: 'Купить хлеб', description: 'Зайти в магазин после работы и купить хлеб к ужину.', priority: 'High' },
    { id: 6, title: 'Выполнить дз', description: 'Закончить задания по английскому языку.', priority: 'Normal' },
    { id: 7, title: 'Сделать уборку', description: 'Разобрать вещи и убрать рабочий стол.', priority: 'Middle' },
    { id: 8, title: 'Приготовить обед', description: 'Приготовить обед по любимому рецепту.', priority: 'Normal' },
]

export default function TaskManager() {
    const [tasks, setTasks] = useState(initialTasks)
    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [priority, setPriority] = useState('Normal')
    const [filter, setFilter] = useState('Все')

    const visibleTasks = filter === 'Все'
        ? tasks
        : tasks.filter((task) => task.priority === filter)

    function createTask(event) {
        event.preventDefault()
        setTasks((currentTasks) => [
            ...currentTasks,
            {
                id: Math.max(0, ...currentTasks.map((task) => task.id)) + 1,
                title: title.trim(),
                description: description.trim(),
                priority,
            },
        ])
        setTitle('')
        setDescription('')
        setPriority('Normal')
    }

    function deleteTask(id) {
        setTasks((currentTasks) => currentTasks.filter((task) => task.id !== id))
    }

    return (
        <section className="tasks-page">
            <h2>Задачи</h2>
            <h2 className="form-title">Форма добавления</h2>

            <form className="task-form" onSubmit={createTask}>
                <div className="form-grid">
                    <div className="field">
                        <input
                            aria-label="Название задачи"
                            onChange={(event) => setTitle(event.target.value)}
                            placeholder="Название"
                            required
                            value={title}
                        />
                        <small>*Укажите название</small>
                    </div>
                    <div className="field">
                        <input
                            aria-label="Описание задачи"
                            onChange={(event) => setDescription(event.target.value)}
                            placeholder="Описание"
                            required
                            value={description}
                        />
                        <small>*Укажите описание</small>
                    </div>
                    <div className="field">
                        <div aria-label="Приоритет" className="priority-select">
                            {['Normal', 'Middle', 'High'].map((option) => (
                                <button
                                    aria-pressed={priority === option}
                                    className={`priority-option ${option}${priority === option ? ' chosen' : ''}`}
                                    key={option}
                                    onClick={() => setPriority(option)}
                                    type="button"
                                >
                                    {option}
                                </button>
                            ))}
                        </div>
                        <small>*Укажите приоритет</small>
                    </div>
                </div>
                <button className="create" type="submit">Создать задачу</button>
            </form>

            <div className="list-header">
                <h2>Список задач</h2>
                <select
                    aria-label="Фильтр задач"
                    onChange={(event) => setFilter(event.target.value)}
                    value={filter}
                >
                    {['Все', 'Normal', 'Middle', 'High'].map((option) => (
                        <option key={option} value={option}>{option === 'Все' ? 'Фильтры' : option}</option>
                    ))}
                </select>
            </div>

            <div className="task-grid">
                {visibleTasks.map((task) => (
                    <article className="task-card" key={task.id}>
                        <span className={`badge ${task.priority}`}>{task.priority}</span>
                        <div className="task-description">
                            <b>№{task.id}</b> {task.title}
                            <p>{task.description}</p>
                        </div>
                        <div className="task-actions">
                            <button onClick={() => window.alert(`${task.title}\n\n${task.description}`)} type="button">Открыть</button>
                            <button onClick={() => deleteTask(task.id)} type="button">Удалить</button>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    );
}
