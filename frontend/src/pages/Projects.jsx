import { useEffect, useState } from "react";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";
import {
  Plus,
  Search,
  FolderKanban,
  CalendarDays,
  Pencil,
  Trash2,
  X,
} from "lucide-react";

const initialForm = {
  name: "",
  description: "",
  deadline: "",
  status: "Planning",
};

const Projects = () => {
  const { user } = useAuth();

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortBy, setSortBy] = useState("name-asc");
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(initialForm);

  const canManageProjects = user?.role === "Manager" || user?.role === "Admin";

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const response = await API.get("/projects");
      setProjects(response.data.projects || []);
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

  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      setSaving(true);

      if (editingId) {
        await API.put(`/projects/${editingId}`, form);
        setSuccess("Project updated successfully.");
      } else {
        await API.post("/projects", form);
        setSuccess("Project created successfully.");
      }

      resetForm();
      await fetchProjects();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          (editingId ? "Unable to update project" : "Unable to create project"),
      );
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (project) => {
    setError("");
    setSuccess("");
    setEditingId(project._id);

    setForm({
      name: project.name || "",
      description: project.description || "",
      deadline: project.deadline
        ? new Date(project.deadline).toISOString().split("T")[0]
        : "",
      status: project.status || "Planning",
    });

    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (project) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${project.name}"? This will also delete its related tasks.`,
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");

    try {
      setDeletingId(project._id);

      await API.delete(`/projects/${project._id}`);

      setSuccess("Project and its related tasks deleted successfully.");

      if (editingId === project._id) {
        resetForm();
      }

      await fetchProjects();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to delete project");
    } finally {
      setDeletingId(null);
    }
  };

  const filteredProjects = projects
    .filter((project) => {
      const matchesSearch = project.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || project.status === statusFilter;

      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "name-desc":
          return b.name.localeCompare(a.name);

        case "deadline-asc":
          return new Date(a.deadline) - new Date(b.deadline);

        case "deadline-desc":
          return new Date(b.deadline) - new Date(a.deadline);

        default:
          return a.name.localeCompare(b.name);
      }
    });
  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <p className="dashboard-eyebrow">WORKSPACE</p>
          <h1>Projects</h1>
          <p>Organize and track your team's projects.</p>
        </div>

        {canManageProjects && (
          <button
            className="primary-button project-add-button"
            onClick={() => {
              if (showForm && !editingId) {
                resetForm();
              } else {
                setError("");
                setSuccess("");
                setForm(initialForm);
                setEditingId(null);
                setShowForm(true);
              }
            }}
          >
            <Plus size={18} />
            New Project
          </button>
        )}
      </header>

      {error && <p className="error-message">{error}</p>}
      {success && <p className="success-message">{success}</p>}

      {showForm && canManageProjects && (
        <form className="project-form" onSubmit={handleSubmit}>
          <h2>{editingId ? "Edit project" : "Create a new project"}</h2>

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

          <div className="project-form-actions">
            <button className="primary-button" type="submit" disabled={saving}>
              {saving
                ? "Saving..."
                : editingId
                  ? "Save Changes"
                  : "Create Project"}
            </button>

            <button
              className="secondary-button"
              type="button"
              onClick={resetForm}
              disabled={saving}
            >
              <X size={16} />
              Cancel
            </button>
          </div>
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

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter projects by status"
        >
          <option value="All">All Statuses</option>
          <option value="Planning">Planning</option>
          <option value="Active">Active</option>
          <option value="On Hold">On Hold</option>
          <option value="Completed">Completed</option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label="Sort projects"
        >
          <option value="name-asc">Name: A–Z</option>
          <option value="name-desc">Name: Z–A</option>
          <option value="deadline-asc">Deadline: Earliest</option>
          <option value="deadline-desc">Deadline: Latest</option>
        </select>

        <span>{filteredProjects.length} projects</span>
      </div>

      {loading ? (
        <p className="dashboard-loading">Loading projects...</p>
      ) : filteredProjects.length === 0 ? (
        <div className="empty-state">
          <FolderKanban size={38} />
          <h3>No projects found</h3>
          <p>
            {search
              ? "Try a different search term."
              : "Create a project to get started."}
          </p>
        </div>
      ) : (
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <article className="project-card" key={project._id}>
              <div className="project-card-icon">
                <FolderKanban size={22} />
              </div>

              <span
                className={`project-status ${project.status
                  .toLowerCase()
                  .replace(" ", "-")}`}
              >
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

              {canManageProjects && (
                <div className="project-actions">
                  <button
                    type="button"
                    className="secondary-button"
                    onClick={() => handleEdit(project)}
                    disabled={deletingId === project._id}
                  >
                    <Pencil size={15} />
                    Edit
                  </button>

                  <button
                    type="button"
                    className="delete-button"
                    onClick={() => handleDelete(project)}
                    disabled={deletingId === project._id}
                  >
                    <Trash2 size={15} />
                    {deletingId === project._id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export default Projects;
