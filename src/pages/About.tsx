import React from 'react';
import { motion } from 'motion/react';
import { Heart, Target, Star, MapPin, Shield } from 'lucide-react';

const About = () => {
  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="py-20 bg-teal-50 border-b border-teal-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl font-serif font-bold text-slate-900 mb-6">About Aasha Care Services</h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              "Aasha," meaning hope, is the foundation of everything we do. We are not just a service provider; we are a partner in your family's health and wellness journey.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-10 h-10 bg-teal-50 rounded-full flex items-center justify-center">
              <Heart className="text-brand-primary w-6 h-6" />
            </div>
            <span className="text-brand-primary font-bold tracking-wider uppercase text-sm">Who We Are</span>
          </div>
          <h2 className="text-4xl font-serif font-bold text-slate-900 mb-8">A Vision of Hope and Healing</h2>
          <div className="space-y-6 text-lg text-slate-600 leading-relaxed mb-12">
            <p>
              At Aasha Care Services, we believe that true care goes far beyond mere medical treatment; it involves empathy, trust, and a genuine desire to improve the quality of life for those we serve.
            </p>
            <p>
              Founded and led by Mr. Uday Dongaonkar, our organization was born out of a vision to bring professional, reliable healthcare and childcare support to families in Nagpur. We understand that allowing someone into your home to care for a sick parent or a newborn requires a tremendous amount of trust.
            </p>
            <p>
              That is why we have dedicated ourselves to creating a service that treats every patient and child with the same love and attention we would give our own families.
            </p>
          </div>
          
          <div className="inline-block bg-slate-50 p-8 rounded-3xl border border-slate-100">
            <p className="font-bold text-slate-900 text-xl">Mr. Uday Dongaonkar</p>
            <p className="text-slate-500">Founder & Owner</p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <svg viewBox="0 0 400 400" className="w-full h-full">
            <circle cx="200" cy="200" r="150" fill="none" stroke="white" strokeWidth="1" strokeDasharray="10 10" />
            <circle cx="200" cy="200" r="100" fill="none" stroke="white" strokeWidth="1" />
          </svg>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-brand-primary rounded-full mb-8">
              <Target className="w-8 h-8" />
            </div>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-8">Our Mission</h2>
            <p className="text-2xl md:text-3xl font-serif italic mb-12 text-teal-100 leading-relaxed">
              "The hope... for a healthy, happy life."
            </p>
            <div className="text-lg text-slate-300 space-y-6 leading-relaxed text-left md:text-center">
              <p>
                We aim to bridge the worrying gap between hospital-grade care and the comfort of home. We know that healing happens best in a familiar, comfortable environment surrounded by loved ones.
              </p>
              <p>
                Our goal is to make this possible by bringing the expertise of a medical facility to your doorstep. We reject the "one size fits all" approach, offering fully personalized care plans tailored to the specific physical, emotional, and medical needs of your family.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-slate-900 mb-4">Why Families Trust Us</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Our commitment to excellence and empathy sets us apart.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Trusted Leadership',
                desc: 'Under Mr. Uday Dongaonkar, we operate with the highest standards of integrity and accountability.',
                icon: Star
              },
              {
                title: 'Professional & Vetted Staff',
                desc: 'Rigorous vetting and expert training. We hire for character, ensuring our staff is kind and patient.',
                icon: Shield
              },
              {
                title: 'A Holistic Approach',
                desc: 'We focus on the person as a whole—physical recovery, emotional well-being, and lifestyle support.',
                icon: Heart
              },
              {
                title: 'Your Local Neighbors',
                desc: 'Located at Wardha Road, Nagpur. We understand the local context and are ready to respond quickly.',
                icon: MapPin
              }
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-10 rounded-[2rem] bg-slate-50 border border-slate-100 hover:shadow-xl transition-all"
              >
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm">
                  <item.icon className="text-brand-primary w-7 h-7" />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-4">{item.title}</h3>
                <p className="text-lg text-slate-600 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
