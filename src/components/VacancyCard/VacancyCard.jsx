import React from 'react';
import styles from './VacancyCard.module.css';

// Компонент принимает данные одной вакансии (info)
function VacancyCard({ info }) {
    return (
        <div className={styles.vacancy_card}>
            <div className={styles.header}>
                <span className={styles.company}>{info.company}</span>
                <span className={styles.date}>{info.date}</span>
            </div>
            <h3 className={styles.title}>{info.title}</h3>
            <p className={styles.description}>{info.description}</p>
        </div>
    );
}

export default VacancyCard;