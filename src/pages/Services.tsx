import React from 'react';
import { motion } from 'motion/react';
import { Activity, Stethoscope, Baby, HeartPulse, CheckCircle2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services = () => {
  const services = [
    {
      id: 'nursing',
      icon: HeartPulse,
      title: 'Uninterrupted Nursing Care',
      subtitle: 'Compassionate & Professional Care, Around the Clock',
      desc: 'Our team of certified and experienced nurses is equipped to handle complex medical conditions, providing hospital-grade care in the comfort of your home.',
      features: [
        'Continuous Monitoring: 24/7 observation of vital signs.',
        'Post-Surgical Care: Expert wound dressing and catheter management.',
        'Chronic Disease Management: Specialized care for Diabetes & Hypertension.',
        'Geriatric Care: Respectful assistance for elderly family members.',
        'Medication Management: Timely and accurate administration.'
      ],
      image: 'https://5.imimg.com/data5/SELLER/Default/2021/3/SC/WB/CQ/55164712/homecare-and-healthcare-at-home-500x500.jpg'
    },
    {
      id: 'medical',
      icon: Stethoscope,
      title: 'On-Demand Medical Services',
      subtitle: 'Expert Healthcare, Delivered to Your Doorstep',
      desc: 'We coordinate a network of healthcare professionals to visit your home, making high-quality healthcare accessible and hassle-free.',
      features: [
        'Doctor Consultations: Home visits by Physicians or Specialists.',
        'Physiotherapy Sessions: Personalized rehab in your living room.',
        'Pathology & Diagnostics: Home sample collection for lab tests.',
        'Tailored Plans: Scheduled based on health requirements.'
      ],
      image: 'https://doctorscentral.in/wp-content/uploads/2024/08/doctor-nurses-special-equipment__1_-removebg-preview.png'
    },
    {
      id: 'rehab',
      icon: Activity,
      title: 'Treatment & Rehabilitation',
      subtitle: 'A Pathway to Recovery and Independence',
      desc: 'Designed for patients who have undergone major medical events and need intensive support to regain their independence.',
      features: [
        'Admission Facilitation: Assistance with hospital formalities.',
        'Post-Operative Rehabilitation: Structured programs for strength.',
        'Neurological Rehabilitation: Support for stroke survivors.',
        'Psychological Support: Coping with lifestyle changes.'
      ],
      image: 'https://integrishealth.org/resources/on-your-health/-/media/blog/18-may/physical-therapy.png?revision=7c859738-03f0-47e5-8a5d-45f92280c059'
    },
    {
      id: 'childcare',
      icon: Baby,
      title: 'Childcare Services',
      subtitle: 'Expert Care for Your Little Ones',
      desc: 'Skilled and trustworthy nannies (madatnis) who are experts in handling newborns and infants, allowing parents to rest and recover.',
      features: [
        'Newborn Care: Feeding, burping, and settling techniques.',
        'Mother & Baby Hygiene: Maintaining a sterile environment.',
        'Sleep Routine Management: Healthy sleep patterns.',
        'Toddler Care: Engaging and safe care for small children.',
        'Postnatal Support: Dietary advice and recovery support.'
      ],
      image: 'https://5.imimg.com/data5/SELLER/Default/2022/2/DE/WX/SO/123259219/capture-500x500.jpg'
    }
  ];

  return (
    <div className="flex flex-col">
      {/* Header */}
      <section className="py-20 bg-brand-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl font-serif font-bold mb-6">Our Specialized Services</h1>
            <p className="text-xl text-teal-50 opacity-90 leading-relaxed">
              We bring professional medical expertise and nurturing care to your home, ensuring a faster recovery and a happier family life.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="space-y-32">
            {services.map((service, idx) => (
              <div key={service.id} className={`flex flex-col lg:flex-row gap-16 items-center ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}>
                <motion.div
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="w-full lg:w-1/2"
                >
                  <div className="relative">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="rounded-[3rem] shadow-2xl w-full h-[500px] object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-3xl shadow-xl hidden md:block">
                      <service.icon className="text-brand-primary w-12 h-12" />
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, x: idx % 2 === 0 ? 50 : -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="w-full lg:w-1/2"
                >
                  <span className="text-brand-primary font-bold tracking-wider uppercase text-sm mb-4 block">Service {idx + 1}</span>
                  <h2 className="text-4xl font-serif font-bold text-slate-900 mb-4">{service.title}</h2>
                  <h3 className="text-xl font-medium text-slate-500 mb-6">{service.subtitle}</h3>
                  <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                    {service.desc}
                  </p>
                  
                  <div className="space-y-4 mb-10">
                    {service.features.map((feature, fIdx) => (
                      <div key={fIdx} className="flex items-start space-x-3">
                        <CheckCircle2 className="text-brand-primary w-6 h-6 shrink-0 mt-0.5" />
                        <span className="text-slate-700 font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Link
                    to="/contact"
                    className="inline-flex items-center text-brand-primary font-bold text-lg hover:underline underline-offset-8"
                  >
                    Inquire About This Service <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-serif font-bold text-slate-900 mb-8">Need a Custom Care Plan?</h2>
          <p className="text-xl text-slate-600 mb-10">
            Every patient and child is unique. We offer fully personalized care plans tailored to your specific needs.
          </p>
          <Link
            to="/contact"
            className="bg-brand-primary text-white px-10 py-5 rounded-full text-xl font-bold hover:bg-teal-700 transition-all shadow-xl"
          >
            Schedule a Consultation
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Services;
