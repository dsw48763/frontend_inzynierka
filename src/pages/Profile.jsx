import React, { useState } from 'react';
import { Button, Table, Form, FormGroup, Label, Input, Card, CardBody, CardTitle } from 'reactstrap';
import '../styles/profile.css';

const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState(null); // null | 'reservations' | 'settings'

  const [reservations, setReservations] = useState([
    { id: 1, car: 'Toyota Corolla', startDate: '2025-12-15', endDate: '2025-12-20', status: 'Aktualna' },
    { id: 2, car: 'Mercedes C220', startDate: '2025-11-01', endDate: '2025-11-05', status: 'Zakończona' },
    { id: 3, car: 'BMW 320i', startDate: '2025-12-20', endDate: '2025-12-25', status: 'Aktualna' },
  ]);

  const cancelReservation = (id) => {
    setReservations(prev =>
      prev.map(r => (r.id === id ? { ...r, status: 'Anulowana' } : r))
    );
  };

  // Stan dla formularza ustawień
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleSettingsSubmit = (e) => {
    e.preventDefault();
    console.log('Zmienione dane:', { email, phone, password });
    alert('Dane zostały zaktualizowane!');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Aktualna':
        return 'table-success';
      case 'Zakończona':
        return 'table-secondary';
      case 'Anulowana':
        return 'table-danger';
      default:
        return '';
    }
  };

  return (
    <div
      className="profile-page container"
      style={{ marginTop: '80px', marginBottom: '80px' }} // Dokładny margines góra/dół
    >
      <Card className="p-4">
        <CardBody>
          <CardTitle tag="h2" className="d-flex align-items-center gap-2 mb-3">
            Mój Profil
            <i className="ri-user-3-line" style={{ fontSize: '1.5rem', color: '#000' }}></i>
          </CardTitle>
          <p>Tu możesz zarządzać swoimi rezerwacjami i ustawieniami konta.</p>

          <div className="mb-3 d-flex gap-2">
            <Button
              style={{ backgroundColor: '#000d6b', borderColor: '#000d6b' }}
              onClick={() => setActiveTab(activeTab === 'reservations' ? null : 'reservations')}
            >
              {activeTab === 'reservations' ? 'Ukryj moje wypożyczenia' : 'Wyświetl moje wypożyczenia'}
            </Button>

            <Button
              color="secondary"
              onClick={() => setActiveTab(activeTab === 'settings' ? null : 'settings')}
            >
              {activeTab === 'settings' ? 'Ukryj ustawienia' : 'Ustawienia'}
            </Button>
          </div>

          {activeTab === 'reservations' && (
            <Table striped responsive className="mt-3">
              <thead>
                <tr>
                  <th>Samochód</th>
                  <th>Data rozpoczęcia</th>
                  <th>Data zakończenia</th>
                  <th>Status</th>
                  <th>Akcje</th>
                </tr>
              </thead>
              <tbody>
                {reservations.map(res => (
                  <tr key={res.id} className={getStatusColor(res.status)}>
                    <td>{res.car}</td>
                    <td>{res.startDate}</td>
                    <td>{res.endDate}</td>
                    <td>{res.status}</td>
                    <td>
                      {res.status === 'Aktualna' && new Date(res.startDate) > new Date() && (
                        <Button color="danger" size="sm" onClick={() => cancelReservation(res.id)}>
                          Anuluj
                        </Button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}

          {activeTab === 'settings' && (
            <Card className="mt-3 p-3">
              <h4>Ustawienia konta</h4>
              <Form onSubmit={handleSettingsSubmit}>
                <FormGroup>
                  <Label for="email">Email:</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="Wpisz nowy email"
                  />
                </FormGroup>

                <FormGroup>
                  <Label for="phone">Numer telefonu:</Label>
                  <Input
                    id="phone"
                    type="text"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="Wpisz nowy numer"
                  />
                </FormGroup>

                <FormGroup>
                  <Label for="password">Hasło:</Label>
                  <Input
                    id="password"
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Wpisz nowe hasło"
                  />
                </FormGroup>

                <Button color="success" type="submit">
                  Zapisz zmiany
                </Button>
              </Form>
            </Card>
          )}
        </CardBody>
      </Card>
    </div>
  );
};

export default ProfilePage;
