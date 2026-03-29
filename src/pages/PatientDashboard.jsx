import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../api/axios';
import Navbar from '../components/Navbar';

function PatientDashboard() {
    const { slug } = useParams();
    const navigate = useNavigate();
    const [appointments, setAppointments] = useState([]);
    const [doctors, setDoctors] = useState({});
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            const [appointmentsRes, doctorsRes] = await Promise.all([
                api.get('/appointments'),
                api.get(`/clinics/${slug}/doctors`),
            ]);

            setAppointments(appointmentsRes.data);

            // Build a map of doctor_id -> full name for quick lookup
            const doctorMap = {};
            doctorsRes.data.forEach(d => {
                doctorMap[d.id] = `Dr. ${d.first_name} ${d.last_name}`;
            });
            setDoctors(doctorMap);
        } catch (err) {
            if (err.response?.status === 401) {
                navigate(`/clinics/${slug}/login`);
            } else {
                setError('Failed to load data.');
            }
        } finally {
            setLoading(false);
        }
    };

    const handleCancel = async (id) => {
        if (!window.confirm('Are you sure you want to cancel this appointment?')) return;
        try {
            await api.post(`/appointments/${id}/cancel`);
            setAppointments(appointments.map(a =>
                a.id === id ? { ...a, status: 'cancelled' } : a
            ));
        } catch (err) {
            setError('Failed to cancel appointment.');
        }
    };

    if (loading) return <div><Navbar slug={slug} /><div className="container"><p>Loading...</p></div></div>;

    return (
        <div>
            <Navbar slug={slug} />
            <div className="container" style={{ maxWidth: '800px' }}>
                <h1>My Appointments</h1>
                {error && <p className="error">{error}</p>}
                {appointments.length === 0 ? (
                    <p style={{ color: '#888', marginTop: '16px' }}>You have no appointments yet.</p>
                ) : (
                    <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '16px' }}>
                        <thead>
                            <tr style={{ borderBottom: '2px solid #eee', textAlign: 'left' }}>
                                <th style={{ padding: '10px' }}>Date & Time</th>
                                <th style={{ padding: '10px' }}>Doctor</th>
                                <th style={{ padding: '10px' }}>Status</th>
                                <th style={{ padding: '10px' }}>Notes</th>
                                <th style={{ padding: '10px' }}></th>
                            </tr>
                        </thead>
                        <tbody>
                            {appointments.map(a => (
                                <tr key={a.id} style={{ borderBottom: '1px solid #eee' }}>
                                    <td style={{ padding: '10px' }}>
                                        {new Date(a.appointment_time).toLocaleString()}
                                    </td>
                                    <td style={{ padding: '10px' }}>
                                        {doctors[a.doctor_id] || a.doctor_id}
                                    </td>
                                    <td style={{ padding: '10px' }}>
                                        <span style={{
                                            padding: '4px 8px',
                                            borderRadius: '4px',
                                            fontSize: '0.85rem',
                                            backgroundColor:
                                                a.status === 'scheduled' ? '#d5f5e3' :
                                                a.status === 'cancelled' ? '#fadbd8' : '#d6eaf8',
                                            color:
                                                a.status === 'scheduled' ? '#1e8449' :
                                                a.status === 'cancelled' ? '#c0392b' : '#1a5276',
                                        }}>
                                            {a.status}
                                        </span>
                                    </td>
                                    <td style={{ padding: '10px' }}>{a.notes || '—'}</td>
                                    <td style={{ padding: '10px' }}>
                                        {a.status === 'scheduled' && (
                                            <button
                                                onClick={() => handleCancel(a.id)}
                                                style={{
                                                    width: 'auto',
                                                    padding: '6px 12px',
                                                    backgroundColor: '#e74c3c',
                                                    fontSize: '0.85rem'
                                                }}
                                            >
                                                Cancel
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}

export default PatientDashboard;