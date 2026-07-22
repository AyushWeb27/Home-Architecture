import { ArrowRight, ArrowUpRight, Clock, ImageUp, Layers, ScanEye, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import Navbar from "../../components/Navbar";
import Button from "../../components/ui/Button";
import Upload from "../../components/Upload";
import { createProject, getProjects } from "../../lib/puter.action";
import sampleFloorPlan from "../../medium.jpg";
import compareResult from "../../rendered.png";
import type { Route } from "./+types/home";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Home Architecture" },
    { name: "description", content: "Welcome to Home Architecture!" },
  ];
}

const DEMO_STEPS = [
  {
    icon: ImageUp,
    title: "Upload Your Floor Plan",
    description: "Start by uploading a 2D floor plan image. Supports JPG, PNG, and WEBP formats.",
    image: sampleFloorPlan,
    alt: "Sample floor plan showing room layout"
  },
  {
    icon: Sparkles,
    title: "AI-Powered Processing",
    description: "Our AI analyzes the layout, identifies rooms, doors, windows, and generates a photorealistic 3D render.",
    image: sampleFloorPlan,
    alt: "AI processing floor plan visualization"
  },
  {
    icon: ScanEye,
    title: "View & Compare Results",
    description: "See your space transformed! Use the interactive slider to compare the original plan with the AI-generated render.",
    image: compareResult,
    alt: "Before and after comparison of rendered design"
  }
];

export default function Home() {
    const navigate = useNavigate();
    const [projects, setProjects] = useState<DesignItem[]>([]);
    const isCreatingProjectRef = useRef(false);

    const handleUploadComplete = async (base64Image: string) => {
        try {

            if(isCreatingProjectRef.current) return false;
            isCreatingProjectRef.current = true;
            const newId = Date.now().toString();
            const name = `Residence ${newId}`;

            const newItem = {
                id: newId, name, sourceImage: base64Image,
                renderedImage: undefined,
                timestamp: Date.now()
            }

            const saved = await createProject({ item: newItem, visibility: 'private' });

            if(!saved) {
                console.error("Failed to create project");
                return false;
            }

            setProjects((prev) => [saved, ...prev]);

            navigate(`/visualizer/${newId}`, {
                state: {
                    initialImage: saved.sourceImage,
                    initialRendered: saved.renderedImage || null,
                    name
                }
            });

            return true;
        } finally {
            isCreatingProjectRef.current = false;
        }
    }

    useEffect(() => {
        const fetchProjects = async () => {
            const items = await getProjects();

            setProjects(items)
        }

        fetchProjects();
    }, []);

  return (
      <div className="home">
          <Navbar />

          <section className="hero">
              <div className="announce">
                  <div className="dot">
                      <div className="pulse"></div>
                  </div>

                  <p>Introducing Home Architecture</p>
              </div>

              <h1>Build beautiful spaces at the speed of thought with Home Architecture</h1>

              <p className="subtitle">
                  Home Architecture is an AI-first design environment that helps you visualize, render, and ship architectural projects faster  than ever.
              </p>

              <div className="actions">
                  <a href="#upload" className="cta">
                      Start Building <ArrowRight className="icon" />
                  </a>

                  <Button variant="outline" size="lg" className="demo">
                      Watch Demo
                  </Button>
              </div>

              <div id="upload" className="upload-shell">
                <div className="grid-overlay" />

                  <div className="upload-card">
                      <div className="upload-head">
                          <div className="upload-icon">
                              <Layers className="icon" />
                          </div>

                          <h3>Upload your floor plan</h3>
                          <p>Supports JPG, PNG, formats up to 10MB</p>
                      </div>

                      <Upload onComplete={handleUploadComplete} />
                  </div>
              </div>
          </section>

          {/* ─── How It Works Demo Diagram ─── */}
          <section className="how-it-works">
            <div className="section-inner">
              <div className="section-head">
                <div className="copy">
                  <h2>How It Works</h2>
                  <p>From floor plan to photorealistic render in three simple steps.</p>
                </div>
              </div>

              <div className="demo-diagram">
                {DEMO_STEPS.map((step, index) => (
                  <div key={index} className="demo-step">
                    <div className="step-card">
                      <div className="step-number">0{index + 1}</div>
                      <div className="step-icon">
                        <step.icon className="icon" />
                      </div>
                      <h3>{step.title}</h3>
                      <p>{step.description}</p>
                      <div className="step-image-wrapper">
                        <img
                          src={step.image}
                          alt={step.alt}
                          className="step-image"
                        />
                        <div className="step-image-overlay">
                          <span>
                            {index === 0 && "Sample Floor Plan"}
                            {index === 1 && "AI Rendering..."}
                            {index === 2 && "Compare View"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {index < DEMO_STEPS.length - 1 && (
                      <div className="step-connector">
                        <div className="connector-line" />
                        <div className="connector-arrow">
                          <ArrowRight className="arrow-icon" />
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="projects">
              <div className="section-inner">
                  <div className="section-head">
                      <div className="copy">
                          <h2>Projects</h2>
                          <p>Your latest work and shared community projects, all in one place.</p>
                      </div>
                  </div>

                  <div className="projects-grid">
                      {projects.map(({id, name, renderedImage, sourceImage, timestamp}) => (
                          <div key={id} className="project-card group" onClick={() => navigate(`/visualizer/${id}`)}>
                              <div className="preview">
                                  <img  src={renderedImage || sourceImage} alt="Project"
                                  />

                                  <div className="badge">
                                      <span>Community</span>
                                  </div>
                              </div>

                              <div className="card-body">
                                  <div>
                                      <h3>{name}</h3>

                                      <div className="meta">
                                          <Clock size={12} />
                                          <span>{new Date(timestamp).toLocaleDateString()}</span>
                                          <span>By SunnyIT</span>
                                      </div>
                                  </div>
                                  <div className="arrow">
                                      <ArrowUpRight size={18} />
                                  </div>
                              </div>
                          </div>
                      ))}
                  </div>
              </div>
          </section>
      </div>
  )
}

