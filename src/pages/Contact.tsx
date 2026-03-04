import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from 'lucide-react';

const Contact = () => {
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState('submitting');
    
    const formData = new FormData(e.currentTarget);
    
    try {
      const response = await fetch('https://formspree.io/f/maqdzryk', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        setFormState('success');
      } else {
        setFormState('idle');
        alert('Oops! There was a problem submitting your form. Please try again.');
      }
    } catch (error) {
      setFormState('idle');
      alert('Oops! There was a problem submitting your form. Please try again.');
    }
  };

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="py-20 bg-slate-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl font-serif font-bold text-slate-900 mb-6">Get in Touch</h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              We are here to answer your questions and help you find the right care solution for your family. Reach out to us today.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-serif font-bold text-slate-900 mb-10">Contact Information</h2>
              
              <div className="space-y-8 mb-12">
                <div className="flex items-start space-x-6">
                  <div className="w-14 h-14 bg-teal-50 rounded-2xl flex items-center justify-center shrink-0">
                    <MapPin className="text-brand-primary w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg mb-1">Our Office</h4>
                    <p className="text-slate-600">52, Tapovan, Wardha Road, Nagpur</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-14 h-14 bg-teal-50 rounded-2xl flex items-center justify-center shrink-0">
                    <Phone className="text-brand-primary w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg mb-1">Phone & WhatsApp</h4>
                    <p className="text-slate-600">
                      <a href="tel:9922722025" className="hover:text-brand-primary transition-colors">+91 99227 22025 (Call)</a>
                    </p>
                    <p className="text-slate-600">
                      <a href="https://wa.me/917083416457" target="_blank" rel="noopener noreferrer" className="hover:text-brand-primary transition-colors">+91 70834 16457 (WhatsApp)</a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-14 h-14 bg-teal-50 rounded-2xl flex items-center justify-center shrink-0">
                    <Clock className="text-brand-primary w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg mb-1">Office Hours</h4>
                    <p className="text-slate-600">Mon - Sat: 9:00 AM - 7:00 PM</p>
                    <p className="text-slate-600">Sunday: By Appointment</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6">
                  <div className="w-14 h-14 bg-teal-50 rounded-2xl flex items-center justify-center shrink-0">
                    <Mail className="text-brand-primary w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg mb-1">Email Address</h4>
                    <p className="text-slate-600">
                      <a href="mailto:dongaonkaruday@gmail.com" className="hover:text-brand-primary transition-colors">dongaonkaruday@gmail.com</a>
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100">
                <h4 className="font-bold text-slate-900 mb-2">Owners</h4>
                <p className="text-slate-600">Uday Dongaonkar & Sagar K.</p>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-[3rem] p-8 md:p-12 shadow-2xl border border-slate-100">
              <h2 className="text-3xl font-serif font-bold text-slate-900 mb-8">Send us a Message</h2>
              
              {formState === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 bg-teal-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="text-brand-primary w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-4">Message Sent!</h3>
                  <p className="text-slate-600 mb-8">Thank you for reaching out. We will get back to you shortly.</p>
                  <button
                    onClick={() => setFormState('idle')}
                    className="text-brand-primary font-bold hover:underline"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <form 
                  onSubmit={handleSubmit} 
                  className="space-y-6"
                  action="https://formspree.io/f/maqdzryk"
                  method="POST"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Name</label>
                      <input
                        required
                        name="name"
                        type="text"
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-brand-primary focus:border-transparent outline-none transition-all"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-2">Phone Number</label>
                      <input
                        required
                        name="phone"
                        type="tel"
                        className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-brand-primary focus:border-transparent outline-none transition-all"
                        placeholder="Your phone number"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Service Required</label>
                    <select
                      required
                      name="service"
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-brand-primary focus:border-transparent outline-none transition-all appearance-none"
                    >
                      <option value="">Select a service</option>
                      <option value="nursing">Nursing Care</option>
                      <option value="medical">On-Demand Medical Services</option>
                      <option value="rehab">Treatment & Rehabilitation</option>
                      <option value="childcare">Childcare Services</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Message</label>
                    <textarea
                      required
                      name="message"
                      rows={4}
                      className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-brand-primary focus:border-transparent outline-none transition-all resize-none"
                      placeholder="How can we help you?"
                    ></textarea>
                  </div>

                  <button
                    disabled={formState === 'submitting'}
                    type="submit"
                    className="w-full bg-brand-primary text-white py-5 rounded-2xl text-lg font-bold hover:bg-teal-700 transition-all shadow-lg flex items-center justify-center disabled:opacity-70"
                  >
                    {formState === 'submitting' ? 'Sending...' : (
                      <>
                        Send Message <Send className="ml-2 w-5 h-5" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="h-[500px] bg-slate-100">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3722.378564264663!2d79.0664!3d21.101!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4bf9338870375%3A0x629161a0678d38c!2sWardha%20Rd%2C%20Nagpur%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1709200000000!5m2!1sen!2sin&q=52,Tapovan,Wardha Road,Nagpur"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Aasha Care Services Location"
        ></iframe>
      </section>
    </div>
  );
};

export default Contact;
