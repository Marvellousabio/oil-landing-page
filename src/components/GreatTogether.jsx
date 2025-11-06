import { motion } from 'framer-motion';
import './GreatTogether.css';

const GreatTogether = () => {
  const stats = [
    { percent: 75, label: 'Refining Capacity', desc: 'Utilizing advanced technology to maximize refining efficiency and output.' },
    { percent: 87, label: 'Crude Oil Production', desc: 'High-volume crude oil extraction with state-of-the-art drilling techniques.' },
    { percent: 95, label: 'Satisfied Clients', desc: 'Delivering exceptional service and results that exceed client expectations.' },
    { percent: 92, label: 'Project Success Rate', desc: 'Proven track record of successful project completion and expansion.' }
  ];

  return (
    <section className="great-together" style={{backgroundImage: `url('/oil.jpg')`}}>
      <div className="container">
        <div className="great-content">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="great-text"
          >
            <h2>Let's Build a Sustainable Future Together</h2>
            <h3>Innovative oil and gas solutions for global energy needs</h3>
            <p>Partner with us to access cutting-edge technologies and expertise in the energy sector. Our comprehensive services ensure efficient, safe, and environmentally responsible operations that drive progress and sustainability.</p>
            <button className="cta-btn">DISCOVER MORE</button>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="great-stats"
          >
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <div className="progress-circle" style={{'--percent': `${stat.percent}%`}}>
                  <span className="percent">{stat.percent}%</span>
                </div>
                <div className="stat-text">
                  <h4>{stat.label}</h4>
                  <p>{stat.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default GreatTogether;