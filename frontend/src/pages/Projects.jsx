
import { useEffect, useState } from "react";
import API from "../services/api";
import { Plus, Search, FolderKanban, CalendarDays } from "lucide-react";

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: "",
    description: "",
    deadline: "",
    status: "Planning"
  });

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const response = await API.get("/projects");
      setProjects(response.data.projects);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to load projects");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const createProject = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await API.post("/projects", form);
      setForm({
        name: "",
        description: "",
        deadline: "",
        status: "Planning"
      });
      setShowForm(false);
      fetchProjects();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to create project");
    }
  };

  const filteredProjects = projects.filter((project) =>
    project.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <p className="dashboard-eyebrow">WORKSPACE</p>
          <h1>Projects</h1>
          <p>Organize and track your team's projects.</p>
        </div>

        <button
          className="primary-button project-add-button"
          onClick={() => setShowForm(!showForm)}
        >
          <Plus size={18} />
          New Project
        </button>
      </header>

      {error && <p className="error-message">{error}</p>}

      {showForm && (
        <form className="project-form" onSubmit={createProject}>
          <h2>Create a new project</h2>

          <label>Project name</label>
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Enter project name"
            minLength={3}
            maxLength={100}
            required
          />

          <label>Description</label>
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Describe the project"
          />

          <label>Deadline</label>
          <input
            type="date"
            min={new Date().toISOString().split("T")[0]}
            value={form.deadline}
            onChange={(e) => setForm({ ...form, deadline: e.target.value })}
            required
          />

          <label>Status</label>
          <select
            value={form.status}
            onChange={(e) => setForm({ ...form, status: e.target.value })}
          >
            <option>Planning</option>
            <option>Active</option>
            <option>On Hold</option>
            <option>Completed</option>
          </select>

          <button className="primary-button" type="submit">
            Create Project
          </button>
        </form>
      )}

      <div className="project-toolbar">
        <div className="project-search">
          <Search size={18} />
          <input
            placeholder="Search projects..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <span>{filteredProjects.length} projects</span>
      </div>

      {loading ? (
        <p className="dashboard-loading">Loading projects...</p>
      ) : filteredProjects.length === 0 ? (
        <div className="empty-state">
          <FolderKanban size={38} />
          <h3>No projects found</h3>
          <p>Create a project to get started.</p>
        </div>
      ) : (
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article className="project-card" key={project._id}>
              <div className="project-card-icon">
                <FolderKanban size={22} />
              </div>

              <span className={`project-status ${project.status.toLowerCase().replace(" ", "-")}`}>
                {project.status}
              </span>

              <h3>{project.name}</h3>
              <p>{project.description || "No description provided."}</p>

              <div className="project-card-footer">
                <span>
                  <CalendarDays size={15} />
                  {new Date(project.deadline).toLocaleDateString()}
                </span>
                <span>{project.members?.length || 0} members</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export default Projects;
