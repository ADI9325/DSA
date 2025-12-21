import { useEffect, useState } from "react";
import type { User } from "./types/user";
import UserList from "./components/UserList";
import { UserHandlingForm } from "./components/UserHnadlingForm";

function App() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    const fetchUsers = async (): Promise<void> => {
      const res = await fetch("/users.json");
      const data = (await res.json()) as User[];
      setUsers(data);
    };

    fetchUsers();
  }, []);

  const handleStatus = (id: number): void => {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === id
          ? { ...user, isActive: !user.isActive }
          : user
      )
    );
  };

  return (
    <>
      <h1>Users</h1>
      <UserList users={users} onToggleStatus={handleStatus} />
      <UserHandlingForm/>
    </>
  );
}

export default App;
