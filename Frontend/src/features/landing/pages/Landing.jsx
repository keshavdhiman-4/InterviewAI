import React from "react";
import { Link } from "react-router";
import Navbar from "../../../components/Navbar";
import "../style/landing.scss";

const FEATURES = [
    {
        title: "Tailored Technical & Behavioral Questions",
        description:
            "Get role-specific questions mapped to your exact resume projects, tech stack, and interviewer intentions with model answers.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="16 18 22 12 16 6" />
                <polyline points="8 6 2 12 8 18" />
            </svg>
        ),
    },
    {
        title: "Skill-Gap & Match Score Analysis",
        description:
            "Instantly see your match percentage and missing skills ranked by severity (high, medium, low) so you focus on what matters most.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
            </svg>
        ),
    },
    {
        title: "Day-by-Day Preparation Roadmap",
        description:
            "Follow an actionable, structured daily study plan built directly around the gaps between your background and the target job.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="3 11 22 2 13 21 11 13 3 11" />
            </svg>
        ),
    },
    {
        title: "ATS-Friendly Tailored Resume PDF",
        description:
            "Generate and download a clean, tailored 1–2 page PDF resume aligned with the target job description in seconds.",
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
        ),
    },
];

const STEPS = [
    {
        step: "Step 01",
        title: "Paste Target Job Description",
        description: "Add the job role, responsibilities, and requirements for the position you are aiming for.",
    },
    {
        step: "Step 02",
        title: "Upload Resume or Self-Description",
        description: "Upload your PDF resume or write a quick summary of your skills and experience.",
    },
    {
        step: "Step 03",
        title: "Practice & Export Tailored Resume",
        description: "Review your match score, practice custom questions, follow the roadmap, and download your tailored PDF resume.",
    },
];

const Landing = () => {
    return (
        <div className="landing-page">
            <Navbar />

            <main className="landing-main">
                <section className="landing-hero">
                    <span className="landing-hero__pill">AI-Powered Interview Preparation</span>
                    <h1 className="landing-hero__title">
                        Turn Every Job Description Into a <span>Winning Interview Strategy</span>
                    </h1>
                    <p className="landing-hero__subtitle">
                        InterviewAI analyzes your resume against any job posting to generate tailored technical and
                        behavioral questions, pinpoint skill gaps, build a day-by-day study roadmap, and export an
                        ATS-ready resume PDF.
                    </p>

                    <div className="landing-hero__actions">
                        <Link to="/register" className="landing-hero__cta landing-hero__cta--primary">
                            Get Started Free
                        </Link>
                        <Link to="/login" className="landing-hero__cta landing-hero__cta--secondary">
                            Login to Your Account
                        </Link>
                    </div>

                    <div className="landing-hero__highlights">
                        <span><strong>✓</strong> Reports in ~5–15 seconds</span>
                        <span><strong>✓</strong> PDF Resume Parsing</span>
                        <span><strong>✓</strong> One-Click ATS PDF Export</span>
                    </div>
                </section>

                <section className="landing-section">
                    <div className="landing-section__heading">
                        <h2>Everything You Need to Prepare Smarter</h2>
                        <p>Built to bridge the exact gap between your current experience and your target role.</p>
                    </div>

                    <div className="landing-features">
                        {FEATURES.map((feat) => (
                            <article key={feat.title} className="feature-card">
                                <div className="feature-card__icon">{feat.icon}</div>
                                <h3>{feat.title}</h3>
                                <p>{feat.description}</p>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="landing-section">
                    <div className="landing-section__heading">
                        <h2>How It Works</h2>
                        <p>Go from job posting to personalized prep plan in three quick steps.</p>
                    </div>

                    <div className="landing-steps">
                        {STEPS.map((item) => (
                            <article key={item.step} className="step-card">
                                <span className="step-card__num">{item.step}</span>
                                <h3>{item.title}</h3>
                                <p>{item.description}</p>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="landing-banner">
                    <div>
                        <h2>Ready to ace your next technical interview?</h2>
                        <p>Create a free account to save your interview plans and export tailored resumes anytime.</p>
                    </div>
                    <div className="landing-hero__actions" style={{ marginTop: 0 }}>
                        <Link to="/register" className="landing-hero__cta landing-hero__cta--primary">
                            Create Free Account
                        </Link>
                        <Link to="/login" className="landing-hero__cta landing-hero__cta--secondary">
                            Login
                        </Link>
                    </div>
                </section>
            </main>

            <footer className="landing-footer">
                InterviewAI &bull; Personalized AI Interview Strategy &amp; Resume Builder
            </footer>
        </div>
    );
};

export default Landing;
