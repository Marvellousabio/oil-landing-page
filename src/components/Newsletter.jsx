import './Newsletter.css';

const Newsletter = () => {
  return (
    <section className="newsletter" style={{backgroundImage: `url('/newsletter.jpg')`}}>
      <div className="container">
        <div className="newsletter-content ">
          <div className='news-cont'><h2>Stay Updated</h2>
          <p>Subscribe to our newsletter for the latest industry insights, company news, and energy sector developments.</p>
          </div>
          <div className="newsletter-form">
            <input type="email" placeholder="Your email" />
            <button type="submit">Submit</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;