import { useEffect, useState } from "react";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

import { Plus, ClipboardList, Search, CalendarDays } from "lucide-react";

const Tasks = () => {
  const { user } = useAuth();

  const canManageTasks = user?.role === "Manager" || user?.role === "Admin";

  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [priorityFilter, setPriorityFilter] = useState("All");
  const [sortBy, setSortBy] = useState("date-asc");
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    project: "",
    assignedTo: "",
    priority: "Medium",
    dueDate: "",
  });

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      const requests = [API.get("/tasks"), API.get("/projects")];

      if (canManageTasks) {
        requests.push(API.get("/users"));
      }

      const responses = await Promise.all(requests);

      setTasks(responses[0].data.tasks);
      setProjects(responses[1].data.projects);
      setUsers(canManageTasks ? responses[2].data.users : []);
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to load task information",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [user?.role]);

  const createTask = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await API.post("/tasks", form);

      setForm({
        title: "",
        description: "",
        project: "",
        assignedTo: "",
        priority: "Medium",
        dueDate: "",
      });

      setShowForm(false);
      await fetchData();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to create task");
    }
  };

  const updateStatus = async (taskId, status) => {
    try {
      setError("");
      await API.put(`/tasks/${taskId}`, { status });
      await fetchData();
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update task");
    }
  };

  const filteredTasks = tasks
    .filter((task) => {
      const matchesSearch = task.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || task.status === statusFilter;

      const matchesPriority =
        priorityFilter === "All" || task.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesPriority;
    })
    .sort((a, b) => {
      if (sortBy === "date-desc") {
        return new Date(b.dueDate) - new Date(a.dueDate);
      }

      return new Date(a.dueDate) - new Date(b.dueDate);
    });

  return (
    <div className="dashboard-page">
      <header className="dashboard-header">
        <div>
          <p className="dashboard-eyebrow">WORKSPACE</p>
          <h1>Tasks</h1>
          <p>Assign work and track your team's progress.</p>
        </div>

        {canManageTasks && (
          <button
            className="primary-button task-add-button"
            onClick={() => setShowForm(!showForm)}
          >
            <Plus size={18} />
            New Task
          </button>
        )}
      </header>

      {error && <p className="error-message">{error}</p>}

      {showForm && canManageTasks && (
        <form className="project-form" onSubmit={createTask}>
          <h2>Create a new task</h2>

          <label>Task title</label>
          <input
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            placeholder="Enter task title"
            minLength={3}
            maxLength={100}
            required
          />

          <label>Description</label>
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Describe the task"
          />

          <label>Select project</label>
          <select
            value={form.project}
            onChange={(e) => setForm({ ...form, project: e.target.value })}
            required
          >
            <option value="">Choose a project</option>

            {projects.map((project) => (
              <option key={project._id} value={project._id}>
                {project.name}
              </option>
            ))}
          </select>

          <label>Assign to</label>
          <select
            value={form.assignedTo}
            onChange={(e) => setForm({ ...form, assignedTo: e.target.value })}
            required
          >
            <option value="">Choose a team member</option>

            {users.map((user) => (
              <option key={user._id} value={user._id}>
                {user.name} ({user.email})
              </option>
            ))}
          </select>

          <label>Priority</label>
          <select
            value={form.priority}
            onChange={(e) => setForm({ ...form, priority: e.target.value })}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>

          <label>Due date</label>
          <input
            type="date"
            min={new Date().toISOString().split("T")[0]}
            value={form.dueDate}
            onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
            required
          />

          <button
            className="primary-button"
            type="submit"
            disabled={!projects.length || !users.length}
          >
            Create Task
          </button>
        </form>
      )}

      <div className="project-toolbar">
        <div className="project-search">
          <Search size={18} />
          <input
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter tasks by status"
        >
          <option value="All">All Statuses</option>
          <option value="To Do">To Do</option>
          <option value="In Progress">In Progress</option>
          <option value="Completed">Completed</option>
        </select>

        <select
          value={priorityFilter}
          onChange={(e) => setPriorityFilter(e.target.value)}
          aria-label="Filter tasks by priority"
        >
          <option value="All">All Priorities</option>
          <option value="Low">Low</option>
          <option value="Medium">Medium</option>
          <option value="High">High</option>
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label="Sort tasks by due date"
        >
          <option value="date-asc">Due Date: Earliest</option>
          <option value="date-desc">Due Date: Latest</option>
        </select>

        <span>{filteredTasks.length} tasks</span>
      </div>

      {loading ? (
        <p className="dashboard-loading">Loading tasks...</p>
      ) : filteredTasks.length === 0 ? (
        <div className="empty-state">
          <ClipboardList size={38} />
          <h3>No tasks found</h3>
          <p>You don't have any assigned tasks yet.</p>
        </div>
      ) : (
        <div className="projects-grid">
          {filteredTasks.map((task) => (
            <article className="project-card" key={task._id}>
              <div className="project-card-icon">
                <ClipboardList size={22} />
              </div>

              <span
                className={`project-status ${task.status.toLowerCase().replace(" ", "-")}`}
              >
                {task.status}
              </span>

              <h3>{task.title}</h3>

              <p>{task.description || "No description provided."}</p>

              <div className="task-details">
                <span>Project: {task.project?.name || "Unknown"}</span>

                <span>Assigned to: {task.assignedTo?.name || "Unknown"}</span>

                <span>Priority: {task.priority}</span>

                <span>
                  <CalendarDays size={15} />
                  {new Date(task.dueDate).toLocaleDateString()}
                </span>
              </div>

              <label className="task-status-label">Update status</label>

              <select
                value={task.status}
                onChange={(e) => updateStatus(task._id, e.target.value)}
              >
                <option>To Do</option>
                <option>In Progress</option>
                <option>Completed</option>
              </select>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};

export default Tasks;
