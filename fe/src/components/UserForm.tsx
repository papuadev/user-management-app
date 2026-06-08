import { useEffect, useState } from "react";
import type { User } from "../types/user.type";

type Props = {
  initialData?: User | null;
  onSubmit: (data: { name: string; email: string }) => Promise<void>;
};

function UserForm({ initialData, onSubmit }: Props) {
  const [name, setName] = useState(initialData?.name || "");
  const [email, setEmail] = useState(initialData?.email || "");

  useEffect(() => {
    setName(initialData?.name || "");
    setEmail(initialData?.email || "");
  }, [initialData]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    await onSubmit({
      name,
      email,
    });

    setName("");
    setEmail("");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 mb-6">
      <input
        type="text"
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full border p-2 rounded"
      />

      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full border p-2 rounded"
      />

      <button type="submit" className="px-4 py-2 border rounded">
        Submit
      </button>
    </form>
  );
}

export default UserForm;
