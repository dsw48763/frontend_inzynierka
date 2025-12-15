import React, { useState } from 'react';
import '../styles/find-car.css';
import { Form, FormGroup } from 'reactstrap';
import { useNavigate } from 'react-router-dom';

const FindCarForm = () => {
  const [brand, setBrand] = useState('');
  const [gear, setGear] = useState('Manualna'); // domyślnie Manualna
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Przekierowanie na stronę Nasza flota z parametrami
    navigate(`/cars?brand=${brand}&gear=${gear}`);
  };

  return (
    <Form className='form' onSubmit={handleSubmit}>
      <div className='d-flex align-items-center justify-content-between flex-wrap'>
        <FormGroup className='form__group'>
          <input
            type='text'
            placeholder='Marka'
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
          />
        </FormGroup>

        <FormGroup className='select__group'>
          <select value={gear} onChange={(e) => setGear(e.target.value)}>
            <option value='Manualna'>Skrzynia manualna</option>
            <option value='Automatyczna'>Skrzynia automatyczna</option>
          </select>
        </FormGroup>

        <FormGroup className='form__group'>
          <input type='date' placeholder='Wybierz datę' />
        </FormGroup>

        <FormGroup className='form__group'>
          <input className='journey__time' type='time' placeholder='Wybierz czas' />
        </FormGroup>

        <FormGroup className='form__group'>
          <button className='btn find__car-btn'>Wyszukaj</button>
        </FormGroup>
      </div>
    </Form>
  );
};

export default FindCarForm;
