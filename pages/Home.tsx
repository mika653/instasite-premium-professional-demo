
import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Quote, ChevronLeft, ChevronRight, Award } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DOCTOR_NAME, SERVICES, TESTIMONIALS } from '../constants';
import { ModularBadge } from '../components/ModularBadge';

const Home = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const nextTestimonial = () => {
    setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const prevTestimonial = () => {
    setActiveTestimonial((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <div className="pb-20">
      {/* HERO SECTION MODULE - UPDATED WITH IMAGE */}
      <section className="relative bg-stone-50 overflow-hidden py-16 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div className="max-w-2xl">
              <ModularBadge label="Hero Section Module (Visual Edition)" />
              <h1 className="text-5xl lg:text-7xl font-bold text-stone-900 leading-[1.1] mb-6">
                Empowering your health with <span className="italic serif">expertise</span> and <span className="italic serif">compassion</span>.
              </h1>
              <p className="text-xl text-stone-500 mb-10 leading-relaxed max-w-xl">
                Dr. Maria Santos provides premium, patient-centric internal medicine in Metro Manila. 
                Modern care built on a foundation of trust and professional authority.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link 
                  to="/book" 
                  className="bg-salmon-500 text-white px-8 py-4 rounded-full font-medium hover:bg-salmon-600 transition-all text-center flex items-center justify-center gap-2 group"
                >
                  Book a Consultation
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link 
                  to="/clinics" 
                  className="bg-white text-stone-900 border border-stone-200 px-8 py-4 rounded-full font-medium hover:bg-stone-50 transition-all text-center"
                >
                  View Clinic Schedule
                </Link>
              </div>
            </div>

            <div className="relative group">
              {/* Decorative background for the image */}
              <div className="absolute -inset-4 bg-salmon-200/50 rounded-[3rem] -rotate-2 scale-95 group-hover:rotate-0 group-hover:scale-100 transition-transform duration-700" />
              
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] luxury-shadow">
                <img 
                  src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=800" 
                  alt="Portrait of Dr. Maria Santos"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Floating Trust Card */}
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl border border-stone-100 hidden sm:flex items-center gap-4 animate-in slide-in-from-left duration-700 delay-300">
                <div className="w-12 h-12 bg-salmon-500 text-white rounded-full flex items-center justify-center">
                  <Award size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-stone-400 uppercase tracking-widest">Certified By</p>
                  <p className="font-bold text-stone-900 leading-none mt-1 text-sm">PH Board of Medicine</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Abstract Background Element */}
        <div className="absolute top-0 right-0 w-1/4 h-full bg-salmon-100/30 -skew-x-12 transform translate-x-1/2 hidden lg:block" />
      </section>

      {/* TRUST BADGE STRIP */}
      <div className="bg-white border-y border-stone-100 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 opacity-60">
            <div className="flex items-center gap-2 font-medium text-stone-500">
              <CheckCircle2 size={20} className="text-salmon-400" />
              <span>15+ Years Experience</span>
            </div>
            <div className="flex items-center gap-2 font-medium text-stone-500">
              <CheckCircle2 size={20} className="text-salmon-400" />
              <span>Board Certified Internal Med</span>
            </div>
            <div className="flex items-center gap-2 font-medium text-stone-500">
              <CheckCircle2 size={20} className="text-salmon-400" />
              <span>St. Luke's Affiliated</span>
            </div>
            <div className="flex items-center gap-2 font-medium text-stone-500">
              <CheckCircle2 size={20} className="text-salmon-400" />
              <span>HMO Accredited</span>
            </div>
          </div>
        </div>
      </div>

      {/* DOCTOR INTRO MODULE */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <ModularBadge label="Professional Profile Module" />
            <img 
              src="https://picsum.photos/seed/doctor-maria/800/1000" 
              alt={DOCTOR_NAME}
              className="rounded-2xl grayscale hover:grayscale-0 transition-all duration-700 aspect-[4/5] object-cover luxury-shadow"
            />
            <div className="absolute -bottom-6 -right-6 bg-salmon-600 text-white p-8 rounded-2xl hidden lg:block">
              <p className="serif italic text-2xl mb-1">"Compassion is the heart of medicine."</p>
              <p className="text-xs uppercase tracking-widest text-stone-400">— {DOCTOR_NAME}</p>
            </div>
          </div>
          <div>
            <span className="text-stone-400 font-semibold tracking-widest uppercase text-xs mb-4 block">Meet Your Doctor</span>
            <h2 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight">Quiet luxury meets world-class healthcare.</h2>
            <div className="space-y-6 text-stone-600 leading-relaxed text-lg">
              <p>
                Dr. Maria Santos is a distinguished consultant physician based in Metro Manila, 
                specializing in comprehensive internal medicine and chronic disease management.
              </p>
              <p>
                With over a decade of practice at premier institutions like St. Luke's Medical Center, 
                she believes that every patient deserves a healthcare experience that is as professional as it is personal.
              </p>
            </div>
            <Link 
              to="/about" 
              className="mt-10 inline-flex items-center gap-2 font-medium text-salmon-600 border-b-2 border-salmon-200 pb-1 hover:border-salmon-600 transition-all"
            >
              Learn about Dr. Santos
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES GRID MODULE */}
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-16">
            <div className="max-w-xl">
              <ModularBadge label="Service Grid Module" />
              <h2 className="text-4xl font-bold mb-4">Core Medical Services</h2>
              <p className="text-stone-500 text-lg">Structured for easy editing and scalability to suit any medical specialty.</p>
            </div>
            <Link to="/services" className="hidden sm:flex items-center gap-2 text-stone-900 font-medium group">
              View all services <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <div key={service.id} className="bg-white p-10 rounded-2xl luxury-shadow border border-stone-100 hover:border-stone-300 transition-all group">
                <div className="w-12 h-12 bg-salmon-50 rounded-xl flex items-center justify-center mb-8 group-hover:bg-salmon-500 group-hover:text-white transition-all">
                   <CheckCircle2 size={24} />
                </div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-stone-500 leading-relaxed mb-8">{service.description}</p>
                <Link to={`/services#${service.id}`} className="text-stone-900 text-sm font-bold flex items-center gap-1">
                  Learn more <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PATIENT TESTIMONIALS CAROUSEL MODULE */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="inline-block">
              <ModularBadge label="Dynamic Carousel Module" />
            </div>
            <h2 className="text-4xl font-bold mb-4">Patient Experiences</h2>
            <p className="text-stone-500 text-lg max-w-2xl mx-auto">
              Real feedback from individuals and families under Dr. Santos's care.
            </p>
          </div>

          <div className="relative max-w-5xl mx-auto">
            {/* Subtle Controls */}
            <div className="absolute top-1/2 -translate-y-1/2 -left-4 lg:-left-20 z-10">
              <button 
                onClick={prevTestimonial}
                className="p-4 rounded-full border border-stone-100 text-stone-400 hover:text-salmon-500 hover:border-salmon-500 transition-all bg-white shadow-sm"
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={24} />
              </button>
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 -right-4 lg:-right-20 z-10">
              <button 
                onClick={nextTestimonial}
                className="p-4 rounded-full border border-stone-100 text-stone-400 hover:text-salmon-500 hover:border-salmon-500 transition-all bg-white shadow-sm"
                aria-label="Next testimonial"
              >
                <ChevronRight size={24} />
              </button>
            </div>

            {/* Carousel Content */}
            <div className="relative min-h-[400px] flex items-center">
              {TESTIMONIALS.map((testimonial, index) => (
                <div 
                  key={testimonial.id}
                  className={`absolute inset-0 transition-all duration-700 ease-in-out transform flex flex-col items-center justify-center text-center p-8 lg:p-16 rounded-[2.5rem] bg-stone-50 border border-stone-100 shadow-sm ${
                    index === activeTestimonial 
                      ? 'opacity-100 translate-x-0 scale-100' 
                      : index < activeTestimonial 
                        ? 'opacity-0 -translate-x-full scale-95 pointer-events-none' 
                        : 'opacity-0 translate-x-full scale-95 pointer-events-none'
                  }`}
                >
                  <Quote size={48} className="text-salmon-200 mb-8" />
                  <p className="serif italic text-2xl lg:text-3xl text-stone-800 leading-relaxed mb-10 max-w-3xl">
                    "{testimonial.quote}"
                  </p>
                  
                  <div className="flex flex-col items-center gap-4">
                    {testimonial.image && (
                      <img 
                        src={testimonial.image} 
                        alt={testimonial.author} 
                        className="w-16 h-16 rounded-full object-cover grayscale border-2 border-white shadow-md"
                      />
                    )}
                    <div>
                      <h4 className="font-bold text-stone-900 text-lg">{testimonial.author}</h4>
                      <p className="text-xs text-stone-400 uppercase tracking-widest font-semibold">{testimonial.title}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Page Indicators */}
            <div className="flex justify-center gap-2 mt-12">
              {TESTIMONIALS.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTestimonial(index)}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    index === activeTestimonial ? 'w-8 bg-salmon-500' : 'w-2 bg-salmon-200 hover:bg-salmon-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="py-24 bg-gradient-to-br from-salmon-600 to-salmon-800 text-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <ModularBadge label="Global CTA Module" />
          <h2 className="text-4xl lg:text-5xl font-bold mb-8 leading-tight">Start your path to better health today.</h2>
          <p className="text-salmon-200/70 text-lg mb-12 max-w-2xl mx-auto">
            Book an appointment online instantly. Select your preferred clinic and time slot in less than 2 minutes.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/book" className="bg-white text-salmon-700 px-10 py-5 rounded-full font-bold hover:bg-salmon-50 transition-all">
              Book Appointment
            </Link>
            <Link to="/contact" className="border border-salmon-300/40 text-white px-10 py-5 rounded-full font-bold hover:bg-salmon-700 transition-all">
              Contact Clinic
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
