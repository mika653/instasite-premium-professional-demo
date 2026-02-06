
import React from 'react';
import { MapPin, Phone, Clock, CreditCard, Shield } from 'lucide-react';
import { CLINIC_LOCATIONS } from '../constants';
import { ModularBadge } from '../components/ModularBadge';

const Clinics = () => {
  return (
    <div className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mb-16">
        <ModularBadge label="Clinic Information Module" />
        <h1 className="text-3xl sm:text-5xl font-bold mb-6">Our Practices</h1>
        <p className="text-xl text-stone-500 leading-relaxed">
          Dr. Maria Santos maintains hospital affiliations and private clinic schedules across Metro Manila’s premier medical districts.
        </p>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 mb-20">
        {CLINIC_LOCATIONS.map((clinic, idx) => (
          <div key={idx} className="bg-white border border-stone-100 rounded-3xl p-10 luxury-shadow">
            <h2 className="serif text-3xl font-bold mb-8 text-stone-900">{clinic.name}</h2>
            
            <div className="space-y-6 mb-10">
              <div className="flex gap-4">
                <div className="bg-salmon-50 p-2 rounded-lg h-fit text-salmon-400">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-sm uppercase tracking-wider text-stone-400 mb-1">Location</h4>
                  <p className="text-stone-800 font-medium">{clinic.address}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-salmon-50 p-2 rounded-lg h-fit text-salmon-400">
                  <Clock size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-sm uppercase tracking-wider text-stone-400 mb-1">Clinic Hours</h4>
                  <p className="text-stone-800 font-medium">{clinic.hours}</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-salmon-50 p-2 rounded-lg h-fit text-salmon-400">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-sm uppercase tracking-wider text-stone-400 mb-1">Direct Line</h4>
                  <p className="text-stone-800 font-medium">{clinic.phone}</p>
                </div>
              </div>
            </div>

            <div className="pt-8 border-t border-stone-100 flex flex-wrap gap-3">
              {clinic.affiliations.map(aff => (
                <span key={aff} className="px-3 py-1 bg-salmon-50 text-salmon-600 text-xs font-bold rounded-full uppercase tracking-tighter">
                  {aff}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* PAYMENT & INSURANCE MODULE */}
      <section className="bg-stone-50 rounded-[2.5rem] p-12 lg:p-20">
        <ModularBadge label="Payment & Insurance Block" />
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">Accepted Payments & Insurance</h2>
            <p className="text-stone-500 text-lg leading-relaxed mb-8">
              We aim to make your visit as smooth as possible. We accept a variety of payment methods and coordinate directly with major Filipino HMOs.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white p-6 rounded-2xl flex items-center gap-3 border border-salmon-200">
                <CreditCard className="text-salmon-400" />
                <span className="font-semibold">GCash / Maya</span>
              </div>
              <div className="bg-white p-6 rounded-2xl flex items-center gap-3 border border-salmon-200">
                <CreditCard className="text-salmon-400" />
                <span className="font-semibold">All Major Cards</span>
              </div>
            </div>
          </div>
          <div className="bg-white p-10 rounded-3xl luxury-shadow space-y-8">
            <h3 className="font-bold text-xl flex items-center gap-2">
              <Shield className="text-salmon-500" />
              Accredited Partners
            </h3>
            <div className="grid grid-cols-2 gap-y-6 gap-x-12 grayscale opacity-60">
               {/* Placeholders for HMO Logos */}
               <div className="text-center font-bold italic tracking-tighter text-2xl text-stone-300">MAXICARE</div>
               <div className="text-center font-bold italic tracking-tighter text-2xl text-stone-300">INTELLICARE</div>
               <div className="text-center font-bold italic tracking-tighter text-2xl text-stone-300">MEDICARD</div>
               <div className="text-center font-bold italic tracking-tighter text-2xl text-stone-300">PHILCARE</div>
            </div>
            <p className="text-xs text-stone-400 text-center italic">Please present a valid ID and LOA upon arrival.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Clinics;
