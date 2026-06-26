import { Search } from "lucide-react";

function Toolbar({
  onAddTask,
  searchTerm,
  setSearchTerm,
  statusFilter,
  setStatusFilter,
  sortOrder,
  setSortOrder,
}) {
  return (
    <div className="mt-8 flex flex-col lg:flex-row gap-4 justify-between">
      <div className="relative flex-1">
        <Search
          className="absolute left-4 top-4 text-gray-400"
          size={20}
        />

        <input
          type="text"
          placeholder="Search by title or description..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-gray-900 border border-gray-800 rounded-xl py-4 pl-12 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-cyan-500"
        />
      </div>

      <select
  value={statusFilter}
  onChange={(e) => setStatusFilter(e.target.value)}
  className="bg-gray-900 border border-gray-800 rounded-xl px-4 text-white"
>
  <option value="All">All</option>
  <option value="Pending">Pending</option>
  <option value="In Progress">In Progress</option>
  <option value="Completed">Completed</option>
</select>

<select
  value={sortOrder}
  onChange={(e) => setSortOrder(e.target.value)}
  className="bg-gray-900 border border-gray-800 rounded-xl px-4 text-white"
>
  <option value="Newest">Newest</option>
  <option value="Oldest">Oldest</option>
</select>

      <button
        onClick={onAddTask}
        className="bg-cyan-500 hover:bg-cyan-600 px-6 rounded-xl font-semibold"
      >
        + Add Task
      </button>
    </div>
  );
}

export default Toolbar;