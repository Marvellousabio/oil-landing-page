import { motion } from 'framer-motion';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Johnathan Rivers',
      role: 'Operations Manager',
      text: 'Their expertise in refinery operations has significantly improved our efficiency and safety standards. Highly recommend their services.',
      img: '/avatar1.jpg'
    },
    {
      name: 'Sarah Mitchell',
      role: 'Environmental Officer',
      text: 'Outstanding commitment to sustainable practices. Their methane elimination technology has helped us reduce emissions substantially.',
      img: '/avatar2.jpg'
    },
    {
      name: 'David Chen',
      role: 'Project Director',
      text: 'Professional team with exceptional project management skills. Delivered on time and within budget for our thermal power plant.',
      img: '/avatar3.jpg'
    }
  ];

  return (
    <section className="testimonials">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="testimonials-header"
        >
          <h2>Testimonials</h2>
          <h3>What Our Clients Say</h3>
          <p>Hear from industry leaders who have partnered with us for their energy projects.</p>
          <div className="yellow-line"></div>
        </motion.div>
        <div className="testimonials-list">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="testimonial-card"
            >
              <img src={testimonial.img} alt={testimonial.name} className="testimonial-img" />
              <div className="testimonial-content">
                <h4>{testimonial.name}</h4>
                <p className="role">{testimonial.role}</p>
                <p>{testimonial.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;