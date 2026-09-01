import React from 'react';
import './AboutUs.css';
import { assets } from '../../assets/assets';
import vision_image from '../../assets/vision_image.png';
import mission_image from '../../assets/mission_image.png';
import objective from '../../assets/objective.png';

const AboutUs = () => {
    return (
        <div className="about-us">
            <div className="about-us-content">
                <div className="about-us-header">
                    <img src={assets.logo} alt="Logo" className="about-us-logo" />
                </div>
                <p>Fusion Green is a private limited company promoted by three like-minded people with a rich and vast experience in the healthcare domain.</p>
                <p>Over the years, we have steadily grown into a well-known and respected organisation. Now established as one of the leading distributors in Tamil Nadu, we understand the requirements of the increasing demands in healthcare industry and do our best for promoting medical instruments, innovative solutions of very high quality medical products in healthcare which in turn helps the community and to enhance health, well-being and to improve quality of life in and around south and western market.</p>
                <p>Fusion Green Healthcare has always believed in a one-word policy for both our clients as well as for us - <b>GROWTH</b>.</p>
                <div className="about-us-section">
                    <img src={vision_image} alt="Vision" className="about-us-image" />
                    <div className="about-us-text">
                        <p><b>Vision</b> - Statement has always been: “Profitable growth through consistent quality service and continued customer loyalty”.</p>
                    </div>
                </div>
                <div className="about-us-section">
                    <img src={mission_image} alt="Mission" className="about-us-image" />
                    <div className="about-us-text">
                        <p><b>Mission</b> - To be recognized as the “One Source” for all businesses seeking support and expertise through our assorted bouquet of services. To eventually become an Indian leader and a major provider of integrated management support solutions in India.</p>
                    </div>
                </div>
                <div className="about-us-section">
                    <img src={objective} alt="Objective" className="about-us-image" />
                    <div className="about-us-text">
                        <p><b>Our Objective</b> - To establish Fusion Green as a leading player in medical, healthcare and one stop solution for all health related consultancy services. As our business revolves around Healthcare, we will involve ourselves with complete turnkey projects in hospital and lab industry both in India as well outside India.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutUs;
