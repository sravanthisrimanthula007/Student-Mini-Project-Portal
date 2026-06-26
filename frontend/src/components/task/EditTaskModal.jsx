import { useEffect, useState } from "react";
import { updateTask } from "../../services/taskService";
import { toast } from "react-toastify";

function EditTaskModal({ isOpen, onClose, task, onTaskUpdated }) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "Pending",
  });

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title,
        description: task.description,
        status: task.status,
      });
    }
  }, [task]);

  if (!isOpen || !task) return null;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
        if (!task.title.trim()) {
  toast.error("Title cannot be empty");
  return;
}

if (!task.description.trim()) {
  toast.error("Description cannot be empty");
  return;
}
      await updateTask(task.id, formData);

      toast.success("Task updated successfully");

      onTaskUpdated();
      onClose();
    } catch (error) {
      console.error(error);
      toast.error("Failed to update task");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center">
      <div className="bg-gray-900 p-6 rounded-xl w-[450px]">
        <h2 className="text-2xl font-bold mb-6">
          Edit Task
        </h2>

        <form onSubmit={handleSubmit}>
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="w-full p-3 mb-4 bg-gray-800 rounded"
            required
          />

          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full p-3 mb-4 bg-gray-800 rounded"
            required
          />

          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full p-3 mb-6 bg-gray-800 rounded"
          >
            <option>Pending</option>
            <option>In Progress</option>
            <option>Completed</option>
          </select>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-700 px-4 py-2 rounded"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-cyan-500 px-4 py-2 rounded"
            >
              Update
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditTaskModal;