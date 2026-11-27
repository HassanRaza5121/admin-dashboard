import { useState } from "react";
import { Link,Route,Routes } from "react-router";
import HomePage from "./pages/HomePage";
import UsersPage from "./pages/UsersPage";
 function App(){
  const [clicks,setClicks] = useState(0);
  return(
    <div className="mx-auto max-w-3xl p-6">
      <nav className="flex gap-4 border-b border-slate-200 pb-3">
        <Link to="/" className="font-medium text-indigo-600 hover:underline">Home</Link>
        <Link to="/users" className="font-medium text-indigo-600 hover:underline">Users</Link>
      </nav>
      <button
      onClick={()=> setClicks((c)=>c+1)}
      className="mt-4 rounded-lg border border-slate-300 px-3 py-1 text-sm">
        Clicks:{clicks}
      </button>
      <main className="mt-6">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/users" element={<UsersPage />} />
        </Routes>
      </main>
    </div>
  );
 }
export default App;
