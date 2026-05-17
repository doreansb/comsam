import { useState, type ChangeEvent, type FormEvent } from 'react';
import { useInView } from '../hooks/useInView';
import { MapPin, Phone, Mail, MessageCircle, ArrowRight, Clock } from 'lucide-react';

export default function Contact() {
  const { ref, isInView } = useInView(0.05);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: '', email: '', phone: '', service: '', message: '' });
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const inputClasses = 'w-full px-5 py-3.5 rounded-xl border border-gray-200 bg-gray-50/50 text-gray-900 text-sm placeholder:text-gray-400 focus:ring-2 focus:ring-primary-500/20 focus:border-primary-400 focus:bg-white transition-all duration-300 outline-none';

  return (
    <section id="contact" className="relative section-padding bg-gray-50/80 overflow-hidden" ref={ref}>
      {/* Background accents */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent" />
      <div className="absolute top-1/4 -left-32 w-64 h-64 bg-primary-100/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 -right-32 w-64 h-64 bg-secondary-100/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative container-max">
        <div className={`text-center max-w-2xl mx-auto mb-20 ${isInView ? 'animate-fade-in-up' : 'opacity-0'}`}>
          <span className="section-label">Contactez-nous</span>
          <h2 className="section-title mb-5">
            Parlons de votre <span className="gradient-text">besoin</span>
          </h2>
          <p className="section-subtitle mx-auto">
            Nous sommes a votre ecoute. N'hesitez pas a nous contacter pour toute demande.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Contact info */}
          <div className={`lg:col-span-2 space-y-5 ${isInView ? 'animate-slide-in-left' : 'opacity-0'}`}>
            <div className="relative bg-gradient-to-br from-primary-700 via-primary-800 to-primary-950 rounded-3xl p-8 text-white overflow-hidden">
              {/* Decorative elements */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/[0.03] rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary-400/[0.05] rounded-full translate-y-1/2 -translate-x-1/2" />

              <div className="relative">
                <h3 className="text-xl font-bold mb-8">Informations de contact</h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 bg-white/[0.08] backdrop-blur-sm rounded-xl flex items-center justify-center shrink-0 border border-white/[0.06]">
                      <MapPin className="w-5 h-5 text-secondary-400" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm mb-0.5">Localisation</p>
                      <p className="text-white/50 text-sm">Av. Nsingi 108, Q/Herady, C/Selembao, Kinshasa</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 bg-white/[0.08] backdrop-blur-sm rounded-xl flex items-center justify-center shrink-0 border border-white/[0.06]">
                      <Phone className="w-5 h-5 text-secondary-400" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm mb-0.5">Telephone</p>
                      <p className="text-white/50 text-sm">+243 990 893 108</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 bg-white/[0.08] backdrop-blur-sm rounded-xl flex items-center justify-center shrink-0 border border-white/[0.06]">
                      <Mail className="w-5 h-5 text-secondary-400" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm mb-0.5">Email</p>
                      <p className="text-white/50 text-sm">Mulambaroberto923@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 bg-white/[0.08] backdrop-blur-sm rounded-xl flex items-center justify-center shrink-0 border border-white/[0.06]">
                      <Clock className="w-5 h-5 text-secondary-400" />
                    </div>
                    <div>
                      <p className="font-semibold text-sm mb-0.5">Horaires</p>
                      <p className="text-white/50 text-sm">Lun - Sam : 7h00 - 20h00</p>
                    </div>
                  </div>
                </div>

                {/* WhatsApp button */}
                <a
                  href="https://wa.me/243990893108"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 flex items-center justify-center gap-2.5 w-full py-4 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-xl transition-all duration-300 hover:-translate-y-0.5 shadow-lg shadow-green-500/20 hover:shadow-xl hover:shadow-green-500/30 text-sm"
                >
                  <MessageCircle className="w-5 h-5" />
                  Ecrire sur WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className={`lg:col-span-3 ${isInView ? 'animate-slide-in-right' : 'opacity-0'}`}>
            <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-8 sm:p-10 border border-gray-100/80 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-1">Envoyez-nous un message</h3>
              <p className="text-gray-500 text-sm mb-8">Nous vous repondrons dans les plus brefs delais.</p>

              <div className="grid sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                    Nom complet
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={inputClasses}
                    placeholder="Votre nom"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className={inputClasses}
                    placeholder="votre@email.com"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5 mb-5">
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">
                    Telephone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={inputClasses}
                    placeholder="+243 xxx xxx xxx"
                  />
                </div>
                <div>
                  <label htmlFor="service" className="block text-sm font-semibold text-gray-700 mb-2">
                    Service souhaite
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className={`${inputClasses} appearance-none cursor-pointer`}
                  >
                    <option value="">Selectionnez un service</option>
                    <option value="domicile">Services a domicile</option>
                    <option value="familiaux">Services familiaux</option>
                    <option value="education">Education</option>
                    <option value="mobilite">Mobilite</option>
                    <option value="professionnel">Services professionnels</option>
                    <option value="securite">Securite</option>
                  </select>
                </div>
              </div>

              <div className="mb-8">
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className={`${inputClasses} resize-none`}
                  placeholder="Decrivez votre besoin..."
                />
              </div>

              <button
                type="submit"
                className="w-full btn-primary justify-center !py-4 !rounded-xl"
              >
                {submitted ? (
                  'Message envoye avec succes !'
                ) : (
                  <>
                    Envoyer le message
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </>
                )}
              </button>

              {submitted && (
                <div className="mt-5 p-4 bg-green-50 rounded-xl border border-green-100 text-center">
                  <p className="text-sm text-green-700 font-medium">
                    Merci ! Nous vous recontacterons tres rapidement.
                  </p>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
