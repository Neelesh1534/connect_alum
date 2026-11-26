import React, { useState, useEffect, useContext } from 'react';
import './Jobs.css';
import { StoreContext } from '../../context/StoreContext';
import axios from 'axios';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faSearch, faMapMarkerAlt, faBuilding,
    faExternalLinkAlt, faLightbulb, faBriefcase, faHandshake,
} from '@fortawesome/free-solid-svg-icons';

/* Only Job + Referral types belong on this page */
const TYPE_META = {
    Job: { icon: faBriefcase, color: '#2563eb', bg: '#eff6ff', border: '#bfdbfe', label: 'Job' },
    Referral: { icon: faHandshake, color: '#16a34a', bg: '#f0fdf4', border: '#bbf7d0', label: 'Referral' },
};

const AlumniJobCard = ({ job }) => {
    const meta = TYPE_META[job.type] || TYPE_META.Job;
    return (
        <div className="alumni-job-card">
            <span
                className="alumni-type-badge"
                style={{ color: meta.color, background: meta.bg, border: `1px solid ${meta.border}` }}
            >
                <FontAwesomeIcon icon={meta.icon} />
                {meta.label}
            </span>

            <h3 className="alumni-job-title">{job.title}</h3>

            <div className="alumni-job-meta">
                <span><FontAwesomeIcon icon={faBuilding} /> {job.company}</span>
                <span><FontAwesomeIcon icon={faMapMarkerAlt} /> {job.location}</span>
            </div>

            {job.description && <p className="alumni-job-desc">{job.description}</p>}

            <div className="alumni-job-footer">
                <div className="alumni-poster-info">
                    <div className="alumni-poster-avatar">
                        {job.posterName?.[0]?.toUpperCase() || job.postedBy?.name?.[0]?.toUpperCase() || 'A'}
                    </div>
                    <span className="alumni-poster-name">
                        {job.posterName || job.postedBy?.name || 'Alumni'}
                        {job.postedBy?.currentRole && (
                            <span className="alumni-poster-role"> · {job.postedBy.currentRole}</span>
                        )}
                    </span>
                </div>
                {job.applyLink ? (
                    <a
                        href={job.applyLink.startsWith('http') ? job.applyLink : `https://${job.applyLink}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="alumni-apply-btn"
                    >
                        Apply <FontAwesomeIcon icon={faExternalLinkAlt} />
                    </a>
                ) : (
                    <span className="alumni-no-link">Contact Alumni</span>
                )}
            </div>
        </div>
    );
};

const Jobs = () => {
    const { url, token } = useContext(StoreContext);

    const [alumniJobs, setAlumniJobs] = useState([]);
    const [alumniLoading, setAlumniLoading] = useState(true);
    const [alumniFilter, setAlumniFilter] = useState('All');

    const [jobs, setJobs] = useState([]);
    const [loading, setLoading] = useState(false);
    const [search, setSearch] = useState({ query: 'Software Engineer', location: 'Remote' });
    const [recommendations, setRecommendations] = useState([]);

    const fetchAlumniPosts = async () => {
        try {
            setAlumniLoading(true);
            const res = await axios.get(`${url}/api/jobs/alumni-posts`);
            if (res.data.success) {
                // Only Jobs and Referrals on this page
                setAlumniJobs(res.data.posts.filter(p => p.type !== 'Internship'));
            }
        } catch (error) {
            console.error('Error fetching alumni posts:', error);
        } finally {
            setAlumniLoading(false);
        }
    };

    const fetchJobs = async (q = search.query, loc = search.location) => {
        setLoading(true);
        try {
            const response = await axios.get(`${url}/api/jobs?query=${q}&location=${loc}`);
            setJobs(Array.isArray(response.data) ? response.data : []);
        } catch (error) {
            console.error('Error fetching jobs:', error);
            setJobs([]);
        } finally {
            setLoading(false);
        }
    };

    const fetchRecommendations = async () => {
        if (!token) return;
        try {
            const profileRes = await axios.get(`${url}/api/user/profile`, {
                headers: { Authorization: `Bearer ${token}` }
            });
            const skills = profileRes.data?.user?.skills;
            if (skills && skills.length > 0) {
                const recQuery = skills[0] + ' Developer';
                const response = await axios.get(`${url}/api/jobs?query=${recQuery}&location=Remote`);
                setRecommendations(Array.isArray(response.data) ? response.data.slice(0, 3) : []);
            }
        } catch (error) {
            console.error('Error fetching recommendations:', error);
            setRecommendations([]);
        }
    };

    /* eslint-disable react-hooks/exhaustive-deps */
    useEffect(() => {
        fetchAlumniPosts();
        fetchJobs();
        fetchRecommendations();
    }, [url]);
    /* eslint-enable react-hooks/exhaustive-deps */

    const handleSearch = (e) => {
        e.preventDefault();
        fetchJobs();
    };

    const filteredAlumni = alumniFilter === 'All'
        ? alumniJobs
        : alumniJobs.filter(j => j.type === alumniFilter);

    return (
        <div className="jobs-page animate-fade-in">
            <header className="jobs-header">
                <h1>💼 <span className="highlight">Job</span> Opportunities</h1>
                <p>Full-time roles &amp; referrals posted by alumni — plus the best from across the web.</p>
            </header>

            <div className="jobs-container">

                {/* ── Alumni Posted Jobs ─────────────────────────── */}
                <section className="alumni-jobs-section">
                    <div className="alumni-jobs-header">
                        <h2 className="alumni-jobs-title">🎓 Posted by Alumni</h2>
                        <div className="alumni-filter-row">
                            {['All', 'Job', 'Referral'].map(t => (
                                <button
                                    key={t}
                                    className={`alumni-filter-btn ${alumniFilter === t ? 'active' : ''}`}
                                    onClick={() => setAlumniFilter(t)}
                                >
                                    {t}
                                </button>
                            ))}
                        </div>
                    </div>

                    {alumniLoading ? (
                        <div className="alumni-loading">
                            <div className="alumni-spinner" /> Loading alumni job posts...
                        </div>
                    ) : filteredAlumni.length > 0 ? (
                        <div className="alumni-cards-grid">
                            {filteredAlumni.map(job => <AlumniJobCard key={job._id} job={job} />)}
                        </div>
                    ) : (
                        <div className="alumni-empty">
                            <span className="alumni-empty-icon">📭</span>
                            <p>No alumni job posts yet. Check back soon!</p>
                        </div>
                    )}
                </section>

                {/* ── SerpAPI Search ─────────────────────────────── */}
                <div className="jobs-divider"><span>Search External Job Listings</span></div>

                <section className="search-section glass">
                    <form onSubmit={handleSearch} className="job-search-form">
                        <div className="input-group">
                            <FontAwesomeIcon icon={faSearch} />
                            <input
                                placeholder="Job title, skills..."
                                value={search.query}
                                onChange={(e) => setSearch({ ...search, query: e.target.value })}
                            />
                        </div>
                        <div className="input-group">
                            <FontAwesomeIcon icon={faMapMarkerAlt} />
                            <input
                                placeholder="Location (e.g. Remote, NYC)"
                                value={search.location}
                                onChange={(e) => setSearch({ ...search, location: e.target.value })}
                            />
                        </div>
                        <button type="submit" className="search-btn">Search Jobs</button>
                    </form>
                </section>

                {recommendations.length > 0 && (
                    <section className="recommendations-section">
                        <h3><FontAwesomeIcon icon={faLightbulb} /> Recommended for You</h3>
                        <div className="rec-grid">
                            {recommendations.map((job, idx) => (
                                <div key={idx} className="rec-card glass-card">
                                    <h4>{job.title}</h4>
                                    <p>{job.company}</p>
                                    <a href={`https://www.google.com/search?q=${job.link}`} target="_blank" rel="noopener noreferrer" className="view-job-link">
                                        View Details
                                    </a>
                                </div>
                            ))}
                        </div>
                    </section>
                )}

                <main className="jobs-list">
                    {loading ? (
                        <div className="loading-state">Scouring the web for the best job fits...</div>
                    ) : jobs.length > 0 ? (
                        jobs.map((job, idx) => (
                            <div key={idx} className="job-card glass-card">
                                <div className="job-info">
                                    <h3>{job.title}</h3>
                                    <div className="job-meta">
                                        <span><FontAwesomeIcon icon={faBuilding} /> {job.company}</span>
                                        <span><FontAwesomeIcon icon={faMapMarkerAlt} /> {job.location}</span>
                                        <span className="posted-tag">{job.posted}</span>
                                    </div>
                                </div>
                                <a href={`https://www.google.com/search?q=${job.link}`} target="_blank" rel="noopener noreferrer" className="apply-btn">
                                    Apply Now <FontAwesomeIcon icon={faExternalLinkAlt} />
                                </a>
                            </div>
                        ))
                    ) : (
                        <div className="empty-state">No jobs found. Try a different search!</div>
                    )}
                </main>
            </div>
        </div>
    );
};

export default Jobs;
