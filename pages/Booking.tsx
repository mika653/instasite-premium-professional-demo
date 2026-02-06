
import React, { useState } from 'react';
import { Calendar, User, Mail, Phone, MessageSquare, ChevronRight, CheckCircle } from 'lucide-react';
import { ModularBadge } from '../components/ModularBadge';

const Booking = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    clinic: '',
    reason: ''
  });

  const nextStep = () => setStep(step + 1);
  const isSubmitted = step === 4;

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-20 bg-stone-50 px-4">
      <div className="max-w-2xl w-full bg-white rounded-3xl luxury-shadow overflow-hidden">
        <div className="p-8 lg:p-12 border-b border-salmon-100 bg-gradient-to-r from-salmon-600 to-salmon-700 text-white relative">
          <ModularBadge label="Booking Engine Module" />
          <h1 className="text-3xl font-bold mb-2">Request an Appointment</h1>
          <p className="text-stone-400">Complete the steps below and our clinic secretary will confirm within 24 hours.</p>
          
          {/* Progress Indicator */}
          <div className="mt-8 flex gap-2">
            {[1, 2, 3].map((s) => (
              <div 
                key={s} 
                className={`h-1 flex-grow rounded-full transition-all ${
                  step >= s ? 'bg-white' : 'bg-salmon-400/40'
                }`} 
              />
            ))}
          </div>
        </div>

        <div className="p-8 lg:p-12">
          {!isSubmitted ? (
            <div className="space-y-8 animate-in fade-in duration-500">
              {step === 1 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-bold">Step 1: Contact Information</h3>
                  <div className="space-y-4">
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                      <input 
                        type="text" 
                        placeholder="Full Name" 
                        className="w-full pl-12 pr-4 py-4 rounded-xl border border-stone-200 focus:border-salmon-500 outline-none transition-all"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                      />
                    </div>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                      <input 
                        type="email" 
                        placeholder="Email Address" 
                        className="w-full pl-12 pr-4 py-4 rounded-xl border border-stone-200 focus:border-salmon-500 outline-none transition-all"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={18} />
                      <input 
                        type="tel" 
                        placeholder="Mobile Number (+63)" 
                        className="w-full pl-12 pr-4 py-4 rounded-xl border border-stone-200 focus:border-salmon-500 outline-none transition-all"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      />
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-bold">Step 2: Preferred Clinic</h3>
                  <div className="space-y-4">
                    {['St. Luke\'s Medical Center (GBC)', 'Makati Medical Center', 'Online Teleconsultation'].map((clinic) => (
                      <button 
                        key={clinic}
                        onClick={() => setFormData({...formData, clinic})}
                        className={`w-full text-left p-6 rounded-2xl border-2 transition-all flex justify-between items-center ${
                          formData.clinic === clinic ? 'border-salmon-500 bg-salmon-50' : 'border-stone-100 hover:border-salmon-200'
                        }`}
                      >
                        <span className="font-semibold">{clinic}</span>
                        {formData.clinic === clinic && <CheckCircle className="text-salmon-500" size={20} />}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-6">
                  <h3 className="text-xl font-bold">Step 3: Reason for Visit</h3>
                  <div className="relative">
                    <MessageSquare className="absolute left-4 top-6 text-stone-400" size={18} />
                    <textarea 
                      rows={4}
                      placeholder="Briefly describe your medical concern (Optional)" 
                      className="w-full pl-12 pr-4 py-4 rounded-xl border border-stone-200 focus:border-salmon-500 outline-none transition-all"
                      value={formData.reason}
                      onChange={(e) => setFormData({...formData, reason: e.target.value})}
                    />
                  </div>
                  <p className="text-xs text-stone-400 leading-relaxed">
                    By submitting, you agree to our data privacy policy in compliance with the Philippines Data Privacy Act of 2012.
                  </p>
                </div>
              )}

              <div className="pt-4 flex justify-between items-center">
                {step > 1 && (
                  <button onClick={() => setStep(step - 1)} className="text-stone-400 font-bold px-4 py-2 hover:text-stone-600">
                    Back
                  </button>
                )}
                <div className="ml-auto">
                   <button 
                    onClick={nextStep}
                    disabled={step === 1 && !formData.name}
                    className="bg-salmon-500 text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-salmon-600 disabled:opacity-30 transition-all"
                  >
                    {step === 3 ? 'Confirm Request' : 'Continue'}
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-10 animate-in zoom-in duration-500">
              <div className="w-20 h-20 bg-salmon-50 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={40} className="text-salmon-500" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Request Received</h3>
              <p className="text-stone-500 mb-8 max-w-sm mx-auto">
                Thank you, {formData.name}. Our clinic staff will review your request and contact you via phone shortly.
              </p>
              <button 
                onClick={() => setStep(1)} 
                className="text-salmon-600 font-bold hover:underline"
              >
                Back to Home
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Booking;
