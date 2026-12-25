import React, { useEffect, useState } from "react";
import {
  Routes,
  Route,
  Navigate,
  NavLink,
  useNavigate,
  useParams,
  Outlet,
} from "react-router-dom";

import {
  LayoutDashboard,
  Code2,
  History,
  BarChart3,
  Settings as SettingsIcon,
  User,
  HelpCircle,
  ShieldCheck,
  LogOut,
  Bell,
  Search,
  Menu,
  X,
  FileCode2,
  AlertTriangle,
  CheckCircle2,
  Clock3,
  Trash2,
  ArrowUpRight,
  Upload,
  Play,
  LoaderCircle,
} from "lucide-react";

import Editor from "@monaco-editor/react";

import api from "./api";

import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import StatCard from "./components/StatCard";
import ReviewCard from "./components/ReviewCard";
import ScoreGauge from "./components/ScoreGauge";
import SeverityBadge from "./components/SeverityBadge";
import LoadingSkeleton from "./components/LoadingSkeleton";
import EmptyState from "./components/EmptyState";
import Toast from "./components/Toast";
import ErrorBoundary from "./components/ErrorBoundary";

import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import Profile from "./pages/Profile";
import Help from "./pages/Help";
import NotFound from "./pages/NotFound";

import "./index.css";

// ==========================================
// CONSTANTS
// ==========================================

const LANGUAGES = [
  "javascript",
  "typescript",
  "python",
  "java",
  "cpp",
  "c",
  "csharp",
  "go",
  "php",
  "ruby",
];

const SAMPLE_CODE = `function calculateTotal(items) {
  let total = 0;

  for (let i = 0; i < items.length; i++) {
    total += items[i].price;
  }

  console.log("Total:", total);
  return total;
}

const result = calculateTotal([
  { price: 100 },
  { price: 200 }
]);

console.log(result);
`;

// ==========================================
// AUTH HELPERS
// ==========================================

function saveToken(token) {
  localStorage.setItem("cra_token", token);
}

function clearToken() {
  localStorage.removeItem("cra_token");
}

function getToken() {
  return localStorage.getItem("cra_token");
}

// ==========================================
// TOAST CONTEXT
// ==========================================

function useToast() {
  const [toast, setToast] = useState(null);

  const showToast = (message, type = "success") => {
    setToast({ message, type });

    window.setTimeout(() => {
      setToast(null);
    }, 3500);
  };

  return { toast, showToast };
}

// ==========================================
// AUTHENTICATION PAGE
// ==========================================

function AuthPage({ initialMode = "login" }) {
  const [mode, setMode] = useState(initialMode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter your email and password.");
      return;
    }

    if (mode === "register" && !name.trim()) {
      setError("Please enter your name.");
      return;
    }

    setLoading(true);

    try {
      const endpoint = mode === "register" ? "/auth/register" : "/auth/login";

      const payload =
        mode === "register" ? { name, email, password } : { email, password };

      const response = await api.post(endpoint, payload);

      const token = response.data.token;

      if (!token) {
        throw new Error("Authentication token was not returned.");
      }

      saveToken(token);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(
        err.response?.data?.message || err.message || "Authentication failed.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-brand-panel">
        <div className="auth-brand">
          <div className="brand-icon">
            <ShieldCheck size={25} />
          </div>
          <div>
            <h2>CodeGuard AI</h2>
            <p>Intelligent Code Review</p>
          </div>
        </div>

        <div className="auth-hero">
          <span className="auth-tag">AI POWERED CODE QUALITY</span>
          <h1>
            Write better code.
            <br />
            <span>Ship with confidence.</span>
          </h1>
          <p>
            Analyze code, discover vulnerabilities, understand complexity and
            improve your software quality with AI-powered reviews.
          </p>

          <div className="auth-feature">
            <CheckCircle2 size={19} />
            Intelligent code analysis
          </div>
          <div className="auth-feature">
            <CheckCircle2 size={19} />
            Security and quality insights
          </div>
          <div className="auth-feature">
            <CheckCircle2 size={19} />
            Detailed review reports
          </div>
        </div>

        <p className="auth-copyright">
          © {new Date().getFullYear()} CodeGuard AI
        </p>
      </section>

      <section className="auth-form-panel">
        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="auth-mobile-brand">
            <ShieldCheck size={25} />
            <strong>CodeGuard AI</strong>
          </div>

          <span className="auth-welcome">
            {mode === "login" ? "WELCOME BACK" : "GET STARTED"}
          </span>

          <h2>
            {mode === "login"
              ? "Sign in to your account"
              : "Create your account"}
          </h2>

          <p>
            {mode === "login"
              ? "Enter your credentials to access your workspace."
              : "Create an account to start reviewing your code."}
          </p>

          {error && <div className="auth-error">{error}</div>}

          {mode === "register" && (
            <label className="form-field">
              <span>Full name</span>
              <input
                type="text"
                placeholder="Your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
                required
              />
            </label>
          )}

          <label className="form-field">
            <span>Email address</span>
            <input
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </label>

          <label className="form-field">
            <span>Password</span>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={
                mode === "login" ? "current-password" : "new-password"
              }
              required
              minLength={8}
            />
          </label>

          <button className="auth-submit" type="submit" disabled={loading}>
            {loading
              ? "Please wait..."
              : mode === "login"
                ? "Sign In"
                : "Create Account"}
          </button>

          <p className="auth-switch">
            {mode === "login"
              ? "Don't have an account?"
              : "Already have an account?"}

            <button
              type="button"
              onClick={() => {
                setMode(mode === "login" ? "register" : "login");
                setError("");
              }}
            >
              {mode === "login" ? "Create account" : "Sign in"}
            </button>
          </p>
        </form>
      </section>
    </main>
  );
}

// ==========================================
// PROTECTED ROUTE
// ==========================================

function ProtectedRoute() {
  const [loading, setLoading] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    let active = true;

    async function verifyUser() {
      if (!getToken()) {
        if (active) {
          setAuthenticated(false);
          setLoading(false);
        }
        return;
      }

      try {
        await api.get("/auth/me");

        if (active) {
          setAuthenticated(true);
        }
      } catch {
        clearToken();

        if (active) {
          setAuthenticated(false);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    verifyUser();

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="full-loading">
        <LoaderCircle className="spin" size={35} />
        <p>Loading your workspace...</p>
      </div>
    );
  }

  return authenticated ? <Outlet /> : <Navigate to="/login" replace />;
}

// ==========================================
// MAIN APPLICATION LAYOUT
// ==========================================

function AppLayout() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [user, setUser] = useState(null);
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;

    api
      .get("/auth/me")
      .then((response) => {
        if (active) {
          setUser(response.data.user || response.data);
        }
      })
      .catch(() => {
        if (active) setUser(null);
      });

    return () => {
      active = false;
    };
  }, []);

  function logout() {
    clearToken();
    navigate("/login", { replace: true });
  }

  const showToast = (message, type = "success") => {
    setToast({ message, type });
    window.setTimeout(() => setToast(null), 3500);
  };

  return (
    <div className="app-shell">
      <div className={mobileMenu ? "mobile-sidebar open" : "mobile-sidebar"}>
        <button
          className="mobile-close"
          onClick={() => setMobileMenu(false)}
          aria-label="Close navigation"
        >
          <X />
        </button>
        <Sidebar />
      </div>

      <aside className="desktop-sidebar">
        <Sidebar />
      </aside>

      <main className="app-main">
        <header className="app-topbar">
          <button
            className="mobile-menu-button"
            onClick={() => setMobileMenu(true)}
            aria-label="Open navigation"
          >
            <Menu />
          </button>

          <Topbar title="Code Review Workspace" />

          <div className="app-user">
            <div className="app-user-avatar">
              {(user?.name || user?.email || "U").charAt(0).toUpperCase()}
            </div>
            <div>
              <strong>{user?.name || "User"}</strong>
              <span>{user?.email || "Account"}</span>
            </div>
            <button className="logout-button" onClick={logout} title="Logout">
              <LogOut size={18} />
            </button>
          </div>
        </header>

        {toast && (
          <div className="global-toast">
            <Toast
              message={toast.message}
              type={toast.type}
              onClose={() => setToast(null)}
            />
          </div>
        )}

        <div className="page-wrapper">
          <Routes>
            <Route
              path="/dashboard"
              element={<Dashboard showToast={showToast} />}
            />

            <Route
              path="/new-review"
              element={<NewReview showToast={showToast} />}
            />

            <Route path="/history" element={<HistoryPage />} />
            <Route path="/reviews/:id" element={<ReviewDetail />} />

            <Route path="/analytics" element={<Analytics />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/help" element={<Help />} />

            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

// ==========================================
// DASHBOARD
// ==========================================

function Dashboard({ showToast }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadReviews();
  }, []);

  async function loadReviews() {
    try {
      const response = await api.get("/reviews");
      const data = response.data.reviews || response.data;
      setReviews(Array.isArray(data) ? data : []);
    } catch (error) {
      showToast(
        error.response?.data?.message || "Unable to load dashboard.",
        "error",
      );
    } finally {
      setLoading(false);
    }
  }

  const totalReviews = reviews.length;

  const averageScore = totalReviews
    ? Math.round(
        reviews.reduce(
          (sum, review) => sum + Number(review.overall_score || 0),
          0,
        ) / totalReviews,
      )
    : 0;

  const totalIssues = reviews.reduce((sum, review) => {
    const findings = [
      ...(Array.isArray(review.static_findings) ? review.static_findings : []),
      ...(Array.isArray(review.ai_findings) ? review.ai_findings : []),
    ];

    return sum + findings.length;
  }, 0);

  const recentReviews = reviews.slice(0, 4);

  return (
    <section className="dashboard-page">
      <div className="welcome-banner">
        <div>
          <span className="banner-tag">YOUR CODE QUALITY CENTER</span>
          <h2>Welcome to CodeGuard AI</h2>
          <p>
            Find problems, improve code quality and build more reliable
            software.
          </p>
        </div>

        <NavLink to="/new-review" className="banner-button">
          <Code2 size={18} />
          Start New Review
        </NavLink>
      </div>

      <div className="stats-grid">
        <StatCard
          title="Total Reviews"
          value={totalReviews}
          subtitle="Completed reviews"
          icon={FileCode2}
          color="blue"
        />

        <StatCard
          title="Average Score"
          value={`${averageScore}/100`}
          subtitle="Overall quality"
          icon={CheckCircle2}
          color="green"
        />

        <StatCard
          title="Issues Found"
          value={totalIssues}
          subtitle="Detected findings"
          icon={AlertTriangle}
          color="orange"
        />

        <StatCard
          title="Recent Reviews"
          value={recentReviews.length}
          subtitle="Latest activity"
          icon={Clock3}
          color="purple"
        />
      </div>

      <div className="dashboard-section-heading">
        <div>
          <h2>Recent Reviews</h2>
          <p>Your latest code analysis reports.</p>
        </div>

        <NavLink to="/history" className="text-link">
          View all <ArrowUpRight size={16} />
        </NavLink>
      </div>

      {loading ? (
        <LoadingSkeleton rows={3} />
      ) : recentReviews.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="recent-reviews-grid">
          {recentReviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      )}
    </section>
  );
}

// ==========================================
// NEW CODE REVIEW
// ==========================================

function NewReview({ showToast }) {
  const [code, setCode] = useState(SAMPLE_CODE);
  const [language, setLanguage] = useState("javascript");
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  async function submitReview(event) {
    event.preventDefault();

    if (!file && !code.trim()) {
      showToast("Please enter code or upload a file.", "error");
      return;
    }

    setLoading(true);

    try {
      let response;

      if (file) {
        const formData = new FormData();
        formData.append("file", file);

        response = await api.post("/reviews", formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
      } else {
        response = await api.post("/reviews", {
          code,
          language,
        });
      }

      const review = response.data.review;

      showToast("Code review completed successfully.");

      if (review?.id) {
        navigate(`/reviews/${review.id}`);
      } else {
        navigate("/history");
      }
    } catch (error) {
      showToast(
        error.response?.data?.message || "Review submission failed.",
        "error",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="new-review-page">
      <div className="page-heading">
        <span className="banner-tag">AI CODE ANALYSIS</span>
        <h2>Start a New Code Review</h2>
        <p>
          Paste your code or upload a file to analyze its quality and security.
        </p>
      </div>

      <form onSubmit={submitReview}>
        <div className="review-toolbar">
          <label>
            Programming Language
            <select
              value={language}
              onChange={(event) => {
                setLanguage(event.target.value);
                setFile(null);
              }}
            >
              {LANGUAGES.map((item) => (
                <option key={item} value={item}>
                  {item.toUpperCase()}
                </option>
              ))}
            </select>
          </label>

          <label className="upload-button">
            <Upload size={17} />
            Upload source file
            <input
              type="file"
              accept=".js,.jsx,.ts,.tsx,.py,.java,.cpp,.c,.cs,.go,.php,.rb,.html,.css,.json"
              onChange={(event) => {
                const selected = event.target.files?.[0] || null;
                setFile(selected);
                if (selected) setCode("");
              }}
            />
          </label>
        </div>

        {file && (
          <div className="selected-file">
            <FileCode2 size={18} />
            <span>{file.name}</span>
            <button
              type="button"
              onClick={() => setFile(null)}
              aria-label="Remove file"
            >
              <X size={16} />
            </button>
          </div>
        )}

        {!file && (
          <div className="editor-container">
            <div className="editor-heading">
              <span>
                <Code2 size={17} /> Source Code
              </span>
              <span>{code.length.toLocaleString()} characters</span>
            </div>

            <Editor
              height="430px"
              language={
                language === "cpp"
                  ? "cpp"
                  : language === "csharp"
                    ? "csharp"
                    : language
              }
              theme="vs-dark"
              value={code}
              onChange={(value) => setCode(value || "")}
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                automaticLayout: true,
                scrollBeyondLastLine: false,
                padding: { top: 15 },
                wordWrap: "on",
              }}
            />
          </div>
        )}

        <div className="review-submit-area">
          <p>
            <ShieldCheck size={16} />
            Your code is processed securely by the review service.
          </p>

          <button type="submit" className="primary-button" disabled={loading}>
            {loading ? (
              <>
                <LoaderCircle className="spin" size={17} />
                Analyzing...
              </>
            ) : (
              <>
                <Play size={17} />
                Analyze Code
              </>
            )}
          </button>
        </div>
      </form>
    </section>
  );
}

// ==========================================
// REVIEW HISTORY
// ==========================================

function HistoryPage() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const response = await api.get("/reviews", {
          params: { q: search },
        });

        const data = response.data.reviews || response.data;

        if (active) {
          setReviews(Array.isArray(data) ? data : []);
        }
      } catch (error) {
        console.error("History loading failed:", error);
      } finally {
        if (active) setLoading(false);
      }
    }

    setLoading(true);
    load();

    return () => {
      active = false;
    };
  }, [search]);

  async function deleteReview(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this review?",
    );

    if (!confirmed) return;

    try {
      await api.delete(`/reviews/${id}`);

      setReviews((current) =>
        current.filter((review) => String(review.id) !== String(id)),
      );
    } catch (error) {
      alert(error.response?.data?.message || "Could not delete review.");
    }
  }

  return (
    <section className="history-page">
      <div className="page-heading">
        <h2>Review History</h2>
        <p>Browse and manage your previous code reviews.</p>
      </div>

      <div className="history-search">
        <Search size={18} />
        <input
          type="search"
          placeholder="Search reviews by summary..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>

      {loading ? (
        <LoadingSkeleton rows={4} />
      ) : reviews.length === 0 ? (
        <EmptyState
          title="No reviews found"
          description="Try another search or create your first code review."
        />
      ) : (
        <div className="history-list">
          {reviews.map((review) => (
            <div className="history-row" key={review.id}>
              <div className="history-icon">
                <FileCode2 size={21} />
              </div>

              <div className="history-details">
                <h3>{review.summary || "Code review"}</h3>
                <p>
                  {review.created_at
                    ? new Date(review.created_at).toLocaleString()
                    : "Date unavailable"}
                </p>
              </div>

              <div className="history-score">
                {review.overall_score ?? 0}/100
              </div>

              <NavLink to={`/reviews/${review.id}`} className="history-view">
                View
              </NavLink>

              <button
                className="history-delete"
                onClick={() => deleteReview(review.id)}
                aria-label="Delete review"
              >
                <Trash2 size={17} />
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

// ==========================================
// REVIEW DETAILS
// ==========================================

function ReviewDetail() {
  const { id } = useParams();

  const [review, setReview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadReview() {
      try {
        const response = await api.get(`/reviews/${id}`);

        if (active) {
          setReview(response.data.review || response.data);
        }
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message || "Unable to load this review.",
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadReview();

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return <LoadingSkeleton rows={3} />;
  }

  if (error || !review) {
    return (
      <div className="empty-state">
        <AlertTriangle size={32} />
        <h2>Review unavailable</h2>
        <p>{error || "The requested review could not be found."}</p>
        <NavLink to="/history" className="primary-button">
          Back to history
        </NavLink>
      </div>
    );
  }

  const staticFindings = Array.isArray(review.static_findings)
    ? review.static_findings
    : [];

  const aiFindings = Array.isArray(review.ai_findings)
    ? review.ai_findings
    : [];

  const findings = [...staticFindings, ...aiFindings];

  const metrics =
    typeof review.metrics === "object" && review.metrics ? review.metrics : {};

  return (
    <section className="detail-page">
      <div className="page-heading">
        <NavLink to="/history" className="text-link">
          ← Back to history
        </NavLink>
        <h2>Code Review Report</h2>
        <p>
          Review ID: {review.id} ·{" "}
          {review.created_at
            ? new Date(review.created_at).toLocaleString()
            : "Date unavailable"}
        </p>
      </div>

      <div className="detail-overview">
        <div className="detail-score-card">
          <h3>Code Quality Score</h3>
          <ScoreGauge score={review.overall_score || 0} />
        </div>

        <div className="detail-summary-card">
          <h3>AI Review Summary</h3>
          <p>{review.summary || "No summary available."}</p>

          <div className="detail-metrics">
            <div>
              <strong>{metrics.totalLines ?? 0}</strong>
              <span>Total Lines</span>
            </div>

            <div>
              <strong>{metrics.cyclomaticComplexityEstimate ?? 0}</strong>
              <span>Complexity Estimate</span>
            </div>

            <div>
              <strong>{findings.length}</strong>
              <span>Findings</span>
            </div>
          </div>
        </div>
      </div>

      <div className="findings-section">
        <div className="section-title">
          <h3>Detected Issues</h3>
          <span>{findings.length} findings</span>
        </div>

        {findings.length === 0 ? (
          <div className="success-message">
            <CheckCircle2 size={23} />
            No findings were reported.
          </div>
        ) : (
          findings.map((finding, index) => (
            <article className="finding-card" key={index}>
              <div className="finding-top">
                <h4>{finding.title || finding.message || "Code issue"}</h4>
                <SeverityBadge severity={finding.severity} />
              </div>

              {finding.line && (
                <p className="finding-line">Line {finding.line}</p>
              )}

              <p>{finding.message || finding.description || ""}</p>

              {finding.suggestion && (
                <div className="finding-suggestion">
                  <strong>Suggested improvement</strong>
                  <p>{finding.suggestion}</p>
                </div>
              )}
            </article>
          ))
        )}
      </div>

      {review.source_code && (
        <div className="detail-code-panel">
          <h3>Reviewed Source Code</h3>
          <pre>
            <code>{review.source_code}</code>
          </pre>
        </div>
      )}
    </section>
  );
}

// ==========================================
// APPLICATION ROOT
// ==========================================

// ==========================================
// APPLICATION ROOT
// ==========================================

export default function App() {
  return (
    <ErrorBoundary>
      <Routes>
        <Route path="/login" element={<AuthPage initialMode="login" />} />

        <Route path="/register" element={<AuthPage initialMode="register" />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/*" element={<AppLayout />} />
        </Route>
      </Routes>
    </ErrorBoundary>
  );
}
