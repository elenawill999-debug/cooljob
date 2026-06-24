import React from 'react';
import styles from './VacancyCardList.module.css';
import VacancyCard from '../../VacancyCard/VacancyCard.jsx';


const vacanciesInfo = [
    {
        company: 'Google',
        date: 'Сегодня',
        title: 'Senior React Developer',
        description: 'Работа над крупными международными проектами в команде профессионалов.',
    },
    {
        company: 'Яндекс',
        date: 'Вчера',
        title: 'Frontend-разработчик (Middle)',
        description: 'Разработка интерфейсов для такси и карт, удаленный формат.',
    },
    {
        company: 'SberTech',
        date: '2 дня назад',
        title: 'Менеджер по управлению финансами',
        description: 'Управление бюджетом департамента, отчетность и планирование в крупной компании.',
    },
];

function VacancyCardList() {
    return (
        <section className={styles.vacancy_list}>
            <div className={styles.container}>
                <h2 className={styles.title}>Новые вакансии</h2>

                <div className={styles.cards}>
                    {vacanciesInfo.map((item, index) => (
                        <VacancyCard key={index} info={item} />
                    ))}
                </div>
            </div>
        </section>
    );
}

export default VacancyCardList;