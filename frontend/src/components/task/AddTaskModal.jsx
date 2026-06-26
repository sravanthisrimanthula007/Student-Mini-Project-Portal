import { useState } from "react";
import { addTask } from "../../services/taskService";
import { toast } from "react-toastify";
function AddTaskModal({ isOpen, onClose, onTaskAdded }) {
  const [task, setTask] = useState({
    title: "",
    description: "",
    status: "Pending",
  });

  if (!isOpen) return null;

  const handleChange = (e) => {
    setTask({
      ...task,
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
      await addTask(task);

      toast.success("Task Added Successfully");

      setTask({
        title: "",
        description: "",
        status: "Pending",
      });

    
      onClose();
      setTimeout(() => {
  onTaskAdded();
}, 2000);
    } catch (error) {
      console.error(error);
      toast.error("Failed to add task");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center">

      <div className="bg-gray-900 p-6 rounded-xl w-[450px]">

        <h2 className="text-2xl font-bold mb-6">
          Add New Task
        </h2>

        <form onSubmit={handleSubmit}>

          <input
            name="title"
            placeholder="Title"
            value={task.title}
            onChange={handleChange}
            className="w-full p-3 mb-4 bg-gray-800 rounded"
            required
          />

          <textarea
            name="description"
            placeholder="Description"
            value={task.description}
            onChange={handleChange}
            className="w-full p-3 mb-4 bg-gray-800 rounded"
            required
          />

          <select
            name="status"
            value={task.status}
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
              Save
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}

export default AddTaskModal;