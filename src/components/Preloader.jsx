import React from 'react'
import logo from '../assets/no-bg-icon.png'
import './Preloader.css'

const Preloader = () => {
    return (
        <div className="preloader">
            <div className="preloader-content">
                <img src={logo} alt="CODESCAPE" className="preloader-logo animate-pulse-logo" />
                <div className="preloader-progress">
                    <div className="preloader-bar"></div>
                </div>
            </div>
        </div>
    )
}

export default Preloader
