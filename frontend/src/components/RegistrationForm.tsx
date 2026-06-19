import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { User, Mail, Phone, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import { enquiryFormSchema } from '../schemas/enquirySchema';
import type { EnquiryFormData } from '../schemas/enquirySchema';
import { useRegisterEnquiry } from '../hooks/useRegisterEnquiry';

export const RegistrationForm: React.FC = () => {
  const { mutate, isPending, isSuccess, error, reset } = useRegisterEnquiry();

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<EnquiryFormData>({
    resolver: zodResolver(enquiryFormSchema),
    mode: 'onTouched',
  });

  const onSubmit = (data: EnquiryFormData) => {
    mutate(data, {
      onError: (err: any) => {
        if (err.errors && Array.isArray(err.errors)) {
          err.errors.forEach((beErr: any) => {
            setError(beErr.field as keyof EnquiryFormData, {
              type: 'server',
              message: beErr.message,
            });
          });
        }
      },
    });
  };

  return (
    <section id="register" className="py-24 relative overflow-hidden bg-slate-950/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Left text column */}
        <div className="lg:col-span-6 text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold text-accent-light mb-4">
            Secure Your Spot
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-6">
            Register for the Workshop
          </h2>
          <p className="text-slate-350 text-base sm:text-lg mb-8 leading-relaxed">
            Fill out the form to register your child. Once registered, our learning coordinators
            will reach out within 24 hours to schedule orientation and share onboarding kit details.
          </p>

          <div className="space-y-4">
            <div className="p-4 bg-slate-900/50 rounded-xl border border-slate-800 flex items-center gap-4">
              <span className="text-2xl font-bold text-accent">₹2,999</span>
              <span className="text-sm text-slate-400">All-inclusive fee (no hidden charges)</span>
            </div>
            <div className="p-4 bg-slate-900/50 rounded-xl border border-slate-800 flex items-center gap-4">
              <span className="text-2xl font-bold text-primary-light">15 July</span>
              <span className="text-sm text-slate-400">Workshop batch start date</span>
            </div>
          </div>
        </div>

        {/* Right form column */}
        <div className="lg:col-span-6">
          <div className="glass-card p-8 sm:p-10 relative">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/10 rounded-full blur-2xl pointer-events-none" />

            {isSuccess ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 text-emerald-450 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle className="w-10 h-10 text-emerald-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">Registration Successful!</h3>
                <p className="text-slate-400 text-sm mb-6 max-w-sm mx-auto">
                  Thank you for registering. A confirmation email has been dispatched to you.
                </p>
                <button onClick={() => reset()} className="btn-secondary py-2 px-6 text-sm">
                  Register Another Student
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
                {/* General server error */}
                {error && !(error as any).errors && (
                  <div className="p-4 bg-rose-500/10 border border-rose-500/20 text-rose-450 rounded-xl text-sm flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0" />
                    <span>{error.message}</span>
                  </div>
                )}

                {/* Name Field */}
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-slate-350 mb-2">
                    Child's Full Name
                  </label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                    <input
                      id="name"
                      type="text"
                      placeholder="Enter child's full name"
                      className="w-full pl-12 pr-4 py-3.5 bg-slate-950 border border-slate-800 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      {...register('name')}
                    />
                  </div>
                  {errors.name && (
                    <p className="text-xs text-rose-450 mt-1.5 flex items-center gap-1.5" role="alert">
                      <AlertCircle className="w-3.5 h-3.5 text-rose-400" />
                      {errors.name.message}
                    </p>
                  )}
                </div>

                {/* Email Field */}
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-slate-350 mb-2">
                    Contact Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                    <input
                      id="email"
                      type="email"
                      placeholder="Enter contact email address"
                      className="w-full pl-12 pr-4 py-3.5 bg-slate-950 border border-slate-800 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      {...register('email')}
                    />
                  </div>
                  {errors.email && (
                    <p className="text-xs text-rose-450 mt-1.5 flex items-center gap-1.5" role="alert">
                      <AlertCircle className="w-3.5 h-3.5 text-rose-400" />
                      {errors.email.message}
                    </p>
                  )}
                </div>

                {/* Phone Field */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-slate-350 mb-2">
                    Parent's Mobile Number
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                    <input
                      id="phone"
                      type="tel"
                      placeholder="Enter 10-digit mobile number"
                      className="w-full pl-12 pr-4 py-3.5 bg-slate-950 border border-slate-800 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      {...register('phone')}
                    />
                  </div>
                  {errors.phone && (
                    <p className="text-xs text-rose-450 mt-1.5 flex items-center gap-1.5" role="alert">
                      <AlertCircle className="w-3.5 h-3.5 text-rose-400" />
                      {errors.phone.message}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button type="submit" disabled={isPending} className="btn-primary w-full py-4 mt-2">
                  {isPending ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" /> Submitting...
                    </>
                  ) : (
                    'Enroll Now'
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
