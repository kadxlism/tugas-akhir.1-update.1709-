import React, { useState, useEffect } from "react";
import { useAppData } from "@/contexts/AppDataContext";

type Client = {
  id: number;
  name: string;
  email: string;
};

const LOCAL_KEY = "clients_data";

const defaultClients: Client[] = [
  { id: 1, name: "ajdnaj", email: "adwha@gmail.com" },
  { id: 2, name: "", email: "" },
];

const ClientList = () => {
  const { clients, setClients } = useAppData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editClient, setEditClient] = useState<Client | null>(null);
  const [form, setForm] = useState({ name: "", email: "" });

  // Load clients from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(LOCAL_KEY);
    if (stored) {
      setClients(JSON.parse(stored));
    } else {
      setClients(defaultClients);
      localStorage.setItem(LOCAL_KEY, JSON.stringify(defaultClients));
    }
  }, []);

  // Save clients to localStorage whenever clients change
  useEffect(() => {
    localStorage.setItem(LOCAL_KEY, JSON.stringify(clients));
  }, [clients]);

  const handleAdd = () => {
    setEditClient(null);
    setForm({ name: "", email: "" });
    setIsModalOpen(true);
  };

  const handleEdit = (client: Client) => {
    setEditClient(client);
    setForm({ name: client.name, email: client.email });
    setIsModalOpen(true);
  };

  const handleDelete = (id: number) => {
    setClients((prev) => prev.filter((c) => c.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editClient) {
      setClients((prev) =>
        prev.map((c) =>
          c.id === editClient.id ? { ...c, ...form } : c
        )
      );
    } else {
      const newClient: Client = {
        id: Date.now(),
        name: form.name,
        email: form.email,
      };
      setClients((prev) => [...prev, newClient]);
    }
    setIsModalOpen(false);
  };

  return (
    
      
    <div className="p-6 ">
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-bold">Clients</h2>
        <button
          onClick={handleAdd}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Add Client
        </button>
      </div>
      <table className="w-full border  bg-white">
        <thead>
          <tr>
            <th className="border px-2 border-black text-black py-1">Name</th>
            <th className="border px-2 border-black text-black py-1">Email</th>
            <th className="border px-2 border-black text-black py-1">Actions</th>
          </tr>
        </thead>
        <tbody>
          {clients.map((client) => (
            <tr key={client.id}>
              <td className="border px-2 py-1 border-black text-black">{client.name}</td>
              <td className="border px-2 py-1 border-black text-black">{client.email}</td>
              <td className="border px-2 py-1">
                <button
                  onClick={() => handleEdit(client)}
                  className="bg-yellow-400 px-2 py-1 rounded mr-2"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(client.id)}
                  className=" bg-red-500 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-white/10 backdrop-blur-md rounded-xl shadow-lg  bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white text-black p-6 rounded shadow-md w-80">
            <h3 className="text-lg font-bold mb-2">
              {editClient ? "Edit Client" : "Add Client"}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                placeholder="Name"
                className="border px-2 border-black py-1 w-full text-black "
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
              <input
                type="email"
                placeholder="Email"
                className="border px-2 border-black py-1 w-full text-black"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-3 py-1 rounded border border-black text-black bg-red-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-green-500 text-black px-4 py-1 rounded"
                >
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

export default ClientList;