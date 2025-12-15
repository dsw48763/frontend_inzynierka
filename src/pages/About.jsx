import React from 'react';
import CommonSection from '../Components/CommonSection';
import Helmet from '../Components/Helmet'
import AboutSection from '../Components/AboutSection'
import {Container, Row, Col} from 'reactstrap' 
import driveImg from '../Assets/drive.jpg'
import '../styles/about.css'


const About = () => {
    return <Helmet title="About">
        <CommonSection title="O nas"/>
        <AboutSection aboutClass='aboutPage'/>

        <section className="about__page-section">
            <Container>
                <Row>
                    <Col lg='6' md = '6' sm='12'>
                        <div className="about__page-img">
                            <img src={driveImg} alt='' className='w-100 rounded-3'/>
                        </div>
                    </Col>

                    <Col lg='6' md = '6' sm='12'>
                    <div className="about__page-content">
                        <h2 className="section__title">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Facilis, accusantium?</h2>

                        <p className="section__description">
                            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Optio nisi, beatae omnis hic laboriosam eveniet corrupti aspernatur culpa at quos sit non officiis corporis tenetur quisquam dolore placeat sapiente facilis.
                        </p>

                        <p className="section__description">
                            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Voluptatem dolore doloremque excepturi esse consequatur, vel illo iusto ipsa voluptate repellendus. Ratione dolorum deserunt iste fuga voluptatibus rem magni quo recusandae.
                        </p>


                        <div className='d-flex align-items-center gap-3 mt-4'>
                            <span className='fs-4'><i class="ri-phone-line"></i></span>
                            <div>
                                <h6 className="section__subtitle">Potrzebujesz pomocy?</h6>
                                <h4>+48 777 777 777</h4>
                            </div>
                        </div>
                    </div>
                    </Col>
                </Row>
            </Container>
        </section>
        
       
    </Helmet>
    
};

export default About;