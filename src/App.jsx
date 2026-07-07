import React, { useState, useEffect } from 'react';
import Form from './components/Form';
import List from './components/List';
import Item from './components/Item';
import './App.css';

function App() {
  const [items, setItems] = useState([]);
  const [itemToEdit, setItemToEdit] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const storedItems =
      JSON.parse(localStorage.getItem('items')) || [];
    setItems(storedItems);
  }, []);

  useEffect(() => {
    localStorage.setItem('items', JSON.stringify(items));
  }, [items]);

  const addOrUpdateItem = (value) => {
    if (itemToEdit) {
      setItems([
    ...items,
    {
      id: Date.now(),
      value,
      completed: false
    }
    ]);
      setItemToEdit(null);
    } else {
      setItems([...items, { id: Date.now(), value, completed: false }]);
    }
  };

const deleteItem = (id) => {

    const confirmDelete = window.confirm(
        "¿Desea eliminar este elemento?"
    );

    if(!confirmDelete) return;

    setItems(items.filter((item)=>item.id !== id));
};

  const editItem = (item) => {
    setItemToEdit(item);
  };

const toggleCompleted = (id) => {
  setItems(
    items.map((item) =>
      item.id === id
        ? { ...item, completed: !item.completed }
        : item
    )
  );
};

const deleteAll = () => {
  if (window.confirm("¿Desea eliminar todos los elementos?")) {
    setItems([]);
  }
};

  return (
    <div className="App container">
      <h1 className="title">CRUD con LocalStorage</h1>
      <p className="counter">
    Total de elementos: {items.length}</p>

      <Form
        addOrUpdateItem={addOrUpdateItem}
        itemToEdit={itemToEdit}
      />

      <input className="input"
        type="text"
        placeholder="Buscar..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <List
        items={items.filter((item) =>
        item.value.toLowerCase().includes(search.toLowerCase())
        )}
        deleteItem={deleteItem}
        editItem={editItem}
        toggleCompleted={toggleCompleted}
      />

      <button className="delete-all-btn"onClick={deleteAll}> Borrar Todo </button>
    </div>
  );
}

export default App;