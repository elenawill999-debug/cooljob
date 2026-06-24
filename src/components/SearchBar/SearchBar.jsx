import React from 'react';
import styles from './SearchBar.module.css';

import SearchIcon from '../../assets/Должность.svg';
import LocationIcon from '../../assets/Локация.svg';

const SearchBar = () => {
    return (
        <section className={styles.searchSection}>
            <div className={styles.container}>
                <h1 className={styles.title}>Один клик<br />и работа в кармане</h1>

                <div className={styles.searchFormWrapper}>

                    <div className={styles.inputGroup}>
                        <img src={SearchIcon} alt="Search" className={styles.iconInput} />
                    </div>

                    <div className={styles.inputGroup}>
                        <img src={LocationIcon} alt="Location" className={styles.iconInput} />
                    </div>

                    <button className={styles.searchBtn}>Поиск</button>
                </div>
            </div>
        </section>
    );
};

export default SearchBar;