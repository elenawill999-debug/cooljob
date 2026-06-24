import React from 'react';
import styles from './CategoryCardList.module.css';
import CategoryCard from '../CategoryCard/CategoryCard.jsx';

import FinanceIcon from '../../assets/Finance.svg';
import CarIcon from '../../assets/Car.svg';
import DesignIcon from '../../assets/Design.svg';
import RestaurantIcon from '../../assets/Restaurant.svg';
import MedicineIcon from '../../assets/Medicine.svg';
import MediaIcon from '../../assets/Media.svg';
import SupportIcon from '../../assets/Support.svg';
import ManagementIcon from '../../assets/Management.svg';
import SalesIcon from '../../assets/Sales.svg';
import ArrowIcon from '../../assets/Arrow.svg';

const cardInfo = [
    { text: 'Финансы', url: FinanceIcon },
    { text: 'Грузоперевозки', url: CarIcon },
    { text: 'Дизайн', url: DesignIcon },
    { text: 'Ресторанный бизнес', url: RestaurantIcon },
    { text: 'Медицина', url: MedicineIcon },
    { text: 'Мультимедиа', url: MediaIcon },
    { text: 'Служба поддержки', url: SupportIcon },
    { text: 'Менеджмент', url: ManagementIcon },
    { text: 'Продажи', url: SalesIcon },
];

function CategoryCardList() {
    return (
        <section className={styles.category_card_list}>
            <div className={styles.container}>
                <h2 className={styles.title}>Работа<br />по категориям</h2>

                <div className={styles.cards}>
                    {cardInfo.map((singleCardInfo, index) => (
                        <CategoryCard key={index} cardInfo={singleCardInfo} />
                    ))}

                    <div className={styles.more_card}>
                        <div className={styles.more_content}>
                            <img alt='Arrow' src={ArrowIcon} className={styles.arrowIcon} />
                            <p className={styles.moreText}>Больше<br />категорий</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default CategoryCardList;