import React from 'react';
import styles from './Header.module.css';

const Header = () => {
    return (
        <header className={styles.header}>
            <div className={styles.container}>
                <div className={styles.logo}>Cooljob</div>
                <nav className={styles.nav}>
                    <a href="#" className={styles.navLink}>Поиск работы</a>
                    <a href="#" className={styles.navLink}>Поиск стажеров</a>
                </nav>
                <div className={styles.authButtons}>
                    <button className={styles.loginBtn}>Регистрация</button>
                    <button className={styles.loginBtn}>Вход</button>
                </div>
            </div>
        </header>
    );
};

export default Header;