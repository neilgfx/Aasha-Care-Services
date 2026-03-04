import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Heart, Shield, Users, Clock, ArrowRight, CheckCircle2 } from 'lucide-react';

const Home = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://media.licdn.com/dms/image/v2/D5612AQELBfzWNXSJiQ/article-cover_image-shrink_720_1280/B56Zf06ZnwHYAY-/0/1752160652540?e=2147483647&v=beta&t=djuqXRW8XB9DelXbEHBGtuZYNhBNkOHpQOT7ET6HQLg"
            alt="Compassionate Care"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <span className="inline-block px-4 py-1.5 bg-teal-50 text-brand-primary rounded-full text-sm font-semibold mb-6 tracking-wide uppercase">
              Trusted Care in Nagpur
            </span>
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-slate-900 leading-[1.1] mb-6">
              Compassionate Care at Your <span className="text-brand-primary">Doorstep</span>
            </h1>
            <p className="text-xl text-slate-600 mb-10 leading-relaxed">
              Aasha: The hope... for a healthy, happy life. Professional healthcare and childcare services tailored to your family's needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/contact"
                className="bg-brand-primary text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-teal-700 transition-all shadow-xl hover:shadow-teal-200/50 flex items-center justify-center"
              >
                Contact Us Today <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link
                to="/services"
                className="bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded-full text-lg font-semibold hover:bg-slate-50 transition-all flex items-center justify-center"
              >
                Our Services
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Welcome Message */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative"
            >
              <img
                src="https://content.jdmagicbox.com/v2/comp/gurgaon/e2/011pxx11.xx11.180219160725.w2e2/catalogue/singh-nursing-bureau-gurgaon-sector-39-gurgaon-nurse-bureaus-0sz0gtynyj.jpg"
                alt="Caregiver with elderly"
                className="rounded-3xl shadow-2xl relative z-10"
                referrerPolicy="no-referrer"
              />
              <div className="absolute -bottom-6 -right-6 w-64 bg-brand-primary p-8 rounded-3xl shadow-xl z-20 hidden md:block">
                <p className="text-white font-serif text-xl italic">"The hope... for a healthy, happy life."</p>
              </div>
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-teal-50 rounded-full -z-0"></div>
            </motion.div>

            <div>
              <h2 className="text-4xl font-serif font-bold text-slate-900 mb-8">Welcome to Aasha Care Services</h2>
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                <p>
                  We understand that nothing matters more than the health and well-being of your loved ones. Whether you are recovering from an illness, need professional medical attention, or are welcoming a new bundle of joy into the family, Aasha is here to support you.
                </p>
                <p>
                  We bring high-quality healthcare and childcare services directly to your home in Nagpur, ensuring comfort, safety, and peace of mind. With a team of trained professionals and a commitment to excellence, we strive to make life healthier and happier for every family we serve.
                </p>
              </div>
              <div className="mt-10 grid grid-cols-2 gap-6">
                <div className="flex items-center space-x-3">
                  <CheckCircle2 className="text-brand-primary w-6 h-6" />
                  <span className="font-medium text-slate-700">Verified Caregivers</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle2 className="text-brand-primary w-6 h-6" />
                  <span className="font-medium text-slate-700">24/7 Support</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle2 className="text-brand-primary w-6 h-6" />
                  <span className="font-medium text-slate-700">Personalized Plans</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle2 className="text-brand-primary w-6 h-6" />
                  <span className="font-medium text-slate-700">Nagpur Local</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Contact / Hire Section */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-brand-primary rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <div className="absolute top-0 left-0 w-64 h-64 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
              <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full translate-x-1/2 translate-y-1/2"></div>
            </div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative z-10 max-w-3xl mx-auto"
            >
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">Professional Care At Your Doorstep</h2>
              <p className="text-teal-50 text-xl mb-10 opacity-90">
                Connect with verified, experienced caregivers for elder care, patient care, baby care, and more. Trusted support when you need it most.
              </p>
              <a
                href="tel:9922722025"
                className="inline-block bg-white text-brand-primary px-10 py-5 rounded-full text-xl font-bold hover:bg-teal-50 transition-all shadow-lg"
              >
                Hire a Caregiver Now
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-serif font-bold text-slate-900 mb-4">Why Choose Aasha?</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">We combine professional medical expertise with the warmth and comfort of your own home.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Heart, title: 'Compassionate', desc: 'We treat every patient like our own family.' },
              { icon: Shield, title: 'Vetted Staff', desc: 'Rigorous background checks and expert training.' },
              { icon: Users, title: 'Expert Team', desc: 'Certified nurses and experienced nannies.' },
              { icon: Clock, title: '24/7 Care', desc: 'Uninterrupted supervision for peace of mind.' },
            ].map((feature, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 rounded-3xl bg-slate-50 hover:bg-white hover:shadow-xl transition-all border border-transparent hover:border-slate-100 group"
              >
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-sm group-hover:bg-brand-primary transition-colors">
                  <feature.icon className="text-brand-primary w-7 h-7 group-hover:text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-600 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
