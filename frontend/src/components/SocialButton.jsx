import React from 'react';

const SocialButton = ({ icon, text, onClick, className = '' }) => {
    return (
        <button type="button" className={`_social_login_content_btn ${className}`} onClick={onClick}>
            {icon && <img src={icon} alt="" className="_google_img" />} 
            <span>{text}</span>
        </button>
    );
};

export default SocialButton;