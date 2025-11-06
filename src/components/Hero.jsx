import { motion } from 'framer-motion';
import { MdOutlineFactory, MdWbSunny, MdLocalGasStation, MdSettingsInputComponent, MdFactory, MdArrowForward } from 'react-icons/md';
import './Hero.css';

const Hero = () => {
  const services = [
    {
      title: 'Petroleum Refinery',
      desc: 'State-of-the-art refining processes to convert crude oil into high-quality fuels and petrochemicals.',
      icon: <MdOutlineFactory />,
      isFirst: true
    },
    {
      title: 'Thermal Power',
      desc: 'Efficient thermal power generation solutions for reliable electricity supply.',
      icon: <MdWbSunny />
    },
    {
      title: 'Gas Flaring',
      desc: 'Advanced gas flaring systems to safely manage excess gas during oil extraction.',
      icon: <MdLocalGasStation />
    },
    {
      title: 'Oil Pump',
      desc: 'High-performance pumping systems for efficient oil extraction and transportation.',
      icon: <MdSettingsInputComponent />
    },
    {
      title: 'Chemical Factory',
      desc: 'Integrated chemical manufacturing facilities producing essential industrial chemicals.',
      icon: <MdFactory />
    },
    {
      title: 'Methane Elimination',
      desc: 'Innovative technologies to capture and eliminate methane emissions for environmental sustainability.',
      icon: <MdFactory />
    }
  ];

  return (
    <section id="home" className="hero">
      <div className="hero-bg" style={{backgroundImage: `url('/hero.jpg')`}}>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="hero-content"
        >
          <h1>Our Services</h1>
          <p>Powering industries and communities with cutting-edge oil and gas solutions from exploration to delivery.</p>
        </motion.div>
      </div>
      <div className="hero-white">
        <div className="container">
          <div className="hero-text">
            <h2>Reliable energy for a brighter tomorrow</h2>
            <p>With decades of experience in the oil and gas industry, we provide comprehensive solutions that ensure sustainable energy production and distribution. Our commitment to innovation and safety drives us to deliver exceptional results for our clients worldwide.</p>
          </div>
          <div className="services-grid">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`service-box ${service.isFirst ? 'first' : ''}`}
              >
                <div className="service-icon">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
                <div className="arrow"><MdArrowForward /></div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;