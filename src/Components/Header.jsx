import React, { useRef } from 'react';
import { Container, Row, Col } from 'reactstrap';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/header.css';

const navLinks = [
  { path: '/home', display: 'Strona główna' },
  { path: '/about', display: 'O nas' },
  { path: '/cars', display: 'Nasza flota' },
  { path: '/blogs', display: 'Blog' },
  { path: '/contact', display: 'Kontakt' },
];

const Header = () => {
  const menuRef = useRef(null);
  const { isLoggedIn, logout } = useAuth();

  const toggleMenu = () => menuRef.current.classList.toggle('menu__active');

  return (
    <header className="header">
      {/* TOP BAR */}
      <div className="header__top">
        <Container>
          <Row>
            <Col lg="6" md='6'>
              <div className="header__top__left">
                <span>Potrzebujesz pomocy?</span>
                <span className="header__top__help">
                  <i className="ri-phone-line"></i> +48-777-777-777
                </span>
              </div>
            </Col>

            <Col lg="6" md="6">
              <div className="header__top__right d-flex align-items-center justify-content-end gap-3">

                {!isLoggedIn ? (
                  <>
                    <Link to="/login" className="d-flex align-items-center gap-1">
                      <i className="ri-login-box-line"></i> Zaloguj się
                    </Link>

                    <Link to="/register" className="d-flex align-items-center gap-1">
                      <i className="ri-user-add-line"></i> Zarejestruj się
                    </Link>
                  </>
                ) : (
                  <>
                    <Link to="/profile" className="d-flex align-items-center gap-1">
                      <i className="ri-user-3-line"></i> Mój profil
                    </Link>

                    <Link
                        to="/home"
                        onClick={logout}
                        className="d-flex align-items-center gap-1 logout-btn"
                      >
                        <i className="ri-logout-circle-r-line"></i> Wyloguj
                      </Link>

                  </>
                )}

              </div>
            </Col>
          </Row>
        </Container>
      </div>

      {/* MIDDLE */}
      <div className="header__middle">
        <Container>
          <Row>
            <Col lg="4" md="3">
              <div className="logo">
                <h1>
                  <Link to="/home" className="d-flex align-items-center gap-3">
                    <i className="ri-car-line"></i>
                    <span>
                      Rent Car
                      <br />
                      Service
                    </span>
                  </Link>
                </h1>
              </div>
            </Col>

            <Col lg="3" md="3">
              <div className="header__location d-flex align-items-center gap-2">
                <i className="ri-earth-line"></i>
                <div>
                  <h4>Polska</h4>
                  <h6>Szczecin, Polska</h6>
                </div>
              </div>
            </Col>

            <Col lg="3">
              <div className="header__location d-flex align-items-center gap-2">
                <i className="ri-time-line"></i>
                <div>
                  <h4>Od pon do pt</h4>
                  <h6>w godzinach 8 - 16</h6>
                </div>
              </div>
            </Col>

            <Col lg="2" className="d-flex align-items-center justify-content-end">
              <button className="header__btn btn">
                <Link to="/contact">
                  <i className="ri-phone-line"></i> Poproś o kontakt
                </Link>
              </button>
            </Col>
          </Row>
        </Container>
      </div>

      {/* NAVBAR */}
      <div className="main__navbar">
        <Container>
          <div className="navigation__wrapper d-flex align-items-center justify-content-between">
            <span className="mobile__menu">
              <i className="ri-menu-line" onClick={toggleMenu}></i>
            </span>

            <div className="navigation" ref={menuRef} onClick={toggleMenu}>
              <div className="menu">
                {navLinks.map((item, index) => (
                  <NavLink
                    to={item.path}
                    className={(navClass) =>
                      navClass.isActive ? 'nav__active nav__item' : 'nav__item'
                    }
                    key={index}
                  >
                    {item.display}
                  </NavLink>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </div>
    </header>
  );
};

export default Header;
