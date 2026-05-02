import { useRef } from "react";
import "./styles/WhatIDo.css";

const WhatIDo = () => {
  const containerRef = useRef<(HTMLDivElement | null)[]>([]);

  const handleClick = (index: number) => {
    const current = containerRef.current[index];

    if (!current) return;

    const isActive = current.classList.contains("what-content-active");

    // reset all
    containerRef.current.forEach((el) => {
      if (el) {
        el.classList.remove("what-content-active", "what-sibling");
      }
    });

    // toggle only if not already active
    if (!isActive) {
      current.classList.add("what-content-active");

      containerRef.current.forEach((el, i) => {
        if (el && i !== index) {
          el.classList.add("what-sibling");
        }
      });
    }
  };

  return (
    <div className="whatIDO">
      {/* TITLE */}
      <div className="what-box">
        <h2 className="title">
          W<span className="hat-h2">HAT</span>
          <div>
            I<span className="do-h2"> DO</span>
          </div>
        </h2>
      </div>

      {/* CONTENT */}
      <div className="what-box">
        <div className="what-box-in">

          {/* GOOGLE ADS */}
          <div
            className="what-content"
            ref={(el) => (containerRef.current[0] = el)}
            onClick={() => handleClick(0)}
          >
            <div className="what-content-in">
              <h3>GOOGLE ADS</h3>
              <h4>What I Do</h4>
              <p>
                I build high-converting Google Ads campaigns focused on lead
                generation, inbound calls, and ROI growth. My strategy combines
                keyword targeting, ad optimization, and conversion tracking to
                generate scalable business results.
              </p>

              <h5>Expertise</h5>
              <div className="what-content-flex">
                <div className="what-tags">Search Ads</div>
                <div className="what-tags">Call Ads</div>
                <div className="what-tags">Lead Campaigns</div>
                <div className="what-tags">Keyword Research</div>
                <div className="what-tags">Geo Targeting</div>
                <div className="what-tags">Negative Keywords</div>
                <div className="what-tags">Conversion Tracking</div>
                <div className="what-tags">ROAS Optimization</div>
              </div>
            </div>
          </div>

          {/* PERFORMANCE MARKETING */}
          <div
            className="what-content"
            ref={(el) => (containerRef.current[1] = el)}
            onClick={() => handleClick(1)}
          >
            <div className="what-content-in">
              <h3>PERFORMANCE MARKETING</h3>
              <h4>What I Do</h4>
              <p>
                I create data-driven marketing strategies that improve campaign
                performance, reduce acquisition costs, and increase lead quality.
                My focus is continuous optimization, audience targeting, and
                scaling campaigns profitably.
              </p>

              <h5>Tools & Platforms</h5>
              <div className="what-content-flex">
                <div className="what-tags">Meta Ads</div>
                <div className="what-tags">Google Analytics</div>
                <div className="what-tags">SEMrush</div>
                <div className="what-tags">Audience Targeting</div>
                <div className="what-tags">Lead Generation</div>
                <div className="what-tags">Campaign Scaling</div>
                <div className="what-tags">A/B Testing</div>
                <div className="what-tags">ROI Optimization</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default WhatIDo;