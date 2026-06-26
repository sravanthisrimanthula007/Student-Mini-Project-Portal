import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";
import StatsCard from "../components/dashboard/StatsCard";
import Toolbar from "../components/dashboard/Toolbar";
import TaskTable from "../components/task/TaskTable";
import AddTaskModal from "../components/task/AddTaskModal";
import EditTaskModal from "../components/task/EditTaskModal";

import {
  getTasks,
  deleteTask,
} from "../services/taskService";

function Dashboard() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [isEditOpen, setIsEditOpen] = useState(false);

  const [selectedTask, setSelectedTask] = useState(null);

  const [tasks, setTasks] = useState([]);

  const [loading, setLoading] = useState(true);

  const [searchTerm, setSearchTerm] = useState("");


   const [statusFilter, setStatusFilter] = useState("All");

   const [sortOrder, setSortOrder] = useState("Newest");

   
const navigate = useNavigate();
  const loadTasks = async () => {
  try {
    setLoading(true);

    const data = await getTasks();

    setTasks(data.tasks);
  } catch (error) {
    console.error(error);
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  if (!isLoggedIn) {
    navigate("/");
    return;
  }

  loadTasks();
}, []);

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      loadTasks();
    } catch (error) {
      console.error(error);
    }
  };

  const handleEdit = (task) => {
    setSelectedTask(task);
    setIsEditOpen(true);
  };

  const filteredTasks = tasks
  .filter((task) => {
    const matchesSearch =
      task.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase()) ||
      task.description
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    const matchesStatus =
      statusFilter === "All" ||
      task.status === statusFilter;

    return matchesSearch && matchesStatus;
  })
  .sort((a, b) => {
    if (sortOrder === "Newest") {
      return (
        new Date(b.created_at) -
        new Date(a.created_at)
      );
    }

    return (
      new Date(a.created_at) -
      new Date(b.created_at)
    );
  });

 const total = filteredTasks.length;
  const pending = filteredTasks.filter((t) => t.status === "Pending").length;
  const inProgress = filteredTasks.filter(
    (t) => t.status === "In Progress"
  ).length;
  const completed = filteredTasks.filter(
    (t) => t.status === "Completed"
  ).length;

  return (
    <div className="flex min-h-screen bg-gray-950 text-white">
      <Sidebar />

      <div className="flex-1">
        <Navbar />

        <div className="p-8 space-y-8">
          <div>
            <h1 className="text-3xl font-bold">
              Welcome 👋
            </h1>

            <p className="text-gray-400 mt-2">
              Manage all your student tasks from one place.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatsCard
              title="Total Tasks"
              count={total}
              color="text-cyan-400"
            />

            <StatsCard
              title="Pending"
              count={pending}
              color="text-yellow-400"
            />

            <StatsCard
              title="In Progress"
              count={inProgress}
              color="text-blue-400"
            />

            <StatsCard
              title="Completed"
              count={completed}
              color="text-green-400"
            />
          </div>

          <Toolbar
  onAddTask={() => setIsModalOpen(true)}
  searchTerm={searchTerm}
  setSearchTerm={setSearchTerm}
  statusFilter={statusFilter}
  setStatusFilter={setStatusFilter}
  sortOrder={sortOrder}
  setSortOrder={setSortOrder}
/>

          <TaskTable
  tasks={filteredTasks}
  loading={loading}
  onDelete={handleDelete}
  onEdit={handleEdit}
/>

          <AddTaskModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onTaskAdded={loadTasks}
          />

          <EditTaskModal
            isOpen={isEditOpen}
            onClose={() => setIsEditOpen(false)}
            task={selectedTask}
            onTaskUpdated={loadTasks}
          />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;