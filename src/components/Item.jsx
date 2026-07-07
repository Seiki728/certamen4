import React from 'react';

function Item({ item, deleteItem, editItem, toggleCompleted }) {
return (
  <li className="item">

    <span className={item.completed ? "completed" : ""}>
      {item.value}
    </span>

    <div className="actions">

      <button
        className="complete-btn"
        onClick={() => toggleCompleted(item.id)}
      >
        ✓
      </button>

      <button
        className="edit-btn"
        onClick={() => editItem(item)}
      >
        Editar
      </button>

      <button
        className="delete-btn"
        onClick={() => deleteItem(item.id)}
      >
        Eliminar
      </button>

    </div>

  </li>
);
}

export default Item;