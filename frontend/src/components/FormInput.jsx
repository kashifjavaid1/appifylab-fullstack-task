import React from 'react';

const FormInput = ({ label, type = 'text', value, onChange, required = false, className = '' }) => {
    return (
        <div className={`_social_login_form_input _mar_b14 ${className}`}>
            {label && <label className="_social_login_label _mar_b8">{label}</label>}
            <input 
                type={type} 
                className="form-control _social_login_input"
                value={value}
                onChange={onChange}
                required={required}
            />
        </div>
    );
};

export default FormInput;