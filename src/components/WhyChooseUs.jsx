import { motion } from 'framer-motion';
import './WhyChooseUs.css';

const WhyChooseUs = () => {
  const features = [
    { title: 'Sustainable Practices', desc: 'Committed to environmentally responsible operations and reducing our carbon footprint.' },
    { title: 'Advanced Technology', desc: 'Utilizing cutting-edge equipment and processes for maximum efficiency and safety.' },
    { title: 'Expert Team', desc: 'Highly skilled professionals with decades of experience in the oil and gas industry.' }
  ];

  return (
    <section id="about" className="why-choose-us">
      <div className="container">
        <div className="why-content">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="why-images"
          >
            <img src="/worker.jpg" alt="Big image" className="big-img" />
            <img src="/small.jpg" alt="Small image" className="small-img" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="why-text"
          >
            <h2>Why Choose Us</h2>
            <h3>Leading the industry in responsible energy solutions</h3>
            <p>With a legacy of excellence and innovation, we prioritize safety, sustainability, and efficiency in every project. Our comprehensive approach ensures that we not only meet but exceed industry standards, delivering reliable energy solutions that power economies and communities worldwide.</p>
            <div className="features">
              {features.map((feature, index) => (
                <div key={index} className="feature-box">
                  <h4>{feature.title}</h4>
                  <p>{feature.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;