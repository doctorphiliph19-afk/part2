import { useState, useEffect } from 'react'
import axios from 'axios'
import Name from "./components/Name"

const Filter = ({ filter, handleFilterChange }) => (
  <div>
    filter shown with:
    <input value={filter} onChange={handleFilterChange} />
  </div>
)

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
)

const Person = ({ personsToShow }) => (
  <div>
    {personsToShow.map((person) => (
      <Name key={person.id} person={person} />
    ))}
  </div>
)

const App = () => {
  const [persons, setPersons] = useState([])
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')

  useEffect(() => {
    const hook = () => {
      console.log("Fetching initial data...")
      axios
        .get('http://localhost:3001/persons')
        .then((response) => {
          console.log("Data fetched successfully")
          setPersons(response.data)
        })
        .catch((error) => {
          console.error("Error fetching data:", error)
        })
    }

    hook()
  }, [])

  console.log('render', persons.length, 'persons')


  const addName = (event) => {
    event.preventDefault()

    const nameExists = persons.some(
      (person) => person.name.toLowerCase() === newName.toLowerCase()
    )

    if (nameExists) {
      alert(`${newName} is already added to phonebook`)
      setNewName('')
      setNewNumber('')
      return
    }

    const nameObject = {
      id: persons.length + 1, 
      name: newName,
      number: newNumber
    }

    setPersons(persons.concat(nameObject))
    setNewName('')
    setNewNumber('')
  }

  const handleNameChange = (event) => setNewName(event.target.value)
  const handleNumberChange = (event) => setNewNumber(event.target.value)
  const handleFilterChange = (event) => setFilter(event.target.value)

  const personsToShow = persons.filter((person) =>
    person.name.toLowerCase().includes(filter.toLowerCase())
  )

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
      <Person personsToShow={personsToShow} />
    </div>
  )
}

export default App
