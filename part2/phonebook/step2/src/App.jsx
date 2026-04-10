import { useState } from 'react'
import Name from "./components/Name"

const App = (props) => {
  const [persons, setPersons] = useState(props.persons)
  const [newName, setNewName] = useState('')

  const addname = (event) => {
    event.preventDefault()

    const nameExists = persons.some(
      (person) => person.name === newName
    )

    if (nameExists) {
      alert(`${newName} is already added to phonebook`);
      setNewName('')
      return
    }

    const nameobject = {
      id: persons.length + 1,
      name: newName
    }

    setPersons(persons.concat(nameobject))
    setNewName('')
  }

  const handlenamechange = (event) => {
    setNewName(event.target.value)
  }

  return (
    <div>
      <h2>Phonebook</h2>

      <form onSubmit={addname}>
        <div>
          name:
          <input
            value={newName}
            onChange={handlenamechange}
          />
        </div>

        <div>
          <button type="submit">add</button>
        </div>
      </form>

      <h2>Numbers</h2>

      {persons.map((person) => (
        <Name key={person.id} person={person} />
      ))}
    </div>
  )
}

export default App