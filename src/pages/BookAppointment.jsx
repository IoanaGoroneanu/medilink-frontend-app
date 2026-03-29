import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';
import Navbar from '../components/Navbar';

function BookAppointment() {
    const { slug } = useParams();
    const navigate = useNavigate();
    const [doctors, setDoctors] = useState([]);
    const [formData, setFormData] = useState({
        doctor_id: '',
        appointment_time: '',
        notes: '',
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDoctors();
    }, []);

    const fetchDoctors = async () => {
        try {
            const response = await api.get(`/clinics/${slug}/doctors`);
            setDoctors(response.data);
        } catch (err) {
            if (err.response?.status === 401) {
                navigate(`/clinics/${slug}/login`);
            } else {
                setError('Failed to load doctors.');
            }
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        try {
            const payload = {
                doctor_id: formData.doctor_id,
                appointment_time: new Date(formData.appointment_time).toISOString(),
                notes: formData.notes || null,
            };
            await api.post('/appointments', payload);
            setSuccess('Appointment booked successfully.');
            setTimeout(() => navigate(`/clinics/${slug}/dashboard`), 2000);
        } catch (err) {
            if (err.response?.status === 409) {
                setError('That time slot is already taken. Please choose another time.');
            } else if (err.response?.status === 400) {
                setError('Appointment time cannot be in the past.');
            } else if (err.response?.status === 403) {
                setError('This doctor does not belong to your clinic.');
            } else {
                setError('Something went wrong. Please try again.');
            }
        }
    };

    if (loading) return <div><Navbar slug={slug} /><div className="container"><p>Loading...</p></div></div>;

    return (
        <div>
            <Navbar slug={slug} />
            <div className="container">
                <h1>Book an Appointment</h1>
                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Doctor</label>
                        <select
                            name="doctor_id"
                            value={formData.doctor_id}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select a doctor</option>
                            {doctors.map(d => (
                                <option key={d.id} value={d.id}>
                                    Dr. {d.first_name} {d.last_name}
                                    {d.specialization ? ` — ${d.specialization}` : ''}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Date & Time</label>
                        <input
                            name="appointment_time"
                            type="datetime-local"
                            value={formData.appointment_time}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Notes (optional)</label>
                        <input
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                            placeholder="Reason for visit..."
                        />
                    </div>
                    {error && <p className="error">{error}</p>}
                    {success && <p className="success">{success}</p>}
                    <button type="submit">Book Appointment</button>
                </form>
            </div>
        </div>
    );
}

export default BookAppointment;