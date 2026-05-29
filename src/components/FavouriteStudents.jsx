import React, {useContext} from "react";
import {StudentContext} from "../context/StudentContext";

function FavouriteStudents() {

  const {favourites,removeFavourite} = useContext(StudentContext);

  return (

    <div className="container">
      <h1>Favourite Students</h1>
      {
        favourites.length === 0 ? (<h2>No favourite students added yet</h2>):(favourites.map((student) => (
            <div className="card"key={student.id}>

              <h2>{student.name}</h2>
              <p>Roll Number:{student.roll}</p>
              <button onClick={() =>removeFavourite(student.id)}>Remove</button>

            </div>
          ))
        )
      }

    </div>
  );
}

export default FavouriteStudents;