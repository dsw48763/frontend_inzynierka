import React, { Fragment, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import Routers from '../routers/Routers';

const Layout = () => {
    const location = useLocation();

    // Strony, na których nie chcemy header/footer
    const hideHeaderFooter = location.pathname === '/login' || location.pathname === '/register';
    const isAuthPage = hideHeaderFooter; // alias dla tła

    // Dodawanie klasy body dla stron logowania/rejestracji
    useEffect(() => {
        if (isAuthPage) {
            document.body.classList.add('auth-bg');
        } else {
            document.body.classList.remove('auth-bg');
        }
    }, [isAuthPage]);

    return (
        <Fragment>
            {!hideHeaderFooter && <Header />}

            <div>
                <Routers />
            </div>

            {!hideHeaderFooter && <Footer />}
        </Fragment>
    );
};

export default Layout;
