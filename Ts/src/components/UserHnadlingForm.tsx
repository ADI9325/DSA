import { useState } from "react"
import type { User } from "../types/user"



export const UserHandlingForm = () => {
    const [selectedUser, SetSelectedUser] = useState<User| null>(null);

    const selectUser = (): void=>{
        SetSelectedUser({
            id:1,
            name:"aditya",
            email:"aditya@.com",
            isActive:true
        });
    };

  return (
  <>
    <div>UserHandlingForm</div>
    <button onClick={selectUser}>Select User</button>
    <p>Slected User Name:</p>
    {selectedUser &&  <p>{selectedUser.name} </p>}

    </>
  )
}
