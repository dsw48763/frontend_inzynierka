import React from 'react';
import masterCard from '../Assets/master-card.jpg';
import paypal from '../Assets/paypal.jpg';

const PaymentMethod = ({ selected, onChange }) => {
    return (
        <>
            <div className="payment">
                <label className='d-flex align-items-center gap-2'>
                    <input type="radio" name="payment" value="Przelew bankowy"
                        checked={selected === "Przelew bankowy"}
                        onChange={() => onChange("Przelew bankowy")} />
                    Przelew bankowy
                </label>
            </div>

            <div className="payment mt-3">
                <label className='d-flex align-items-center gap-2'>
                    <input type="radio" name="payment" value="Gotówka"
                        checked={selected === "Gotówka"}
                        onChange={() => onChange("Gotówka")} />
                    Gotówka
                </label>
            </div>

            <div className="payment mt-3 d-flex align-items-center justify-content-between">
                <label className='d-flex align-items-center gap-2'>
                    <input type="radio" name="payment" value="MasterCard"
                        checked={selected === "MasterCard"}
                        onChange={() => onChange("MasterCard")} />
                    MasterCard
                </label>
                <img src={masterCard} alt="MasterCard"/>
            </div>

            <div className="payment mt-3 d-flex align-items-center justify-content-between">
                <label className='d-flex align-items-center gap-2'>
                    <input type="radio" name="payment" value="Paypal"
                        checked={selected === "Paypal"}
                        onChange={() => onChange("Paypal")} />
                    Paypal
                </label>
                <img src={paypal} alt="Paypal"/>
            </div>
        </>
    );
};

export default PaymentMethod;
