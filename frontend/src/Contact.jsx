import React from 'react';
import { Mail, Phone, MapPin, ChevronRight } from 'lucide-react';
import './Contact.css';

// --- Contact Page Component ---
const Contact = ({ setCurrentPage }) => {

    const handleSubmit = (e) => {
        e.preventDefault();
        // NOTE: In a MERN stack, you would integrate MongoDB/Express here 
        // to send the form data to your backend API.
        console.log("Contact form submitted! Ready for backend integration.");
        // Clear form or show success message here
        // Replaced alert() with console message based on previous instructions.
        console.log("Thank you for reaching out! We will get back to you soon.");
    };

    return (
        <div className="contact-page-container">
                <div className="container">
                    <h1 className="section-header">
                        Get In Touch with <span>Recipedia</span>
                    </h1>
                    
                    <div className="contact-grid">
                        
                        {/* Contact Info Column */}
                        <div className="contact-info-column">
                            <h2>Reach Out and Cook Up Ideas!</h2>
                            <p style={{ marginBottom: '40px', fontSize: '16px' }}>
                                We love hearing from our community. Whether you have a question, feedback, or a partnership idea, our kitchen is always open.
                            </p>

                            <div className="contact-item">
                                <Mail size={30} className="icon" />
                                <div>
                                    <strong style={{ display: 'block' }}>Email Support</strong>
                                    support@recipedia.com
                                </div>
                            </div>
                            
                            <div className="contact-item">
                                <Phone size={30} className="icon" />
                                <div>
                                    <strong style={{ display: 'block' }}>Call Us</strong>
                                    +1 (555) RECIPE
                                </div>
                            </div>
                            
                            <div className="contact-item">
                                <MapPin size={30} className="icon" />
                                <div>
                                    <strong style={{ display: 'block' }}>Our Headquarters</strong>
                                    123 Food Street, Culinary City, USA
                                </div>
                            </div>
                        </div>

                        {/* Contact Form Column */}
                        <div className="contact-form-column">
                            <h2>Send Us a Message</h2>
                            <form onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <label htmlFor="name">Your Full Name</label>
                                    <input type="text" id="name" name="name" required placeholder="John Doe" />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="email">Email Address</label>
                                    <input type="email" id="email" name="email" required placeholder="your.email@example.com" />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="subject">Subject</label>
                                    <input type="text" id="subject" name="subject" required placeholder="Question about a recipe" />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="message">Your Message</label>
                                    <textarea id="message" name="message" rows="6" required placeholder="I wanted to ask about the tandoori chicken marinade..." />
                                </div>
                                <button type="submit" className="btn-send">
                                    Send Message <ChevronRight size={20} style={{ marginLeft: '5px' }} />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
        </div>
    );
};

export default Contact;
