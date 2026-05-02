import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container" id="career">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>

        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>

          {/* Current Role */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Digital Marketer – Google Ads</h4>
                <h5>Goranggo Solutions Pvt. Ltd.</h5>
              </div>
              <h3>Nov 2025 – Present</h3>
            </div>
            <p>
              Managing 15+ USA-based healthcare client accounts with
              high-budget Google Ads campaigns averaging around $2000/months
              per client. Focused on patient acquisition through Search Ads,
              Call Campaigns, and Lead Generation strategies. Specialized in
              high-intent keyword targeting, call ad optimization, negative
              keyword filtering, and geo-targeting for local healthcare clinics.
              Continuously improving ROI, reducing CPL, and scaling campaigns
              while maintaining strong conversion performance.
            </p>
          </div>

          {/* Previous Role */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Performance Marketer</h4>
                <h5>Securium Solutions Pvt. Ltd.</h5>
              </div>
              <h3>Start Date Aug 2024 – Oct 2025</h3>
            </div>
            <p>
              Managed Google Ads and Meta Ads campaigns across multiple
              industries with a strong focus on lead generation and ROI
              optimization. Worked on keyword research, audience targeting,
              campaign setup, ad copy optimization, and performance tracking.
              Improved campaign efficiency through data-driven strategies,
              daily monitoring, and continuous optimization to maximize
              conversions and reduce acquisition costs.
            </p>
          </div>

          {/* Current Focus */}
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Performance Marketing Specialist</h4>
                <h5>Continuous Growth</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Currently focused on scaling high-performance Google Ads and
              Meta Ads campaigns, improving lead quality, optimizing conversion
              funnels, and delivering better ROAS for clients. Continuously
              exploring advanced targeting strategies, automation, analytics,
              and performance marketing techniques to drive measurable business
              growth.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;