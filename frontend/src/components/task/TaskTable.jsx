import Swal from "sweetalert2";
import { toast } from "react-toastify";

function TaskTable({
  tasks,
  loading,
  onDelete,
  onEdit,
}) {
  const getStatusStyle = (status) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-500/20 text-yellow-400";

      case "In Progress":
        return "bg-blue-500/20 text-blue-400";

      case "Completed":
        return "bg-green-500/20 text-green-400";

      default:
        return "bg-gray-500/20 text-gray-400";
    }
  };

  const handleDeleteClick = async (id) => {
    const result = await Swal.fire({
      title: "Delete Task?",
      text: "You won't be able to recover it.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#06b6d4",
      cancelButtonColor: "#ef4444",
      confirmButtonText: "Yes, Delete",
    });

    if (!result.isConfirmed) return;

    try {
      await onDelete(id);
      toast.success("Task deleted successfully");
    } catch (error) {
      toast.error("Delete failed");
    }
  };

  if (loading) {
  return (
    <div className="bg-gray-900 rounded-xl border border-gray-800 p-12 flex justify-center items-center">
      <div className="text-cyan-400 text-lg font-semibold animate-pulse">
        Loading Tasks...
      </div>
    </div>
  );
}

  return (
    <div className="mt-8 bg-gray-900 rounded-xl border border-gray-800 shadow-lg overflow-hidden">
      <table className="w-full text-left">
        <thead className="bg-gray-800 text-gray-300">
          <tr>
            <th className="p-4">Title</th>
            <th className="p-4">Description</th>
            <th className="p-4">Status</th>
            <th className="p-4">Created</th>
            <th className="p-4 text-center">Actions</th>
          </tr>
        </thead>

        <tbody>
          {tasks.length === 0 ? (
  <tr>
    <td colSpan="5" className="py-16">

      <div className="flex flex-col items-center">

        <div className="text-6xl mb-4">
          📋
        </div>

        <h2 className="text-2xl font-bold text-white">
          No Tasks Found
        </h2>

        <p className="text-gray-400 mt-2">
          Click the Add Task button to create your first task.
        </p>

      </div>

    </td>
  </tr>
) : (
            tasks.map((task) => (
              <tr
                key={task.id}
                className="border-t border-gray-800 hover:bg-gray-800"
              >
                <td className="p-4">{task.title}</td>

                <td className="p-4">{task.description}</td>

                <td className="p-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${getStatusStyle(
                      task.status
                    )}`}
                  >
                    {task.status}
                  </span>
                </td>

                <td className="p-4">
                  {new Date(task.created_at).toLocaleDateString()}
                </td>

                <td className="p-4 text-center space-x-2">
                  <button
                    onClick={() => onEdit(task)}
                    className="bg-blue-500 hover:bg-blue-600 px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => handleDeleteClick(task.id)}
                    className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default TaskTable;