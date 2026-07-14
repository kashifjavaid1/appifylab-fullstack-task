import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import AuthBackground from '../components/AuthBackground';
import SocialButton from '../components/SocialButton';
import FormInput from '../components/FormInput';

const Register = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        repeatPassword: '',
        agreeTerms: false
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const handleInputChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };
    const handleRegisterSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.repeatPassword) {
            setError("Passwords do not match!");
            return;
        }

        setLoading(true);

        try {
            const response = await axios.post(
                'http://localhost:5000/api/users/register',
                {
                    email: formData.email,
                    password: formData.password,
                }
            );

            console.log('Registration Success:', response.data);
            alert('Registration Successful! Redirecting to login...');
            navigate('/login');

        } catch (err) {
            setError(
                err.response?.data?.message || 'Registration failed. Try again.'
            );
        } finally {
            setLoading(false);
        }
    };
    return (
        <section className="_social_registration_wrapper _layout_main_wrapper">
            <AuthBackground />

            <div className="_social_registration_wrap">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-xl-8 col-lg-8 col-md-12 col-sm-12">
                            <div className="_social_registration_right">
                                <div className="_social_registration_right_image">
                                    <img src="assets/images/registration.png" alt="Registration Banner" />
                                </div>
                                <div className="_social_registration_right_image_dark">
                                    <img src="assets/images/registration1.png" alt="Registration Banner Dark" />
                                </div>
                            </div>
                        </div>
                        <div className="col-xl-4 col-lg-4 col-md-12 col-sm-12">
                            <div className="_social_registration_content">
                                <div className="_social_registration_right_logo _mar_b28">
                                    <img src="assets/images/logo.svg" alt="Logo" className="_right_logo" />
                                </div>
                                <p className="_social_registration_content_para _mar_b8">Get Started Now</p>
                                <h4 className="_social_registration_content_title _titl4 _mar_b50">Registration</h4>

                                <SocialButton
                                    icon="assets/images/google.svg"
                                    text="Register with google"
                                    onClick={() => console.log('Google Registration Clicked')}
                                    className="_mar_b40"
                                />

                                <div className="_social_registration_content_bottom_txt _mar_b40">
                                    <span>Or</span>
                                </div>

                                <form className="_social_registration_form" onSubmit={handleRegisterSubmit}>
                                    <div className="row">
                                        <div className="col-12">
                                            <FormInput
                                                label="Email"
                                                type="email"
                                                value={formData.email}
                                                onChange={(e) => handleInputChange('email', e.target.value)}
                                                required
                                            />
                                        </div>
                                        <div className="col-12">
                                            <FormInput
                                                label="Password"
                                                type="password"
                                                value={formData.password}
                                                onChange={(e) => handleInputChange('password', e.target.value)}
                                                required
                                            />
                                        </div>
                                        <div className="col-12">
                                            <FormInput
                                                label="Repeat Password"
                                                type="password"
                                                value={formData.repeatPassword}
                                                onChange={(e) => handleInputChange('repeatPassword', e.target.value)}
                                                required
                                            />
                                        </div>
                                    </div>

                                    <div className="row">
                                        <div className="col-12">
                                            <div className="form-check _social_registration_form_check">
                                                <input
                                                    className="form-check-input _social_registration_form_check_input"
                                                    type="checkbox"
                                                    id="agreeTerms"
                                                    checked={formData.agreeTerms}
                                                    onChange={(e) => handleInputChange('agreeTerms', e.target.checked)}
                                                    required
                                                />
                                                <label className="form-check-label _social_registration_form_check_label"        htmlFor="agreeTerms">
                                                    I agree to terms & conditions
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="row">
                                        <div className="col-12">
                                            <div className="_social_registration_form_btn _mar_t40 _mar_b60">
                                                <button type="submit" className="_social_registration_form_btn_link _btn1">
                                                    Login now
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                                <div className="row">
                                    <div className="col-12">
                                        <div className="_social_registration_bottom_txt">
                                            <p className="_social_registration_bottom_txt_para">
                                                Already have an account? <Link to="/login">Create New Account</Link>
                                            </p>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
};

export default Register;