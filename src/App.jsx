import { BrowserRouter, Routes, Route } from 'react-router-dom';
import ClinicRegister from './pages/ClinicRegister';
import ClinicLogin from './pages/ClinicLogin';
import PatientRegister from './pages/PatientRegister';
import PatientLogin from './pages/PatientLogin';
import PatientDashboard from './pages/PatientDashboard';
import BookAppointment from './pages/BookAppointment';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/clinic/register" element={<ClinicRegister />} />
                <Route path="/clinic/login" element={<ClinicLogin />} />
                <Route path="/clinics/:slug/register" element={<PatientRegister />} />
                <Route path="/clinics/:slug/login" element={<PatientLogin />} />
                <Route path="/clinics/:slug/dashboard" element={<PatientDashboard />} />
                <Route path="/clinics/:slug/book" element={<BookAppointment />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;