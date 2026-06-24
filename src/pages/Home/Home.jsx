import React from 'react';
import styles from './Home.module.css';
import Header from '../../components/Header/Header.jsx';
import Main from '../../components/Main/Main.jsx';

const Home = () => {
    return (
        <div className={styles.home}>
            <Header />
            <Main />
        </div>
    );
};

export default Home;