import React, { useState } from 'react';
import '../styles/booking-form.css';
import { Form, FormGroup } from 'reactstrap';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const BookingForm = ({ cena, onReserve }) => {
    const { isLoggedIn } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        poczatek_rezerwacji: "",
        koniec_rezerwacji: ""
    });

    const [paymentMethod, setPaymentMethod] = useState("");

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const submitHandler = (event) => {
        event.preventDefault();

        if (!isLoggedIn) {
            navigate("/login");
            return;
        }

        if (!paymentMethod) {
            alert("Wybierz metodę płatności!");
            return;
        }

        // obliczamy cenę całkowitą
        const days = Math.ceil(
            (new Date(formData.koniec_rezerwacji) - new Date(formData.poczatek_rezerwacji)) / (1000 * 60 * 60 * 24)
        );
        const totalPrice = days * cena;

        // wywołujemy funkcję z CarDetails
        onReserve(formData, totalPrice, paymentMethod);
    };

    return (
        <Form onSubmit={submitHandler}>
            <FormGroup className='booking__form d-inline-block me-4 mb-4'>
                <input type="text" name="firstName" placeholder="Imię" onChange={handleChange} required/>
            </FormGroup>
            <FormGroup className='booking__form d-inline-block ms-1 mb-4'>
                <input type="text" name="lastName" placeholder="Nazwisko" onChange={handleChange} required/>
            </FormGroup>
            <FormGroup className='booking__form d-inline-block me-4 mb-4'>
                <input type="email" name="email" placeholder="Email" onChange={handleChange} required/>
            </FormGroup>
            <FormGroup className='booking__form d-inline-block ms-1 mb-4'>
                <input type="number" name="phone" placeholder="Numer tel." onChange={handleChange} required/>
            </FormGroup>
            <FormGroup className='booking__form d-inline-block me-4 mb-4'>
                <input type="date" name="poczatek_rezerwacji" onChange={handleChange} required/>
            </FormGroup>
            <FormGroup className='booking__form d-inline-block ms-1 mb-4'>
                <input type="date" name="koniec_rezerwacji" onChange={handleChange} required/>
            </FormGroup>

            <div className="payment mt-3">
                <label>
                    <input type="radio" name="payment" value="Przelew bankowy" onChange={e => setPaymentMethod(e.target.value)} />
                    Przelew bankowy
                </label>
            </div>
            <div className="payment mt-2">
                <label>
                    <input type="radio" name="payment" value="Gotówka" onChange={e => setPaymentMethod(e.target.value)} />
                    Gotówka
                </label>
            </div>
            <div className="payment mt-2">
                <label>
                    <input type="radio" name="payment" value="MasterCard" onChange={e => setPaymentMethod(e.target.value)} />
                    MasterCard
                </label>
            </div>
            <div className="payment mt-2">
                <label>
                    <input type="radio" name="payment" value="Paypal" onChange={e => setPaymentMethod(e.target.value)} />
                    Paypal
                </label>
            </div>

            <button className="btn btn-primary w-100 fw-bold mt-3">
                Zarezerwuj teraz
            </button>
        </Form>
    );
};

export default BookingForm;
