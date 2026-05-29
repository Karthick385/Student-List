import React from "react";
import {BrowserRouter,Routes,Route,Link} from "react-router-dom";
import StudentList from "./components/StudentsList";
import FavouriteStudents from "./components/FavouriteStudents";
import {StudentProvider} from "./context/StudentContext";

function App() {

  return (

    <StudentProvider>

      <BrowserRouter>

        <div className="navbar">
          <Link to="/">Student List</Link>
          <Link to="/favourites">Favourite Students</Link>
        </div>

        <Routes>
          <Route path="/"element={<StudentList />}/>
          <Route path="/favourites"element={<FavouriteStudents />}/>
        </Routes>

      </BrowserRouter>
    </StudentProvider>
  );
}

export default App;