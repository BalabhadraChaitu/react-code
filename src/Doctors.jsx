import React, { useState, useEffect } from 'react'
import axios from 'axios'

export default function Doctors() {
    useEffect(() => {
        fetchDoctors()
    }, [])
    const [doctors, setDoctors] = useState([])
    function fetchDoctors() {
        axios.get("https://doc-back1.onrender.com/doctors")
            .then((res) => {
                console.log(res.data)
                setDoctors(res.data)
            })
    }
    return (
        <div>
            <h1>Doctors Data</h1>
            {doctors.map((v,i)=>
                <div key={i}>
                    <p>{v.name},{v.salary},{v.specialization}</p>
                </div>
            )}
        </div>
    )
}
