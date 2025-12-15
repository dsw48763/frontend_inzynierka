import React, { useEffect, useState } from 'react';
import { Container, Row, Col } from 'reactstrap';
import Helmet from '../Components/Helmet';
import { useParams } from 'react-router-dom';
import BookingForm from '../Components/BookingForm';
import PaymentMethod from '../Components/PaymentMethod';
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";


const CarDetails = () => {

    const { id } = useParams();          // <-- teraz pobieramy ID
    const [car, setCar] = useState(null);
    const [loading, setLoading] = useState(true);
    const { isLoggedIn, token } = useAuth();
    const navigate = useNavigate();


    useEffect(() => {
        const fetchCar = async () => {
            try {
                const res = await fetch(`http://127.0.0.1:5000/api/cars/${id}`);
                if (!res.ok) throw new Error("Car not found");

                const data = await res.json();
                setCar(data);
            } catch (error) {
                console.error("Error fetching car:", error);
                setCar(null);
            } finally {
                setLoading(false);
            }
        };

        fetchCar();
    }, [id]);

    const handleReservation = async (formData, totalPrice, paymentMethod) => {
    if (!isLoggedIn) {
        navigate("/login");
        return;
    }

    try {
        // 1️⃣ Tworzymy rezerwację
        const res = await fetch("http://127.0.0.1:5000/api/reservations", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({
                zarezerwowany_samochod_id: id,
                poczatek_rezerwacji: formData.poczatek_rezerwacji,
                koniec_rezerwacji: formData.koniec_rezerwacji,
                calkowita_kwota: totalPrice,
                status_rezerwacji: "Oczekująca"
            })
        });

        const reservationData = await res.json();
        console.log("reservationData:", reservationData);

        if (!res.ok) {
            alert(reservationData.message || "Błąd podczas rezerwacji");
            return;
        }

        const reservationId = reservationData.id; // zakładam, że backend zwraca ID nowej rezerwacji

        // 2️⃣ Tworzymy płatność powiązaną z rezerwacją
        const payRes = await fetch("http://127.0.0.1:5000/api/payments", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${token}`
            },
            body: JSON.stringify({
                powiazana_rezerwacja_id: reservationId,
                metoda_platnosci: paymentMethod,
                kwota: totalPrice
            })
        });

        const paymentData = await payRes.json();

        if (!payRes.ok) {
            alert(paymentData.message || "Rezerwacja utworzona, ale błąd przy płatności");
            return;
        }

        alert("Rezerwacja i płatność dodane ✔");
        navigate("/home");

    } catch (err) {
        alert("Błąd połączenia z serwerem");
        console.error(err);
    }
};




    if (loading) return <p className="text-center mt-5">Ładowanie...</p>;
    if (!car) return <p className="text-center mt-5">Nie znaleziono auta.</p>;

    return (
        <Helmet title={`${car.marka} ${car.model}`}>
            <section>
                <Container>
                    <Row>
                        {/* Zdjęcie auta */}
                        <Col lg="6">
                            <img 
                                src={car.zdjecie_pojazdu} 
                                className="w-100 rounded"
                                alt={car.marka + " " + car.model}
                            />
                        </Col>

                        {/* Informacje o aucie */}
                        <Col lg="6">
                            <div className="car__info">
                                <h2 className="section__title">
                                    {car.marka} {car.model}
                                </h2>

                                <div className="d-flex align-items-center gap-5 mb-4 mt-3">
                                    <h6 className="rent__price fw-bold fs-4">
                                        {car.cena_doba} zł / dzień
                                    </h6>
                                </div>

                                <p className="section__description">
                                    Samochód w bardzo dobrym stanie — idealny do wynajmu. Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolor libero amet corporis id possimus eligendi esse debitis placeat laborum, qui, ex asperiores deleniti! Inventore officiis blanditiis incidunt maiores! Recusandae, non.
                                </p>

                                <div className="d-flex align-items-center mt-3" style={{ columnGap: "4rem" }}>
                                    <span className="d-flex align-items-center gap-1 section__description">
                                        <i className="ri-roadster-line" style={{ color: "#f9a826" }}></i>
                                        Przebieg: {car.przebieg} km
                                    </span>

                                    <span className="d-flex align-items-center gap-1 section__description">
                                        <i className="ri-gas-station-line" style={{ color: "#f9a826" }}></i>
                                        {car.typ_paliwa}
                                    </span>

                                    <span className="d-flex align-items-center gap-1 section__description">
                                        <i className="ri-settings-2-line" style={{ color: "#f9a826" }}></i>
                                        {car.skrzynia_biegow}
                                    </span>
                                </div>

                                <div className="d-flex align-items-center mt-3" style={{ columnGap: "4rem" }}>
                                    <span className="d-flex align-items-center gap-1 section__description">
                                        <i className="ri-building-2-line" style={{ color: "#f9a826" }}></i>
                                        Status: {car.status_pojazdu}
                                    </span>

                                    <span className="d-flex align-items-center gap-1 section__description">
                                        <i className="ri-id-card-line" style={{ color: "#f9a826" }}></i>
                                        Rejestracja: {car.nr_rejestracyjny}
                                    </span>

                                     <span className="d-flex align-items-center gap-1 section__description">
                                        <i className="ri-calendar-line" style={{ color: "#f9a826" }}></i>
                                        Rok: {car.rok_produkcji}
                                    </span>
                                </div>
                            </div>
                        </Col>

                        {/* Booking */}
                        <Col lg="7" className="mt-5">
                            <div className="booking-info mt-5">
                                <h5 className="mb-4 fw-bold">Informacje o rezerwacji</h5>
                                <BookingForm
                                    carId={car.id}          // przekazujemy ID auta
                                    cena={car.cena_doba}    // przekazujemy cenę za dobę
                                    onReserve={handleReservation} // funkcja do wysyłki rezerwacji
                                />

                            </div>
                        </Col>

                    </Row>
                </Container>
            </section>
        </Helmet>
    );
};

export default CarDetails;
