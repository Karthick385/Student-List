import React, {useContext} from "react";
import {StudentContext} from "../context/StudentContext";

function StudentList() {

  const {addFavourite,favourites} = useContext(StudentContext);

  const students = [

    {
      id: 1,
      name: "Karthick",
      roll: "101"
    },

    {
      id: 2,
      name: "Arun",
      roll: "102"
    },

    {
      id: 3,
      name: "Vijay",
      roll: "103"
    },

    {
      id: 4,
      name: "Ashok",
      roll: "104"
    },

    {
      id: 5,
      name: "Kiran",
      roll: "105"
    }
  ];

  return (

    <div className="container">
      <h1>Student List</h1>
      {
        students.map((student) => (

          <div
            className="card"
            key={student.id}
          >
            <h2>{student.name}</h2>
            <p>Roll Number: {student.roll}</p>
            <button
              onClick={() =>
                addFavourite(student)
              }
              disabled={favourites.find((fav) =>fav.id === student.id)
              }
             >
              {
                favourites.find((fav) =>fav.id === student.id)? "Added": "Add to Favourite"
              }
            </button>
          </div>
        ))
      }
    </div>
  );
}

export default StudentList;