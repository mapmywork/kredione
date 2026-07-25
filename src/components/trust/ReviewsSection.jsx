import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    id: 1,
    tag: 'Char Dham Yatra',
    quote: "Booked our complete Char Dham yatra through Mehar Travels. The entire experience was flawless — hotel, transport, meals, everything was perfectly arranged. Highly recommended!",
    initials: 'HS',
    avatarColor: 'bg-blue-500',
    name: 'Harpreet Singh',
    location: 'Jalandhar',
    rating: 5,
  },
  {
    id: 2,
    tag: 'Dubai Package',
    quote: "Got the best deal on Dubai flights from Mehar Travels. They also arranged our hotel and visa. The process was so smooth and the price was unbeatable. Will always book from here!",
    initials: 'SK',
    avatarColor: 'bg-orange-500',
    name: 'Simranjit Kaur',
    location: 'Phagwara',
    rating: 5,
  },
  {
    id: 3,
    tag: 'Manali Family Package',
    quote: "Our family trip to Manali was perfect! The group package included everything and the guide was very knowledgeable. Mehar Travels is the best in Jalandhar, no doubt.",
    initials: 'RS',
    avatarColor: 'bg-green-500',
    name: 'Rajinder Sharma',
    location: 'Jalandhar',
    rating: 5,
  },
  {
    id: 4,
    tag: 'Ticket Booking',
    quote: "Railway and bus tatkal tickets sorted in minutes! They are always available on call and never let me down. Very professional and trustworthy service.",
    initials: 'GD',
    avatarColor: 'bg-purple-500',
    name: 'Gurpreet Dhaliwal',
    location: 'Kapurthala',
    rating: 5,
  }
];

const ReviewsSection = () => {
  return (
    <section className="py-24 relative" style={{ backgroundColor: '#1a365d' }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-orange-500 font-bold tracking-wider uppercase text-sm mb-3 block">Happy Travellers</span>
          <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">What Our Customers Say</h2>
          <p className="text-lg text-gray-400 font-medium max-w-2xl mx-auto">
            Thousands of families from Jalandhar and Punjab have trusted us with their travels.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((review, idx) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="rounded-2xl p-6 flex flex-col justify-between"
              style={{ backgroundColor: '#2a4a75', border: '1px solid #3c5b85' }}
            >
              <div>
                <div className="flex justify-between items-start mb-4">
                  <Quote size={40} className="text-orange-500/40" />
                  <span className="text-xs font-medium px-3 py-1 rounded-full text-orange-400" style={{ backgroundColor: 'rgba(249, 115, 22, 0.1)' }}>
                    {review.tag}
                  </span>
                </div>
                <p className="text-white/90 text-sm leading-relaxed mb-6">
                  "{review.quote}"
                </p>
              </div>

              <div className="flex items-center gap-3 pt-6 border-t border-white/10 mt-auto">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold shrink-0 ${review.avatarColor}`}>
                  {review.initials}
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm">{review.name}</h4>
                  <p className="text-white/60 text-xs mb-1">{review.location}</p>
                  <div className="flex gap-0.5">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} size={12} className="fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;
