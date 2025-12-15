import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginSignup.css';

import user_icon from '../Assets/person.png';
import email_icon from '../Assets/email.png';
import password_icon from '../Assets/password.png';
import { useAuth } from "../context/AuthContext";


const LoginSignup = () => {

    const [action, setAction] = useState('Login');

    const [formData, setFormData] = useState({
        imie: "",
        nazwisko: "",
        email: "",
        tel: "",
        data_urodzenia: "",
        login_uzytkownika: "",
        haslo_uzytkownika: ""
    });

    const [loginError, setLoginError] = useState(''); // komunikat o błędzie logowania

    const navigate = useNavigate();
    const { login } = useAuth();


    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
        if (loginError) setLoginError(''); // czyścimy komunikat po zmianie pola
    };

    // ---- REGISTER ----
    const handleSignup = async () => {
        try {
            const res = await fetch("http://localhost:5000/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            });

            const data = await res.json();
            alert(data.message);

            if (res.status === 201 || res.status === 200) {
                // Po pomyślnej rejestracji przekierowanie na home
                navigate('/home');
            }

        } catch (err) {
            alert("Błąd połączenia z backendem");
        }
    };

    // ---- LOGIN ----
    const handleLogin = async () => {
    try {
        const res = await fetch("http://localhost:5000/auth/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                login_uzytkownika: formData.login_uzytkownika,
                haslo_uzytkownika: formData.haslo_uzytkownika
            })
        });

        const data = await res.json();

        if (res.status !== 200) {
            setLoginError(data.message || 'Błędny login lub hasło');
            return;
        }

        // 🔥 Najważniejsze – powiadamiamy AuthContext o logowaniu
        login(data.access_token);

        navigate('/home');

    } catch (err) {
        setLoginError("Błąd połączenia z backendem");
    }
};


    return (
        <div className='container-l'>
            <div className="header-l">
                <div className="text-l">{action}</div>
                <div className="underline-l"></div>
            </div>

            <div className="inputs">

                {action === "Login" ? null : (
                    <>
                        <div className="input">
                            <img src={user_icon} alt=""/>
                            <input name="imie" onChange={handleChange} type="text" placeholder='Imię'/>
                        </div>
                        <div className="input">
                            <img src={user_icon} alt=""/>
                            <input name="nazwisko" onChange={handleChange} type="text" placeholder='Nazwisko'/>
                        </div>
                        <div className="input">
                            <img src={email_icon} alt=""/>
                            <input name="email" onChange={handleChange} type="email" placeholder="Email"/>
                        </div>
                        <div className="input">
                            <img src={password_icon} alt=""/>
                            <input name="tel" onChange={handleChange} type="tel" placeholder='Numer telefonu'/>
                        </div>
                        <div className="input">
                            <img src={password_icon} alt=""/>
                            <input name="data_urodzenia" onChange={handleChange} type="date"/>
                        </div>
                    </>
                )}

                <div className="input">
                    <img src={user_icon} alt=""/>
                    <input name="login_uzytkownika" onChange={handleChange} type="text" placeholder="Login"/>
                </div>
                <div className="input">
                    <img src={password_icon} alt=""/>
                    <input name="haslo_uzytkownika" onChange={handleChange} type="password" placeholder='Hasło'/>
                </div>
            </div>

            <div className="submit-container">
                {action === "Login" ? (
                    <>
                        <div className="submit gray" onClick={() => setAction("Sign Up")}>Zarejestruj się</div>
                        <div className="submit" onClick={handleLogin}>Zaloguj się</div>
                    </>
                ) : (
                    <>
                        <div className="submit" onClick={handleSignup}>Zarejestruj się</div>
                        <div className="submit gray" onClick={() => setAction("Login")}>Zaloguj się</div>
                    </>
                )}
            </div>

            {/* komunikat o błędzie pod przyciskami */}
            {loginError && <div className="error-message">{loginError}</div>}

        </div>
    );
};

export default LoginSignup;
