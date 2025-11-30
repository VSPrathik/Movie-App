import React from 'react'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
export default function List() {
    const navigate = useNavigate()
    const [details, setDetails] = useState([])
    useEffect(() => {
        axios.get("http://localhost:3004/list").then((res) => setDetails(res.data))
    }, [])
    return (
        <div>
            <h1>Person Details</h1>
            <table border="1" align="center">
                <thead>
                    <tr>
                    <td>Name</td>
                    <td>Age</td>
                    <td>City</td>
                    </tr>
                </thead>
                <tbody>
                    {details.map((p,i)=>(
                           <tr key={i}>
                            <td>{p.FirstName}</td>
                            <td>{p.Age}</td>
                            <td>{p.City}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <button onClick={() => navigate("/")}>Add Details</button>
        </div>
    )
}
