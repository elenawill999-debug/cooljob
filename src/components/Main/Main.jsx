import React from 'react';
import styles from './Main.module.css';
import SearchBar from '../SearchBar/SearchBar.jsx';
import CategoryCardList from '../CategoryCardList/CategoryCardList.jsx';
import VacancyCardList from './VacancyCardList/VacancyCardList.jsx';

const Main = () => {
    return (
        <main className={styles.main}>
            <SearchBar />
            <CategoryCardList />
            <VacancyCardList />
        </main>
    );
};

export default Main;