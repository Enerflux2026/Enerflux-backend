import React, { useState } from 'react';
import { HelpCircle, MessageSquare, Phone, ChevronDown, ChevronUp, Check, Loader2 } from 'lucide-react';
import './Support.css';

const faqs = [
  {
    question: 'How does the AI Engine optimize HVAC?',
    answer: 'The EnerFlux AI Engine uses machine learning algorithms trained on historical weather data and building occupancy patterns to preemptively adjust HVAC loads, ensuring maximum comfort with minimum energy expenditure.'
  },
  {
    question: 'How do I add a new hardware node?',
    answer: 'Navigate to Settings > System > Add Node. Enter the hardware MAC address and integration key provided by your manufacturer. The system will auto-calibrate within 24 hours.'
  },
  {
    question: 'What happens if the AI fails?',
    answer: 'In the rare event of an AI failure, the system instantly falls back to your predefined manual schedules and safety thresholds. All critical infrastructure remains protected.'
  }
];

const Support = ({ userData }) => {
  const [openFaq, setOpenFaq] = useState(0);
  const [isSending, setIsSending] = useState(false);

  const defaultEmail = userData?.email || '';

  const handleSend = (e) => {
    e.preventDefault();
    setIsSending('loading');
    setTimeout(() => {
      setIsSending('success');
      e.target.reset(); // clear form
      setTimeout(() => setIsSending(false), 2000);
    }, 1000);
  };

  return (
    <div className="support-container">
      <div className="support-header">
        <h1 className="support-title text-gradient">Help & Support</h1>
        <p className="support-subtitle">Get assistance and browse common questions</p>
      </div>

      <div className="support-grid">
        <div className="faq-section">
          <h3>Frequently Asked Questions</h3>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className={`faq-item glass-card ${openFaq === index ? 'open' : ''}`}
                onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
              >
                <div className="faq-question">
                  <h4>{faq.question}</h4>
                  {openFaq === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                </div>
                {openFaq === index && (
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="contact-section">
          <div className="contact-card glass-card">
            <h3>Contact Support</h3>
            <p className="contact-desc">Need immediate assistance? Our engineering team is available 24/7.</p>
            
            <form className="contact-form" onSubmit={handleSend}>
              <div className="form-group-full">
                <input type="email" placeholder="Your Email Address" className="contact-input" defaultValue={defaultEmail} required />
              </div>
              <div className="form-group-full">
                <input type="text" placeholder="Subject" className="contact-input" required />
              </div>
              <div className="form-group-full">
                <textarea placeholder="Describe your issue..." className="contact-textarea" rows="4" required></textarea>
              </div>
              <button 
                className={`primary-action-btn ${isSending === 'success' ? 'success' : ''}`} 
                type="submit" 
                style={{ width: '100%', padding: '12px', display: 'flex', justifyContent: 'center', gap: '8px' }}
                disabled={isSending}
              >
                {isSending === 'loading' ? <><Loader2 size={18} className="spin" /> Sending...</> :
                 isSending === 'success' ? <><Check size={18} /> Message Sent</> :
                 <><MessageSquare size={18} /> Send Message</>}
              </button>
            </form>

            <div className="contact-divider"><span>OR</span></div>

            <button className="secondary-action-btn phone-btn">
              <Phone size={18} /> Call +1 (800) ENER-FLX
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Support;
