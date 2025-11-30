import React, { useState } from 'react'
import axios from 'axios'
import {useNavigate} from 'react-router-dom'
function Reg() {
    const [FirstName, setName] = useState("")
    const [Age, setAge] = useState("")
    const [City, setCity] = useState("")

    const navigate = useNavigate()

    const handlesubmit = async (e) => {
        e.preventDefault()

        const sdata = { FirstName, Age, City }

        await axios.post("http://localhost:3004/register", sdata).then(() => {
            console.log("user registered successfully")
        }).catch((err) => {
            console.log("unable to create new user")
        })

    }

    return (
        <>
            <h2>Details</h2>
           
                <form onSubmit={handlesubmit} >
                    <label>First Name:</label>
                    <input type="text" name="FirstName" value={FirstName} onChange={(e) => setName(e.target.value) } /><br /><br />
                    <label>Age:</label>
                    <input type="number" name="Age" value={Age} onChange={(e) => setAge(e.target.value) } /><br /><br />
                    <label>City: </label>
                    <input type="text" name="City" value={City} onChange={(e) =>  setCity(e.target.value) } /><br /><br />
                    <input type="submit" value="Add "/>
                </form>
                <button onClick={()=>navigate("/list")}>List Details</button>

  


        </>
    )
}

export default Reg