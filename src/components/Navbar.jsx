import { useNavigate, Link } from 'react-router-dom';

function Navbar({ slug }) {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        localStorage.removeItem('slug');
        navigate(`/clinics/${slug}/login`);
    };

    return (
        <nav style={{
            backgroundColor: '#2980b9',
            padding: '12px 32px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '32px',
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                <span style={{ color: 'white', fontWeight: 'bold', fontSize: '1.1rem' }}>
                    MediLink
                </span>
                <span style={{ color: '#d6eaf8', fontSize: '0.9rem' }}>
                    {slug}
                </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <Link
                    to={`/clinics/${slug}/dashboard`}
                    style={{ color: 'white', textDecoration: 'none', fontSize: '0.9rem' }}
                >
                    My Appointments
                </Link>
                <Link
                    to={`/clinics/${slug}/book`}
                    style={{ color: 'white', textDecoration: 'none', fontSize: '0.9rem' }}
                >
                    Book Appointment
                </Link>
                <button
                    onClick={handleLogout}
                    style={{
                        width: 'auto',
                        padding: '6px 14px',
                        backgroundColor: '#e74c3c',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        fontSize: '0.9rem',
                    }}
                >
                    Logout
                </button>
            </div>
        </nav>
    );
}

export default Navbar;