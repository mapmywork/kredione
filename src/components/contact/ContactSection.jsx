import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { MapPin, Phone, Mail, Send, Calendar, Navigation } from 'lucide-react';
import { businessInfo } from '../../data/businessData';

const ContactSection = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    // Here you would typically handle form submission
    alert("Thank you! Your enquiry has been sent successfully.");
    reset();
  };

  return (
    <section id="contact" className="py-24 bg-light relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-accent font-bold tracking-wider uppercase text-sm mb-2 block">Get in Touch</span>
            <h2 className="text-4xl md:text-5xl font-black text-dark mb-6">Start Your Journey</h2>
            <p className="text-gray-600 text-lg">Have a question or ready to book? Fill out the form below or contact us directly. Our team is available 24/7.</p>
          </motion.div>
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100 flex flex-col lg:flex-row">
          
          {/* Contact Info & Map Side */}
          <div className="lg:w-2/5 bg-dark text-white p-10 relative overflow-hidden flex flex-col justify-between">
            {/* Background Map Graphic Overlay */}
            <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-primary rounded-full blur-3xl opacity-50"></div>
            
            <div className="relative z-10">
              <h3 className="text-3xl font-bold mb-8">Contact Information</h3>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0 border border-white/20">
                    <Phone className="text-accent" size={24} />
                  </div>
                  <div>
                    <p className="text-white/60 text-sm font-medium mb-1">Call Us 24/7</p>
                    <a href="tel:+917880042400" className="text-xl font-bold hover:text-accent transition-colors">{businessInfo.phone}</a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0 border border-white/20">
                    <Mail className="text-accent" size={24} />
                  </div>
                  <div>
                    <p className="text-white/60 text-sm font-medium mb-1">Email Address</p>
                    <a href={`mailto:${businessInfo.email}`} className="text-lg font-bold hover:text-accent transition-colors">{businessInfo.email}</a>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center shrink-0 border border-white/20">
                    <MapPin className="text-accent" size={24} />
                  </div>
                  <div>
                    <p className="text-white/60 text-sm font-medium mb-1">Location</p>
                    <p className="text-lg font-bold">{businessInfo.address}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Simulated Map Graphic Placeholder */}
            <div className="mt-12 relative z-10 bg-white/5 rounded-2xl p-4 border border-white/10 flex items-center justify-center h-48 overflow-hidden group cursor-pointer">
              <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center opacity-40 mix-blend-luminosity group-hover:opacity-60 group-hover:scale-105 transition-all duration-700"></div>
              <div className="relative flex flex-col items-center bg-dark/80 px-4 py-2 rounded-xl backdrop-blur-sm border border-white/20 group-hover:bg-primary/90 transition-colors">
                <Navigation size={20} className="text-accent mb-1 group-hover:text-white" />
                <span className="text-sm font-semibold">View on Maps</span>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="lg:w-3/5 p-10 lg:p-12">
            <h3 className="text-2xl font-bold text-dark mb-8">Send us an Enquiry</h3>
            
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                  <input 
                    {...register("name", { required: true })} 
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                    placeholder="John Doe"
                  />
                  {errors.name && <span className="text-red-500 text-xs mt-1">This field is required</span>}
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
                  <input 
                    {...register("phone", { required: true })} 
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                    placeholder="+91 7880042400"
                  />
                  {errors.phone && <span className="text-red-500 text-xs mt-1">This field is required</span>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Service Required</label>
                  <select 
                    {...register("service", { required: true })}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                  >
                    <option value="">Select a service</option>
                    <option value="flights">Flight Booking</option>
                    <option value="cabs">Taxi & Outstation</option>
                    <option value="hotels">Hotels</option>
                    <option value="yatras">Sacred Yatras</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">Travel Date</label>
                  <div className="relative">
                    <input 
                      type="date"
                      {...register("date")}
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Message</label>
                <textarea 
                  {...register("message")}
                  rows="4"
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none"
                  placeholder="Tell us about your travel plans..."
                ></textarea>
              </div>

              <button 
                type="submit"
                className="bg-primary hover:bg-primary-dark text-white font-bold py-4 px-8 rounded-xl flex items-center justify-center gap-2 transition-all w-full md:w-auto shadow-lg hover:shadow-primary/40 active:scale-[0.98]"
              >
                <span>Send Enquiry</span>
                <Send size={18} />
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactSection;
