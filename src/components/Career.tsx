import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br />
          experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Member Technical Staff</h4>
                <h5>Ziroh Labs Pvt. Ltd.</h5>
              </div>
              <h3>2022</h3>
            </div>
            <p>
              Developed reusable frontend components for a secure, end-to-end
              encrypted email platform using HTML5, JavaScript & CSS. Reduced UI
              load time by 40% through JavaScript optimization and revamped the
              company website, boosting traffic by 15%.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Consultant</h4>
                <h5>Mercedes-Benz R&D India (MBRDI)</h5>
              </div>
              <h3>2022 - 2026</h3>
            </div>
            <p>
              Designing full-stack applications with Vue.js, React.js, FastAPI &
              PostgreSQL. Architected a multi-agent AI system using LangChain &
              LangGraph, reducing manual intervention by 60%. Built CI/CD
              pipelines with Docker & Azure DevOps, cutting deployment time by
              40%.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Engineer II</h4>
                <h5>Boeing India Private Limited</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Building a modernized digital platform for Wind Tunnel Testing of
              two programs, replacing legacy systems. Built on a microservices
              architecture using Next.js, Node.js, Flask & PostgreSQL. Deployed
              and orchestrated services on Kubernetes & OpenShift, enabling
              scalable, real-time data acquisition and analysis for aerodynamic
              testing workflows. Driving reliability and observability across
              distributed services in a safety-critical engineering environment.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
