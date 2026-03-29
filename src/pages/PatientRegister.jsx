import { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import api from '../api/axios';

function PatientRegister() {
    const { slug } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        birth_date: '',
        email: '',
        password: '',
        phone_number: '',
        gender: '',
        street_address: '',
        city: '',
        country: '',
        postcode: '',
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
            await api.post(`/clinics/${slug}/patients/register`, formData);
            setSuccess('Account created successfully. You can now log in.');
            setTimeout(() => navigate(`/clinics/${slug}/login`), 2000);
        } catch (err) {
            if (err.response?.status === 409) {
                setError('An account with this email already exists at this clinic.');
            } else if (err.response?.status === 400) {
                setError(err.response.data?.status || 'Invalid details, please check your input.');
            } else {
                setError('Something went wrong. Please try again.');
            }
        }
    };

    return (
        <div className="container">
            <h1>Patient Registration</h1>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>First Name</label>
                    <input
                        name="first_name"
                        value={formData.first_name}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Last Name</label>
                    <input
                        name="last_name"
                        value={formData.last_name}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Date of Birth</label>
                    <input
                        name="birth_date"
                        type="date"
                        value={formData.birth_date}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Email</label>
                    <input
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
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
                <div className="form-group">
                    <label>Phone Number</label>
                    <input
                        name="phone_number"
                        value={formData.phone_number}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Gender</label>
                    <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                        <option value="prefer_not_to_say">Prefer not to say</option>
                    </select>
                </div>
                <div className="form-group">
                    <label>Street Address</label>
                    <input
                        name="street_address"
                        value={formData.street_address}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>City</label>
                    <input
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Country</label>
                    <input
                        name="country"
                        value={formData.country}
                        onChange={handleChange}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Postcode</label>
                    <input
                        name="postcode"
                        value={formData.postcode}
                        onChange={handleChange}
                        required
                    />
                </div>
                {error && <p className="error">{error}</p>}
                {success && <p className="success">{success}</p>}
                <button type="submit">Register</button>
            </form>
            <Link className="link" to={`/clinics/${slug}/login`}>
                Already have an account? Log in
            </Link>
        </div>
    );
}

export default PatientRegister;