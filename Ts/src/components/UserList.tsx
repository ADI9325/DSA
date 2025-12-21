import type { User } from "../types/user";


interface UserListProps {
  users: User[];
  onToggleStatus: (id: number) => void;
}

function UserList({ users, onToggleStatus }: UserListProps) {
  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>
          <button onClick={() => onToggleStatus(user.id)}>
            {user.name}
          </button>
          {" - "}
          {user.isActive ? "Active" : "Inactive"}
        </li>
      ))}
    </ul>
  );
}

export default UserList;
