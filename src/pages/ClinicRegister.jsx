import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../api/axios';

function ClinicRegister() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        clinic_name: '',
        slug: '',
        email: '',
        password: '',
    });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        try {
            await api.post('/clinic_signup', formData);
            setSuccess('Clinic registered successfully, you can now log in.');
            setTimeout(() => navigate('/clinic/login'), 2000);
        } catch (err) {
            if (err.response?.status === 409) {
                setError('Email or clinic ID already taken.');
            } else if (err.response?.status === 400) {
                setError('Invalid clinic ID. Use only lowercase letters, numbers, and hyphens.');
            } else {
                setError('Something went wrong. Please try again.');
            }
        }
    };

    return (
        <div className="container">
            <h1>Register your Clinic</h1>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Clinic Name</label>
                    <input
                        name="clinic_name"
                        value={formData.clinic_name}
                        onChange={handleChange}
                        placeholder="Greenwood Medical"
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Clinic ID</label>
                    <input
                        name="slug"
                        value={formData.slug}
                        onChange={handleChange}
                        placeholder="greenwood-medical"
                        required
                    />
                    <small style={{ color: '#888', fontSize: '0.8rem' }}>
                        This will be used in your clinic's URL. Lowercase letters, numbers, and hyphens only.
                    </small>
                </div>
                <div className="form-group">
                    <label>Email</label>
                    <input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="contact@greenwoodmedical.com"
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Password</label>
                    <input
                        name="password"
                        type="password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />
                </div>
                {error && <p className="error">{error}</p>}
                {success && <p className="success">{success}</p>}
                <button type="submit">Register</button>
            </form>
            <Link className="link" to="/clinic/login">Already have an account? Log in</Link>
        </div>
    );
}

export default ClinicRegister;