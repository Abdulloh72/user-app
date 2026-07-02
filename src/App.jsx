import { useEffect, useState } from "react";
import axios from "axios";
import User from "./components/User";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setUsers(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  return (
    <div className="min-h-screen bg-slate-100 py-10">
      <div className="max-w-7xl mx-auto px-5">
        <h1 className="text-4xl font-bold text-center mb-10">
          Users List
        </h1>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {users.map((user) => (
            <User
              key={user.id}
              id={user.id}
              name={user.name}
              username={user.username}
              email={user.email}
              phone={user.phone}
              website={user.website}
              company={user.company.name}
              city={user.address.city}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;