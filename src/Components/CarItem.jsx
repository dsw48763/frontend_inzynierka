import React from 'react'
import '../styles/car-item.css'
import { Col } from 'reactstrap'
import { Link } from 'react-router-dom'

const CarItem = ({ item }) => {

    const { id_pojazdu, zdjecie_pojazdu, model, marka, skrzynia_biegow, przebieg, cena_doba } = item

    return (
        <Col lg='4' md='4' sm='6' className='mb-5'>
            <div className="car__item">
                <div className="car__img">
                    <img src={zdjecie_pojazdu} className='w-100' alt={marka + " " + model} />
                </div>

                <div className="car__item-content mt-4">
                    <h4 className="section__title text-center">{marka} {model}</h4>
                    <h6 className="rent__price text-center mt-">{cena_doba}<span>zł/Dzień</span></h6>

                    <div className="car__item-info d-flex align-items-center justify-content-between mt-3 mb-4">
                        <span className='d-flex align-items-center gap-1'><i className="ri-car-line"></i>{model}</span>
                        <span className='d-flex align-items-center gap-1'><i className="ri-settings-2-line"></i>{skrzynia_biegow}</span>
                        <span className='d-flex align-items-center gap-1'><i className="ri-timer-flash-line"></i>{przebieg} km</span>
                    </div>

                    <button className=" w-50 car__item-btn car__btn-rent">
                        <Link to={`/cars/${id_pojazdu}`}>Wynajmij</Link>
                    </button>

                    <button className=" w-50 car__item-btn car__btn-details">
                        <Link to={`/cars/${id_pojazdu}`}>Szczegóły</Link>
                    </button>

                </div>
            </div>
        </Col>
    )
}

export default CarItem
