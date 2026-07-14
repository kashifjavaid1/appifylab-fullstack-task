import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import FormInput from '../components/FormInput';
import SocialButton from '../components/SocialButton';
import AuthBackground from '../components/AuthBackground';

const Login = () => {
   const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        rememberMe: false
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleInputChange = (field, value) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleLoginSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await axios.post('http://localhost:5000/api/users/login', {
                email: formData.email,
                password: formData.password
            });
            console.log('Login Success:', response.data);
            if (response.data.token) {
                localStorage.setItem('token', response.data.token);
            }
            alert('Login Successful!');
             navigate('/feed');
        } catch (err) {
            setError(err.response?.data?.message || 'Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="_social_login_wrapper _layout_main_wrapper">
            <AuthBackground />
            
            <div className="_social_login_wrap">
                <div className="container">
                    <div className="row align-items-center">
                        
                        {/* Banner Image */}
                        <div className="col-xl-8 col-lg-8 col-md-12 col-sm-12">
                            <div className="_social_login_left">
                                <div className="_social_login_left_image">
                                    <img src="assets/images/login.png" alt="Login Banner" className="_left_img" />
                                </div>
                            </div>
                        </div>
                        
                        {/* Form Side */}
                        <div className="col-xl-4 col-lg-4 col-md-12 col-sm-12">
                            <div className="_social_login_content">
                                <div className="_social_login_left_logo _mar_b28">
                                    <img src="assets/images/logo.svg" alt="Logo" className="_left_logo" />
                                </div>
                                <p className="_social_login_content_para _mar_b8">Welcome back</p>
                                <h4 className="_social_login_content_title _titl4 _mar_b50">Login to your account</h4>
                                
                                <SocialButton 
                                    icon="assets/images/google.svg"
                                    text="Or sign-in with google"
                                    onClick={() => console.log('Google Login Clicked')}
                                    className="_mar_b40"
                                />
                                
                                <div className="_social_login_content_bottom_txt _mar_b40"> 
                                    <span>Or</span>
                                </div>
                                
                                <form className="_social_login_form" onSubmit={handleLoginSubmit}>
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
                                    </div>
                                    
                                    <div className="row">
                                        <div className="col-6">
                                            <div className="form-check _social_login_form_check">
                                                <input 
                                                    className="form-check-input _social_login_form_check_input" 
                                                    type="checkbox" 
                                                    id="rememberMe"
                                                    checked={formData.rememberMe}
                                                    onChange={(e) => handleInputChange('rememberMe', e.target.checked)}
                                                />
                                                <label className="form-check-label _social_login_form_check_label" htmlFor="rememberMe">
                                                    Remember me
                                                </label>
                                            </div>
                                        </div>
                                        <div className="col-6 text-end">
                                            <div className="_social_login_form_left">
                                                <p className="_social_login_form_left_para" style={{ cursor: 'pointer' }}>Forgot password?</p>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className="row">
                                        <div className="col-12">
                                            <div className="_social_login_form_btn _mar_t40 _mar_b60">
                                                <button type="submit" className="_social_login_form_btn_link _btn1">Login now</button>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                                
                                <div className="row">
                                    <div className="col-12">
                                        <div className="_social_login_bottom_txt">
                                            <p className="_social_login_bottom_txt_para">
                                                Dont have an account? <Link to="/register">Create New Account</Link>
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

export default Login;