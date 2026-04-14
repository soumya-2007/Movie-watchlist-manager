// import { useState } from "react";

// export default function MovieItem({ movie, onDelete, onEdit }) {
// const [isEditing, setIsEditing] = useState(false);
// const [newTitle, setNewTitle] = useState(movie.title);

// function handleSave() {
//     onEdit(movie.id, newTitle);
//     setIsEditing(false);
// }

// return (
//     <li>
//     {isEditing ? (
//         <>
//     <input
//         value={newTitle}
//         onChange={(e) => setNewTitle(e.target.value)}
//     />
//     <button onClick={handleSave}>Save</button>
//     </>
//     ) : (
//         <>
//     {movie.title}
//         <button onClick={() => setIsEditing(true)}>Edit</button>    
// </>
//     )}

//     <button onClick={() => onDelete(movie.id)}>Delete</button>
//     </li>
//     );
// }
import { useState, useEffect } from "react";

export default function MovieItem({ movie, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(movie.title);

  // Sync when movie updates
  useEffect(() => {
    setNewTitle(movie.title);
  }, [movie.title]);

  function handleSave() {
    if (newTitle.trim() === "") return;
    onEdit(movie.id, newTitle.trim());
    setIsEditing(false);
  }

  return (
    <li>
      {isEditing ? (
        <>
          <input
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
          <button onClick={handleSave}>Save</button>
        </>
      ) : (
        <>
          {movie.title}
          <button onClick={() => setIsEditing(true)}>Edit</button>
        </>
      )}

      <button onClick={() => onDelete(movie.id)}>Delete</button>
    </li>
  );
}