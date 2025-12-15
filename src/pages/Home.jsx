import React, { useEffect, useState } from 'react';
import HeroSlider from '../Components/HeroSlider';
import Helmet from '../Components/Helmet';
import { Container, Row, Col } from 'reactstrap';
import FindCarForm from '../Components/FindCarForm';
import AboutSection from '../Components/AboutSection';
import BlogList from '../Components/BlogList';
import CarItem from '../Components/CarItem';

const Home = () => {
    const [cars, setCars] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCars = async () => {
            try {
                const res = await fetch("http://127.0.0.1:5000/api/cars");
                const data = await res.json();
                setCars(data);
            } catch (err) {
                console.error("Błąd ładowania aut:", err);
            } finally {
                setLoading(false);
            }
        };
        fetchCars();
    }, []);

    return (
        <Helmet title='Home'>
            {/* == HERO SLIDER == */}
            <section className='p-0 hero__slider-section'>
                <HeroSlider />
                <div className="hero__form">
                    <Container>
                        <Row className="form__row">
                            <Col lg='4' md='4'>
                                <div className="find__cars-left">
                                    <h2>Znajdź swój wymarzony samochód</h2>
                                </div>
                            </Col>

                            <Col lg='8' md='8' sm='12'>
                                <FindCarForm />
                            </Col>
                        </Row>
                    </Container>
                </div>
            </section>

            {/* == ABOUT == */}
            <AboutSection />

            {/* == HOT OFFERS == */}
            <section>
                <Container>
                    <Row>
                        <Col lg='12' className='text-center mb-5'>
                            <h6 className="section__subtitle">Sprawdź</h6>
                            <h2 className="section__title">Gorące oferty</h2>
                        </Col>

                        {loading && (
                            <p className="text-center">Ładowanie ofert...</p>
                        )}

                        {!loading && cars.slice(0, 6).map(car => (
                            <CarItem item={car} key={car.id_pojazdu} />
                        ))}
                    </Row>
                </Container>
            </section>

            {/* == BLOG == */}
            <section>
                <Container>
                    <Row>
                        <Col lg='12' className="mb-5 text-center">
                            <h6 className="section__subtitle">Explore our blogs</h6>
                            <h2 className="section__title">Latest Blogs</h2>
                        </Col>

                        <BlogList />
                    </Row>
                </Container>
            </section>
        </Helmet>
    );
};

export default Home;
