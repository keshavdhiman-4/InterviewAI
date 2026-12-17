import React, { useEffect, useState } from "react";
import "./loading-screen.scss";

const LoadingScreen = ({
    title = "Loading...",
    subtitle = "Please wait a moment.",
    steps = [],
    stepIntervalMs = 2500,
    showElapsed = false,
    hint = "",
}) => {
    const [activeStep, setActiveStep] = useState(0);
    const [elapsed, setElapsed] = useState(0);

    useEffect(() => {
        if (!steps.length) return;
        setActiveStep(0);
        const timer = setInterval(() => {
            setActiveStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
        }, stepIntervalMs);
        return () => clearInterval(timer);
    }, [steps.length, stepIntervalMs]);

    useEffect(() => {
        if (!showElapsed) return;
        setElapsed(0);
        const timer = setInterval(() => {
            setElapsed((prev) => prev + 1);
        }, 1000);
        return () => clearInterval(timer);
    }, [showElapsed]);

    return (
        <main className="loading-screen" role="status" aria-live="polite">
            <div className="loading-card">
                <div className="loading-card__spinner-wrap" aria-hidden="true">
                    <span className="loading-card__ring" />
                    <span className="loading-card__ring-inner" />
                </div>

                <div>
                    <h1 className="loading-card__title">{title}</h1>
                    {subtitle && <p className="loading-card__subtitle" style={{ marginTop: "0.4rem" }}>{subtitle}</p>}
                </div>

                {steps.length > 0 && (
                    <ul className="loading-card__steps">
                        {steps.map((label, index) => {
                            const isDone = index < activeStep;
                            const isActive = index === activeStep;
                            return (
                                <li
                                    key={label}
                                    className={`loading-card__step ${
                                        isActive
                                            ? "loading-card__step--active"
                                            : isDone
                                            ? "loading-card__step--done"
                                            : ""
                                    }`}
                                >
                                    <span
                                        className={`loading-card__step-dot ${
                                            isActive
                                                ? "loading-card__step-dot--active"
                                                : isDone
                                                ? "loading-card__step-dot--done"
                                                : ""
                                        }`}
                                    >
                                        {isDone ? "✓" : ""}
                                    </span>
                                    <span>{label}</span>
                                </li>
                            );
                        })}
                    </ul>
                )}

                {(showElapsed || hint) && (
                    <p className="loading-card__meta">
                        {hint}
                        {hint && showElapsed ? " • " : ""}
                        {showElapsed ? `Elapsed: ${elapsed}s` : ""}
                    </p>
                )}
            </div>
        </main>
    );
};

export default LoadingScreen;
