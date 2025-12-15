import React from 'react';
import {Container, Row, Col} from 'reactstrap';
import '../styles/about-section.css';
import aboutImg from '../Assets/bmw-1.jpg';


const AboutSection = ({aboutClass}) =>{
    return <section className='about__section' style={aboutClass === 'aboutPage' ? {marginTop: '0px'} : {marginTop: '280px'}}>
        <Container>
            <Row>
                <Col lg='6' md='6'>
                    <div className="about__section-content">
                        <h4 className="section__subtitle">O nas</h4>
                        <h2 className="section__title">Witaj w serwisie wypożyczania samochodów</h2>
                        <p className="section__description">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Distinctio delectus voluptatum ratione tempora explicabo harum esse illo a enim sapiente, laboriosam numquam ipsam perspiciatis totam. Enim vel molestiae officia officiis.</p>

                        <div className="about__section-item d-flex align-items-center">
                            <p className="section__description d-flex align-items-center gap-2">
                                <i class="ri-checkbox-circle-line"></i>Lorem ipsum dolor sit amet. 
                            </p>

                             <p className="section__description d-flex align-items-center gap-2">
                                <i class="ri-checkbox-circle-line"></i>Lorem ipsum dolor sit amet.
                            </p>
                        </div>


                        <div className="about__section-item d-flex align-items-center">
                            <p className="section__description d-flex align-items-center gap-2">
                                <i class="ri-checkbox-circle-line"></i>Lorem ipsum dolor sit amet. 
                            </p>
                             <p className="section__description d-flex align-items-center gap-2">
                                <i class="ri-checkbox-circle-line"></i>Lorem ipsum dolor sit amet.
                            </p>
                        </div>


                       
                    </div>
                </Col>

                <Col lg='6' md='6'>
                    <div className="about__img">
                        <img src={aboutImg} className='w-100'></img>
                    </div>
                </Col>
            </Row>
        </Container>
    </section>
};

export default AboutSection;