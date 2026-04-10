import { useState } from 'react'
import Name from "./components/Name"

const Filter = ({filter, handleFilterChange}) => {
  return(
  <div>
        filter shown with:
        <input value={filter} onChange={handleFilterChange} />
      </div>

  )
}

const PersonForm = ({addName, 
  newName,
  handleNameChange,
   newNumber,
   handleNumberChange }) =>{
  return(
    <div>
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
    </div>
  )
}

const Person =({personsToShow}) =>{
  return(
    <div>
   {personsToShow.map((person) => (
        <Name key={person.id} person={person} />
      ))}
    </div>
  )
}

const App = (props) => {
  const [persons, setPersons] = useState(props.persons)   
  const [newName, setNewName] = useState('')
  const [newNumber, setNewNumber] = useState('')
  const [filter, setFilter] = useState('')

  const addName = (event) => {
    event.preventDefault()
    console.log( newName, newNumber)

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
      id: Date.now().toString(),
      name: newName,
      number: newNumber
    }

    console.log(nameObject)

    setPersons(persons.concat(nameObject))
    setNewName('')
    setNewNumber('')
  }

  const handleNameChange = (event) => {
    console.log( event.target.value)
    setNewName(event.target.value)
  }

  const handleNumberChange = (event) => {
    console.log(event.target.value)
    setNewNumber(event.target.value)
  }

  const handleFilterChange = (event) => {
    console.log(event.target.value)
    setFilter(event.target.value)
  }

  const personsToShow = persons.filter((person) =>
    person.name.toLowerCase().includes(filter.toLowerCase())
  )

  console.log( personsToShow)

  return (
    <div>
      <h2>Phonebook</h2>

      <Filter filter={filter} handleFilterChange ={handleFilterChange} />
      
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
