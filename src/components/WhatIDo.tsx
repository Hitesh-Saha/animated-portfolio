import { useEffect, useRef } from "react";
import "./styles/WhatIDo.css";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface WhatIDoItem {
  title: string;
  subtitle: string;
  description: string;
  skills: string[];
}

const whatIDoItems: WhatIDoItem[] = [
  {
    title: "FRONTEND",
    subtitle: "Building Interactive UIs",
    description:
      "Crafting performant, responsive interfaces with modern frameworks. From SPAs to micro-frontends, I deliver pixel-perfect experiences.",
    skills: [
      "React.js",
      "Vue.js",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Material UI",
      "HTML5",
      "CSS3",
    ],
  },
  {
    title: "BACKEND",
    subtitle: "Scalable Server Architecture",
    description:
      "Designing robust APIs and microservices. From CMS platforms to complex business logic, I build backends that scale.",
    skills: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "MongoDB",
      "PostgreSQL",
      "REST APIs",
      "Microservices",
      "Python",
    ],
  },
  {
    title: "AI",
    subtitle: "Agentic Systems & AI Agents",
    description:
      "Building autonomous multi-agent systems and retrieval pipelines. From orchestration to tool integration, I engineer intelligent AI solutions.",
    skills: ["Langchain", "Langgraph", "RAG", "MCP", "AI Agent", "A2A"],
  },
];

const WhatIDo = () => {
  const containerRef = useRef<(HTMLDivElement | null)[]>([]);
  const setRef = (el: HTMLDivElement | null, index: number) => {
    containerRef.current[index] = el;
  };
  useEffect(() => {
    const containers = containerRef.current.filter(
      (container): container is HTMLDivElement => container !== null
    );
    const handlers = new Map<HTMLDivElement, () => void>();

    if (ScrollTrigger.isTouch) {
      containers.forEach((container) => {
        container.classList.remove("what-noTouch");
        const onClick = () => handleClick(container);
        handlers.set(container, onClick);
        container.addEventListener("click", onClick);
      });
    }
    return () => {
      handlers.forEach((onClick, container) => {
        container.removeEventListener("click", onClick);
      });
    };
  }, []);
  return (
    <div className="whatIDO">
      <div className="what-box">
        <h2 className="title">
          W<span className="hat-h2">HAT</span>
          <div>
            I<span className="do-h2"> DO</span>
          </div>
        </h2>
      </div>
      <div className="what-box">
        <div className="what-box-in">
          <div className="what-border2">
            <svg width="100%">
              <line
                x1="0"
                y1="0"
                x2="0"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
              <line
                x1="100%"
                y1="0"
                x2="100%"
                y2="100%"
                stroke="white"
                strokeWidth="2"
                strokeDasharray="7,7"
              />
            </svg>
          </div>
          {whatIDoItems.map((item, index) => (
            <div
              key={item.title}
              className="what-content what-noTouch"
              ref={(el) => setRef(el, index)}
            >
              <div className="what-border1">
                <svg height="100%">
                  {index === 0 && (
                    <line
                      x1="0"
                      y1="0"
                      x2="100%"
                      y2="0"
                      stroke="white"
                      strokeWidth="2"
                      strokeDasharray="6,6"
                    />
                  )}
                  <line
                    x1="0"
                    y1="100%"
                    x2="100%"
                    y2="100%"
                    stroke="white"
                    strokeWidth="2"
                    strokeDasharray="6,6"
                  />
                </svg>
              </div>
              <div className="what-corner"></div>

              <div className="what-content-in">
                <h3>{item.title}</h3>
                <h4>{item.subtitle}</h4>
                <p>{item.description}</p>
                <h5>Skillset & tools</h5>
                <div className="what-content-flex">
                  {item.skills.map((skill) => (
                    <div className="what-tags" key={skill}>
                      {skill}
                    </div>
                  ))}
                </div>
                <div className="what-arrow"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhatIDo;

function handleClick(container: HTMLDivElement) {
  const isActive = container.classList.toggle("what-content-active");
  container.classList.remove("what-sibling");
  if (container.parentElement) {
    const siblings = Array.from(container.parentElement.children).filter(
      (el) => el !== container && el.classList.contains("what-content")
    );

    siblings.forEach((sibling) => {
      sibling.classList.remove("what-content-active");
      sibling.classList.toggle("what-sibling", isActive);
    });
  }
}
