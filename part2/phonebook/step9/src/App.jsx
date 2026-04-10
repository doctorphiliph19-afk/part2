import { useState, useEffect } from 'react';
import name from './service/name';

const Name = ({ person, handleDelete }) => (
  <div>
    {person.name} {person.number} 
    <button onClick={() => handleDelete(person.id, person.name)}>delete</button>
  </div>
);

const Filter = ({ filter, handleFilterChange }) => (
  <div>
    filter shown with:
    <input value={filter} onChange={handleFilterChange} />
  </div>
);

const PersonForm = ({ addName, newName, handleNameChange, newNumber, handleNumberChange }) => (
  <form onSubmit={addName}>
    <div>
      name:
      <input value={newName} onChange={handleNameChange} />
    </div>
    <div>
      number:
      <input value={newNumber} onChange={handleNumberChange} />
    </div>
    <div>
      <button type="submit">add</button>
    </div>
  </form>
);

const Person = ({ personsToShow, handleDelete }) => (
  <div>
    {personsToShow.map((person) => (
      <Name key={person.id} person={person} handleDelete={handleDelete} />
    ))}
  </div>
);

const App = () => {
  const [persons, setPersons] = useState([]);
  const [newName, setNewName] = useState('');
  const [newNumber, setNewNumber] = useState('');
  const [filter, setFilter] = useState('');

  useEffect(() => {
    name.getAll()
      .then((initialPerson) => setPersons(initialPerson))
      .catch((error) => console.error("Error fetching data:", error));
  }, []);

  const addName = (event) => {
    event.preventDefault();

    const nameExists = persons.some(
      (person) => person.name.toLowerCase() === newName.toLowerCase()
    );

    if (nameExists) {
      alert(`${newName} is already added to phonebook`);
      setNewName('');
      setNewNumber('');
      return;
    }

    const nameObject = { name: newName, number: newNumber };

    name.create(nameObject)
      .then((returnedPerson) => {
        setPersons(persons.concat(returnedPerson));
        setNewName('');
        setNewNumber('');
      })
      .catch((error) => console.error("Error adding person:", error));
  };

  const handleDelete = (id, nameToDelete) => {
    if (window.confirm(`Delete ${nameToDelete}?`)) {
      
      name.remove(id)
        .then(() => setPersons(persons.filter((p) => p.id !== id)))
        .catch((error) => console.error("Error deleting person:", error));
    }
  };

  const handleNameChange = (event) => setNewName(event.target.value);
  const handleNumberChange = (event) => setNewNumber(event.target.value);
  const handleFilterChange = (event) => setFilter(event.target.value);

  const personsToShow = persons.filter((person) =>
    person.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div>
      <h2>Phonebook</h2>

      <Filter filter={filter} handleFilterChange={handleFilterChange} />

      <h3>Add a new</h3>
      <PersonForm
        addName={addName}
        newName={newName}
        handleNameChange={handleNameChange}
        newNumber={newNumber}
        handleNumberChange={handleNumberChange}
      />

      <h3>Numbers</h3>
      <Person personsToShow={personsToShow} handleDelete={handleDelete} />
    </div>
  );
};

export default App;