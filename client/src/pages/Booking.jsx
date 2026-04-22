import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

// Use the local image as requested
import bookTableImg from '../assets/book-table.png';

const Booking = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: '',
    time: '18:00',
    guests: 2
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleGuestSelect = (num) => {
    setFormData(prev => ({ ...prev, guests: num }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setIsSubmitted(true);
        setFormData({ name: '', phone: '', date: '', time: '18:00', guests: 2 });
        // Hide success message after 5 seconds
        setTimeout(() => setIsSubmitted(false), 5000);
      }
    } catch (err) {
      console.error("Error submitting booking:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-brand-light font-sans flex flex-col">
      <Navbar />

      <main className="flex-grow flex flex-col items-center pt-32 pb-24 px-6">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="font-serif text-5xl md:text-6xl text-brand-light mb-4 font-bold tracking-tight">Secure Your Journey</h1>
          <p className="text-brand-light/60 max-w-xl mx-auto text-sm leading-relaxed font-light">
            Join us for an evening of curated excellence. Experience the harmony of Shadow & Silk at Asian Avenue.
          </p>
        </div>

        {/* Form Container */}
        <div className="w-full max-w-5xl rounded-2xl overflow-hidden flex flex-col md:flex-row bg-[#1A1A1A] shadow-2xl">
          
          {/* Left Side: Image Banner */}
          <div className="md:w-5/12 relative min-h-[300px] md:min-h-full">
            <img 
              src={bookTableImg} 
              alt="Intimate dining atmosphere" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/30 to-brand-dark/10"></div>
            
            {/* Overlay Text */}
            <div className="absolute bottom-10 left-8 right-8 z-10">
              <h3 className="font-serif text-brand-gold text-2xl italic mb-3">Michelin Starred Mastery</h3>
              <p className="text-brand-light/70 text-xs leading-relaxed font-light border-l border-brand-gold/50 pl-4">
                "A masterclass in restraint and flavor. The ambiance alone is worth the reservation."<br />
                <span className="text-brand-light/40 mt-2 block">— The Editorial Gourmet</span>
              </p>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="md:w-7/12 p-8 md:p-14 flex flex-col justify-center">
            
            {isSubmitted ? (
               <div className="h-full flex flex-col items-center justify-center text-center space-y-6 py-12">
                 <div className="w-20 h-20 rounded-full bg-brand-gold/10 flex items-center justify-center">
                   <svg className="w-10 h-10 text-brand-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                 </div>
                 <h2 className="font-serif text-3xl text-brand-light">Reservation Confirmed</h2>
                 <p className="text-brand-light/60 text-sm max-w-md">
                   Thank you, {formData.name}. We look forward to welcoming you on {formData.date || 'your selected date'}.
                 </p>
                 <button 
                  onClick={() => setIsSubmitted(false)}
                  className="mt-4 px-6 py-2 border border-brand-gold text-brand-gold rounded-full text-xs font-bold tracking-widest hover:bg-brand-gold hover:text-brand-dark transition-all duration-300"
                 >
                   MAKE ANOTHER PREPARATION
                 </button>
               </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Full Name */}
                <div>
                  <label htmlFor="name" className="block text-brand-gold text-[10px] uppercase tracking-widest font-bold mb-2">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="E.g. Alexander Chen"
                    className="w-full bg-[#0D0D0D] text-brand-light placeholder:text-brand-light/20 border border-brand-light/10 rounded-xl px-5 py-4 text-sm focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-all duration-300"
                  />
                </div>

                {/* Phone Number */}
                <div>
                  <label htmlFor="phone" className="block text-brand-gold text-[10px] uppercase tracking-widest font-bold mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    id="phone" 
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+1 (555) 000-0000"
                    className="w-full bg-[#0D0D0D] text-brand-light placeholder:text-brand-light/20 border border-brand-light/10 rounded-xl px-5 py-4 text-sm focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-all duration-300"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-6">
                  {/* Date */}
                  <div className="flex-1">
                    <label htmlFor="date" className="block text-brand-gold text-[10px] uppercase tracking-widest font-bold mb-2">Date</label>
                    <input 
                      type="date" 
                      id="date" 
                      name="date"
                      required
                      value={formData.date}
                      onChange={handleInputChange}
                      className="w-full bg-[#0D0D0D] text-brand-light placeholder:text-brand-light/20 border border-brand-light/10 rounded-xl px-5 py-4 text-sm focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-all duration-300 [&::-webkit-calendar-picker-indicator]:filter [&::-webkit-calendar-picker-indicator]:invert-[0.8]"
                    />
                  </div>

                  {/* Time */}
                  <div className="flex-1">
                    <label htmlFor="time" className="block text-brand-gold text-[10px] uppercase tracking-widest font-bold mb-2">Time</label>
                    <select 
                      id="time" 
                      name="time"
                      value={formData.time}
                      onChange={handleInputChange}
                      className="w-full bg-[#0D0D0D] text-brand-light border border-brand-light/10 rounded-xl px-5 py-4 text-sm focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold transition-all duration-300"
                    >
                      <option value="17:00">17:00</option>
                      <option value="17:30">17:30</option>
                      <option value="18:00">18:00</option>
                      <option value="18:30">18:30</option>
                      <option value="19:00">19:00</option>
                      <option value="19:30">19:30</option>
                      <option value="20:00">20:00</option>
                      <option value="20:30">20:30</option>
                    </select>
                  </div>
                </div>

                {/* Number of Guests */}
                <div>
                  <label className="block text-brand-gold text-[10px] uppercase tracking-widest font-bold mb-3">Number of Guests</label>
                  <div className="flex items-center gap-3">
                    {[1, 2, 3, 4].map(num => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => handleGuestSelect(num)}
                        className={`w-12 h-12 rounded-full border flex items-center justify-center text-sm transition-all duration-300 ${
                          formData.guests === num 
                            ? 'border-brand-gold bg-brand-gold text-brand-dark font-bold' 
                            : 'border-brand-light/10 text-brand-light/50 hover:border-brand-gold/50 hover:text-brand-light'
                        }`}
                      >
                        {num}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => handleGuestSelect(5)}
                      className={`w-12 h-12 rounded-full border flex items-center justify-center text-sm transition-all duration-300 ${
                        formData.guests === 5 
                          ? 'border-brand-gold bg-brand-gold text-brand-dark font-bold' 
                          : 'border-brand-light/10 text-brand-light/50 hover:border-brand-gold/50 hover:text-brand-light'
                      }`}
                    >
                      5+
                    </button>
                  </div>
                </div>

                {/* Submit Button */}
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-[#A31D24] text-white text-sm font-bold tracking-wider py-4 mt-4 rounded-xl hover:bg-red-800 hover:shadow-[0_0_15px_rgba(163,29,36,0.3)] transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? 'Confirming...' : 'Confirm Reservation'}
                  {!isSubmitting && <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>}
                </button>

                {/* Info Box */}
                <div className="mt-4 bg-[#0D0D0D]/50 border border-brand-gold/20 rounded-xl p-4 flex gap-4">
                  <div className="mt-0.5">
                    <div className="w-5 h-5 rounded-full bg-brand-gold/20 flex items-center justify-center">
                      <svg className="w-3 h-3 text-brand-gold" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-brand-gold text-xs font-bold mb-1">Preview Mode: Your table awaits</h4>
                    <p className="text-brand-light/40 text-[10px] leading-relaxed">
                      Once confirmed, you will receive a secure digital key via SMS. We observe a 15-minute grace period for all reservations.
                    </p>
                  </div>
                </div>

              </form>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Booking;
