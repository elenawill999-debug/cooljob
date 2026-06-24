import React from 'react';
import styles from './CategoryCard.module.css';

function CategoryCard({ cardInfo }) {
    return (
        <div className={styles.category_card}>
            <img src={cardInfo.url} alt={cardInfo.text} className={styles.icon} />
        </div>
    );
}

export default CategoryCard;