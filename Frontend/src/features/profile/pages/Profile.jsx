import React, { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router";
import Navbar from "../../../components/Navbar";
import { useAuth } from "../../auth/hooks/useAuth";
import { useInterview } from "../../interview/hooks/useInterview";
import "../style/profile.scss";

const Profile = () => {
    const { user, handleLogout } = useAuth();
    const { reports, reportsLoading, pdfLoading, pdfError, getResumePdf } = useInterview();
    const [searchQuery, setSearchQuery] = useState("");
    const [sortBy, setSortBy] = useState("newest");
    const [activePdfId, setActivePdfId] = useState(null);
    const navigate = useNavigate();

    const onLogout = async () => {
        await handleLogout();
        navigate("/");
    };

    const handleDownloadPdf = async (reportId) => {
        setActivePdfId(reportId);
        await getResumePdf(reportId);
        setActivePdfId(null);
    };

    const stats = useMemo(() => {
        if (!reports.length) {
            return {
                total: 0,
                avgScore: 0,
                bestScore: 0,
                latestDate: "No plans yet",
            };
        }
        const scores = reports.map((r) => Number(r.matchScore) || 0);
        const total = reports.length;
        const avgScore = Math.round(scores.reduce((sum, s) => sum + s, 0) / total);
        const bestScore = Math.max(...scores);
        const latestDate = new Date(reports[0].createdAt).toLocaleDateString();
        return { total, avgScore, bestScore, latestDate };
    }, [reports]);

    const filteredReports = useMemo(() => {
        const query = searchQuery.trim().toLowerCase();
        const list = query
            ? reports.filter((r) => (r.title || "Untitled Position").toLowerCase().includes(query))
            : [...reports];

        if (sortBy === "highest") {
            list.sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));
        } else {
            list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        }
        return list;
    }, [reports, searchQuery, sortBy]);

    const initial = user?.username?.trim()?.charAt(0) || user?.email?.trim()?.charAt(0) || "U";

    return (
        <div className="profile-page">
            <Navbar />

            <main className="profile-container">
                <section className="profile-header-card">
                    <div className="profile-header-card__identity">
                        <div className="profile-header-card__avatar">{initial}</div>
                        <div className="profile-header-card__info">
                            <h1>{user?.username || "Candidate"}</h1>
                            <p>{user?.email}</p>
                            <span className="profile-header-card__badge">● Active Session</span>
                        </div>
                    </div>

                    <div className="profile-header-card__actions">
                        <Link to="/" className="profile-btn profile-btn--primary">
                            + New Interview Plan
                        </Link>
                        <button
                            type="button"
                            onClick={onLogout}
                            className="profile-btn profile-btn--danger"
                        >
                            Logout
                        </button>
                    </div>
                </section>

                <section className="profile-stats" aria-label="Preparation statistics">
                    <div className="stat-card">
                        <span className="stat-card__label">Interview Plans</span>
                        <span className="stat-card__value stat-card__value--accent">{stats.total}</span>
                        <span className="stat-card__sub">Total generated strategies</span>
                    </div>
                    <div className="stat-card">
                        <span className="stat-card__label">Average Match</span>
                        <span className="stat-card__value">{stats.avgScore}%</span>
                        <span className="stat-card__sub">Across all target roles</span>
                    </div>
                    <div className="stat-card">
                        <span className="stat-card__label">Best Match Score</span>
                        <span className="stat-card__value stat-card__value--high">{stats.bestScore}%</span>
                        <span className="stat-card__sub">Strongest resume alignment</span>
                    </div>
                    <div className="stat-card">
                        <span className="stat-card__label">Latest Activity</span>
                        <span className="stat-card__value" style={{ fontSize: "1.25rem", marginTop: "0.2rem" }}>
                            {stats.latestDate}
                        </span>
                        <span className="stat-card__sub">Most recent interview report</span>
                    </div>
                </section>

                <section className="profile-section">
                    <div className="profile-section__top">
                        <h2>Saved Interview Plans ({filteredReports.length})</h2>

                        <div className="profile-section__controls">
                            <input
                                type="search"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search by job title..."
                                className="profile-section__search"
                                aria-label="Search interview plans"
                            />
                            <select
                                value={sortBy}
                                onChange={(e) => setSortBy(e.target.value)}
                                className="profile-section__select"
                                aria-label="Sort interview plans"
                            >
                                <option value="newest">Newest First</option>
                                <option value="highest">Highest Match</option>
                            </select>
                        </div>
                    </div>

                    {pdfError && (
                        <p style={{ color: "#ff5c7c", fontSize: "0.875rem", margin: 0 }}>{pdfError}</p>
                    )}

                    {reportsLoading ? (
                        <div className="inline-loading">
                            <span className="btn-spinner" aria-hidden="true" />
                            <span>Loading your saved plans...</span>
                        </div>
                    ) : filteredReports.length === 0 ? (
                        <div className="profile-empty">
                            <h3>
                                {reports.length === 0
                                    ? "No interview plans created yet"
                                    : "No plans match your search"}
                            </h3>
                            <p>
                                {reports.length === 0
                                    ? "Paste a job description and upload your resume to generate your first tailored interview strategy."
                                    : "Try clearing your search filter to view all saved interview plans."}
                            </p>
                            {reports.length === 0 && (
                                <Link to="/" className="profile-btn profile-btn--primary">
                                    Create Your First Plan
                                </Link>
                            )}
                        </div>
                    ) : (
                        <div className="profile-reports-grid">
                            {filteredReports.map((item) => {
                                const score = Number(item.matchScore) || 0;
                                const scoreClass =
                                    score >= 80
                                        ? "history-card__score--high"
                                        : score >= 60
                                        ? "history-card__score--mid"
                                        : "history-card__score--low";
                                const isDownloading = pdfLoading && activePdfId === item._id;

                                return (
                                    <article key={item._id} className="history-card">
                                        <div>
                                            <div className="history-card__head">
                                                <h3>{item.title || "Untitled Position"}</h3>
                                                <span className={`history-card__score ${scoreClass}`}>
                                                    {score}%
                                                </span>
                                            </div>
                                            <p className="history-card__date">
                                                Generated on {new Date(item.createdAt).toLocaleDateString()}
                                            </p>
                                        </div>

                                        <div className="history-card__actions">
                                            <Link
                                                to={`/interview/${item._id}`}
                                                className="profile-btn profile-btn--primary"
                                            >
                                                Open Plan
                                            </Link>
                                            <button
                                                type="button"
                                                disabled={pdfLoading}
                                                onClick={() => handleDownloadPdf(item._id)}
                                                className="profile-btn profile-btn--secondary"
                                            >
                                                {isDownloading && <span className="btn-spinner" aria-hidden="true" />}
                                                {isDownloading ? "Exporting..." : "Resume PDF"}
                                            </button>
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    )}
                </section>
            </main>
        </div>
    );
};

export default Profile;
