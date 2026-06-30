import React from 'react';

function Item({ item, deleteItem, editItem }) {
return (
  <li className="item">
    <span>{item.value}</span>

    <div className="actions">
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