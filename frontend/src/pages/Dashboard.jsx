
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import API from "../services/api";
import {
  FolderKanban,
  ClipboardList,
  Clock,
  CheckCircle,
  ListTodo,
  RefreshCw
} from "lucide-react";

const Dashboard = () => {
  const { user } = useAuth();

  const [stats, setStats] = useState({
    totalProjects: 0,
    totalTasks: 0,
    openTasks: 0,
    inProgressTasks: 0,
    completedTasks: 0
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await API.get("/dashboard");
      setStats(response.data.stats);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load dashboard"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const cards = [
    {
      title: "Total Projects",
      value: stats.totalProjects,
      icon: FolderKanban,
      color: "#7165df"
    },
    {
      title: "Total Tasks",
      value: stats.totalTasks,
      icon: ClipboardList,
      color: "#3498db"
    },
    {
      title: "Open Tasks",
      value: stats.openTasks,
      icon: ListTodo,
      color: "#e5a13a"
    },
    {
      title: "In Progress",
      value: stats.inProgressTasks,
      icon: Clock,
      color: "#8b69d8"
    },
    {
      title: "Completed Tasks",
      value: stats.completedTasks,
      icon: CheckCircle,
      color: "#2ca77b"
    }
  ];

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <p className="dashboard-eyebrow">OVERVIEW</p>
          <h1>Dashboard</h1>
          <p>Welcome back, {user?.name}!</p>
        </div>

        <div className="user-badge">
          <div className="user-avatar">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div>
            <strong>{user?.name}</strong>
            <span>{user?.role}</span>
          </div>
        </div>
      </header>

      <section className="dashboard-welcome">
        <div>
          <h2>Your workspace at a glance</h2>
          <p>Track projects, manage tasks and keep your team moving.</p>
        </div>
        <button onClick={fetchDashboard} className="refresh-button">
          <RefreshCw size={16} /> Refresh
        </button>
      </section>

      {error && <p className="error-message">{error}</p>}

      {loading ? (
        <p className="dashboard-loading">Loading dashboard statistics...</p>
      ) : (
        <section className="stats-grid">
          {cards.map((card) => {
            const Icon = card.icon;

            return (
              <article className="stat-card" key={card.title}>
                <div
                  className="stat-icon"
                  style={{ color: card.color }}
                >
                  <Icon size={23} />
                </div>
                <p>{card.title}</p>
                <h2>{card.value}</h2>
              </article>
            );
          })}
        </section>
      )}
    </div>
  );
};

export default Dashboard;
