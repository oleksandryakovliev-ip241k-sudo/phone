import { useState } from 'react';
import './App.css';

function App() {
  const [contacts, setContacts] = useState([
    { id: 1, name: 'Іван Іванов', phone: '+380501234567' },
    { id: 2, name: 'Петро Петренко', phone: '+380671234567' }
  ]);
  
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [search, setSearch] = useState('');

  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState('');
  const [editPhone, setEditPhone] = useState('');

  const addContact = (e) => {
    e.preventDefault();
    if (!newName || !newPhone) return;
    
    const newContact = {
      id: Date.now(),
      name: newName,
      phone: newPhone
    };
    
    setContacts([...contacts, newContact]);
    setNewName('');
    setNewPhone('');
  };

  const deleteContact = (id) => {
    setContacts(contacts.filter(contact => contact.id !== id));
  };

  const startEditing = (contact) => {
    setEditingId(contact.id);
    setEditName(contact.name);
    setEditPhone(contact.phone);
  };

  const cancelEditing = () => {
    setEditingId(null);
  };

  const saveEdit = (id) => {
    setContacts(contacts.map(contact => 
      contact.id === id ? { ...contact, name: editName, phone: editPhone } : contact
    ));
    setEditingId(null);
  };

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(search.toLowerCase()) ||
    contact.phone.includes(search)
  );

  return (
    <div className="page-wrapper">
      <div className="app-layout">
        
        {/* --- ВЕРХНІЙ БЛОК (МЕНЮ ТА ДОДАВАННЯ) --- */}
        <div className="panel control-panel">
          <h1>📞 Телефонний довідник</h1>

          <div className="search-box">
            <input
              type="text"
              placeholder="🔍 Пошук контактів..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <form onSubmit={addContact} className="add-form">
            <input
              type="text"
              placeholder="Ім'я та Прізвище"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
            />
            <input
              type="tel"
              placeholder="Номер телефону"
              value={newPhone}
              onChange={(e) => setNewPhone(e.target.value)}
            />
            <button type="submit">Додати контакт</button>
          </form>
        </div>

        {/* --- НИЖНІЙ БЛОК (СПИСОК КОНТАКТІВ) --- */}
        <div className="panel list-panel">
          <h2>Список контактів</h2>
          <ul className="contact-list">
            {filteredContacts.length === 0 ? (
              <p className="empty-text">Контакти не знайдено 😢</p>
            ) : (
              filteredContacts.map(contact => (
                <li key={contact.id} className="contact-item">
                  {editingId === contact.id ? (
                    <div className="edit-mode">
                      <input 
                        value={editName} 
                        onChange={(e) => setEditName(e.target.value)} 
                        className="edit-input"
                      />
                      <input 
                        value={editPhone} 
                        onChange={(e) => setEditPhone(e.target.value)} 
                        className="edit-input"
                      />
                      <div className="action-buttons">
                        <button onClick={() => saveEdit(contact.id)} className="save-btn">Зберегти</button>
                        <button onClick={cancelEditing} className="cancel-btn">Скасувати</button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="contact-info">
                        <strong>{contact.name}</strong>
                        <span>{contact.phone}</span>
                      </div>
                      <div className="action-buttons">
                        <button onClick={() => startEditing(contact)} className="edit-btn">✎</button>
                        <button onClick={() => deleteContact(contact.id)} className="delete-btn">✖</button>
                      </div>
                    </>
                  )}
                </li>
              ))
            )}
          </ul>
        </div>

      </div>
    </div>
  );
}

export default App;