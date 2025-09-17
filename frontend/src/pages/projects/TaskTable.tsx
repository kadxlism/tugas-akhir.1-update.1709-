import { useState } from "react";
import { Editor } from "@tinymce/tinymce-react";
import { useAppData } from "@/contexts/AppDataContext";
import TinyMCE from "@/components/TinyMCE";

const emptyForm = { title: "", due_date: "", status: "todo", projectId: "", assignedUserId: "" };

const TaskTable = () => {
  const { tasks, setTasks, projects, users } = useAppData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editTask, setEditTask] = useState<any>(null);
  const [form, setForm] = useState<any>(emptyForm);
  const [content, setContent] = useState("");


  const handleAdd = () => {
    setEditTask(null);
    setForm(emptyForm);
    setIsModalOpen(true);
  };

  const handleEdit = (task: any) => {
    setEditTask(task);
    setForm({
      title: task.title,
      due_date: task.due_date,
      status: task.status,
      projectId: task.projectId,
      assignedUserId: task.assignedUserId,
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: number) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editTask) {
      setTasks(
        tasks.map((t) =>
          t.id === editTask.id
            ? { ...t, ...form, projectId: Number(form.projectId), assignedUserId: Number(form.assignedUserId) }
            : t
        )
      );
    } else {
      setTasks([
        ...tasks,
        {
          id: Date.now(),
          ...form,
          projectId: Number(form.projectId),
          assignedUserId: Number(form.assignedUserId),
        },
      ]);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="p-4">
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-bold text-white">Task Table</h2>
        <button onClick={handleAdd} className="bg-blue-500 text-white px-4 py-2 rounded">
          Add Task
        </button>
      </div>

      <table className="min-w-full ">
        <thead>
          <tr className="bg-blue-600 text-white">
            <th className="px-4 py-2">Title</th>
            <th className="px-4 py-2">Due Date</th>
            <th className="px-4 py-2">Status</th>
            <th className="px-4 py-2">Project</th>
            <th className="px-4 py-2">Assigned User</th>
            <th className="px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.map((task) => (
            <tr key={task.id}>
              <td className="border px-4 py-2">{task.title}</td>
              <td className="border px-4 py-2">{task.due_date}</td>
              <td className="border px-4 py-2">{task.status}</td>
              <td className="border px-4 py-2">{projects.find((p) => p.id === task.projectId)?.name || "-"}</td>
              <td className="border px-4 py-2">{users.find((u) => u.id === task.assignedUserId)?.name || "-"}</td>
              <td className="border px-4 py-2">
                <button onClick={() => handleEdit(task)} className="bg-yellow-400 px-2 py-1 rounded mr-2">
                  Edit
                </button>
                <button onClick={() => handleDelete(task.id)} className="bg-red-500 text-white px-2 py-1 rounded">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 p-4 bg-white/10 backdrop-blur-md rounded-xl shadow-lg bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white text-black  p-6 rounded shadow-md w-[600px]">
            <div className="flex justify-between items-center mb-4">
              <button type="button" onClick={() => setIsModalOpen(false)} className="text-blue-700 hover:underline">
                ← Back
              </button>
              <h3 className="text-lg font-bold">{editTask ? "Edit Task" : "Add Task"}</h3>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              {/* TinyMCE Editor */}
              <TinyMCE
              value={form.title}
              onChange={(content) => setForm({ ...form, title: content })}
              />


              <input
                type="date"
                className="border px-2 border-black py-1 w-full text-black"
                value={form.due_date}
                onChange={(e) => setForm({ ...form, due_date: e.target.value })}
                required
              />

              <select
                className="border px-2  border-black text-black py-1 w-full "
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
              >
                <option value="todo">To Do</option>
                <option value="inprogress">In Progress</option>
                <option value="done">Done</option>
              </select>

              <select
                className="border px-2 border-black text-black  py-1 w-full"
                value={form.projectId}
                onChange={(e) => setForm({ ...form, projectId: e.target.value })}
                required
              >
                <option value="">Select Project</option>
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>

              <select
                className="border-black text-black px-2 py-1 w-full"
                value={form.assignedUserId}
                onChange={(e) => setForm({ ...form, assignedUserId: e.target.value })}
                required
              >
                <option value="">Assign User</option>
                {users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name}
                    
                  </option>
                ))}
              </select>

              <div className=" border-black flex justify-end space-x-2">
                <button type="submit" className="bg-green-500 text-white px-4 py-1 rounded">
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskTable;