import React from 'react'
import {Container, Row, Col, Form, FormGroup, Input} from 'reactstrap'
import Helmet from '../Components/Helmet'
import CommonSection from '../Components/CommonSection'
import '../styles/contact.css'

const Contact = () =>{
    return (
    <Helmet title='Contact'>
        <CommonSection title='Kontakt'/>

        <section>
            <Container>
                <Row>
                    <Col lg='7' md='7'>
                    <h6 className="fw-bold mb-4">Skontaktuj się</h6>

                    <Form>
                        <FormGroup className='contact__form'>
                            <Input placeholder="Imię" type='text'/>
                        </FormGroup>
                         <FormGroup className='contact__form'>
                            <Input placeholder="Email" type='email'/>
                        </FormGroup>
                         <FormGroup className='contact__form'>
                            <textarea rows='5' placeholder='Wiadomość...' className='textarea'></textarea>
                        </FormGroup>
                        <button className='contact__btn' type='submit'>Wyślij</button>
                    </Form>
                    </Col>

                    <Col lg='5' md='5'>
                        <div className="contact__info">
                            <h6 className="fw-bold mt-4">Informacje kontakowe</h6>
                            <p className="section__description mb-3">Rydla 33, Szczecin, Polska</p>
                            <div className="d-flex align-items-center gap-2">
                                <h6 className='mb-0 fs-6'>Email:</h6>
                                <p className="section__descripiton mb-0">dsw48763@student.dsw.edu.pl</p>
                            </div>

                             <div className="d-flex align-items-center gap-2">
                                <h6 className='mb-0 fs-6'>Numer tel.:</h6>
                                <p className="section__descripiton mb-0">+48 777 777 777</p>
                            </div>


                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    </Helmet>


    )};


export default Contact;