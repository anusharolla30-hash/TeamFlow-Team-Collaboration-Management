
import { useEffect, useState } from "react";
import API from "../services/api";
import {
  Users,
  FolderKanban,
  ClipboardList,
  RefreshCw,
  ShieldCheck
} from "lucide-react";

const Admin = () => {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      setError("");

      const [dashboardResponse, usersResponse] = await Promise.all([
        API.get("/dashboard"),
        API.get("/users")
      ]);

      setStats(dashboardResponse.data);
      setUsers(usersResponse.data.users || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load administrator information."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  if (loading) {
    return <div className="dashboard-loading">Loading administrator dashboard...</div>;
  }

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <p className="dashboard-eyebrow">SYSTEM MANAGEMENT</p>
          <h1>Administrator Panel</h1>
          <p>Monitor users, projects and team activities.</p>
        </div>

        <button className="primary-button" onClick={fetchAdminData}>
          <RefreshCw size={17} />
          Refresh
        </button>
      </header>

      {error && <p className="error-message">{error}</p>}

      <div className="dashboard-cards">
        <article className="dashboard-card">
          <div className="dashboard-card-icon">
            <Users size={22} />
          </div>
          <p>Total Users</p>
          <h2>{users.length}</h2>
        </article>

        <article className="dashboard-card">
          <div className="dashboard-card-icon">
            <FolderKanban size={22} />
          </div>
          <p>Total Projects</p>
          <h2>{stats?.totalProjects ?? 0}</h2>
        </article>

        <article className="dashboard-card">
          <div className="dashboard-card-icon">
            <ClipboardList size={22} />
          </div>
          <p>Total Tasks</p>
          <h2>{stats?.totalTasks ?? 0}</h2>
        </article>
      </div>

      <section className="admin-users-section">
        <div className="admin-section-heading">
          <div>
            <h2>
              <ShieldCheck size={21} />
              Registered Users
            </h2>
            <p>Users currently registered in TeamFlow.</p>
          </div>
          <span>{users.length} users</span>
        </div>

        {users.length === 0 ? (
          <div className="empty-state">
            <Users size={35} />
            <h3>No users found</h3>
            <p>Registered users will appear here.</p>
          </div>
        ) : (
          <div className="admin-users-table">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                </tr>
              </thead>
              <tbody>
                {users.map((person) => (
                  <tr key={person._id}>
                    <td>{person.name}</td>
                    <td>{person.email}</td>
                    <td>
                      <span className="admin-role-badge">
                        {person.role}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};

export default Admin;
