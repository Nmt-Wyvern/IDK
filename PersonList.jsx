import { useState, useEffect, useRef } from "react";

function AddPerson(){
  const [persons, setPersons] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [role, setRole] = useState("");
  const didMount = useRef(false);

  useEffect(() => {
    const storedPersons = localStorage.getItem("persons");
    if (storedPersons){
      setPersons(JSON.parse(storedPersons));
    }
  }, []);

  useEffect(() => {
    if (didMount.current){
      localStorage.setItem("persons", JSON.stringify(persons));
    } else{
      didMount.current = true;
    }
    // localStorage.setItem("persons", JSON.stringify(persons));
    
  },[persons]);

  function handleAddPerson(){
    const newPerson = {name: name,
                       age: age,
                       role: role

    };
    setPersons(p => [...p, newPerson]);

    console.log(`${name} is saved`)
    setName(""); //To reset
    setAge("");
    setRole("");
  }

  function handleRemovePerson(index){
    setPersons(persons.filter((_, i) => i !== index));
  }

  function handleNameChange(event){
    setName(event.target.value);
  }

  function handleAgeChange(event){
    setAge(event.target.value);
  }

  function handleRoleChange(event){
    setRole(event.target.value);
  }

  return(
    <div>
      <h2>List of People:</h2>
      <ul>
        {persons.map((person, index) => 
                      <li key={index} onClick={() => handleRemovePerson(index)}>
                        {person.name} {person.age} {person.role}
                      </li>)}
      </ul>
      <input type="text" value={name} onChange={handleNameChange} placeholder="Name"></input><br/>
      <input type="number" value={age} onChange={handleAgeChange} placeholder="Age"/><br/>
      <input type="text" value={role} onChange={handleRoleChange} placeholder="Good at?"/><br/>
      <button onClick={handleAddPerson}>Add</button>
    </div>
  );
}

export default AddPerson