import React, { useState, useEffect } from 'react';
import { Container, Row, Col } from 'reactstrap';
import Helmet from '../Components/Helmet';
import CommonSection from '../Components/CommonSection';
import CarItem from '../Components/CarItem';
import { useSearchParams } from 'react-router-dom';

const CarListing = () => {
  const [cars, setCars] = useState([]);
  const [filteredCars, setFilteredCars] = useState([]);
  const [sortOrder, setSortOrder] = useState('');
  const [searchParams] = useSearchParams();

  const brandFilter = searchParams.get('brand') || '';
  const gearFilter = searchParams.get('gear') || '';

  useEffect(() => {
    fetch('http://127.0.0.1:5000/api/cars')
      .then(res => res.json())
      .then(data => setCars(data))
      .catch(err => console.error('Błąd przy pobieraniu aut:', err));
  }, []);

  useEffect(() => {
    let tempCars = [...cars];

    // Filtrowanie po marce
    if (brandFilter) {
      tempCars = tempCars.filter(car =>
        car.marka.toLowerCase().includes(brandFilter.toLowerCase())
      );
    }

    // Filtrowanie po typie skrzyni
    if (gearFilter) {
      tempCars = tempCars.filter(car => car.skrzynia_biegow === gearFilter);
    }

    setFilteredCars(tempCars);
  }, [cars, brandFilter, gearFilter]);

  const handleSortChange = (e) => {
    const value = e.target.value;
    setSortOrder(value);

    let sortedCars = [...filteredCars];
    if (value === 'low') {
      sortedCars.sort((a, b) => a.cena_doba - b.cena_doba);
    } else if (value === 'high') {
      sortedCars.sort((a, b) => b.cena_doba - a.cena_doba);
    }

    setFilteredCars(sortedCars);
  };

  return (
    <Helmet title="Cars">
      <CommonSection title="Nasza flota" />

      <section>
        <Container>
          <Row>
            <Col lg='12'>
              <div className='d-flex align-items-center gap-3 mb-5'>
                <span className='d-flex align-items-center gap-2'>
                  <i className="ri-sort-asc"></i>Sortuj rosnąco
                </span>

                <select value={sortOrder} onChange={handleSortChange}>
                  <option value=''>Wybierz</option>
                  <option value='low'>Rosnąco</option>
                  <option value='high'>Malejąco</option>
                </select>
              </div>
            </Col>

            {filteredCars.map(car => <CarItem item={car} key={car.id_pojazdu} />)}
          </Row>
        </Container>
      </section>
    </Helmet>
  );
};

export default CarListing;
