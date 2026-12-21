import React, { useState } from 'react'

export default function AddDoctor() {
    const [name,setName]=useState("")
    const [age,setAge]=useState("")
    const [salary,setSalary]=useState("")
    const [gender,setGender]=useState("")
    const [specialization,setSpecialization]=useState("")
    function handleSubmit() {
        console.log(name,age,salary,gender,specialization)
    }
    return (
        <div className="container">
            <div className="col-12 col-md-6 ">
                <div className="mb-3">
                    <label htmlFor="" className='form-label'>Doctor Name</label>
                    <input type="text" className='form-control' placeholder='Enter doctor name' name='name' onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="mb-3">
                    <label htmlFor="" className='form-label'>Age</label>
                    <input type="text" className='form-control' placeholder='Enter doctor age' name='age' onChange={(e) => setAge(e.target.value)} />
                </div>
                <div className="mb-3">
                    <label htmlFor="" className='form-label'>Salary</label>
                    <input type="text" className='form-control' placeholder='Enter salary' name='salary' onChange={(e) => setSalary(e.target.value)} />
                </div>
                <div className="mb-3">
                    <label htmlFor="" className='form-label'>Gender</label>
                    <input type="text" className='form-control' placeholder='Enter gender' name='gender' onChange={(e) => setGender(e.target.value)} />
                </div>
                <div className="mb-3">
                    <label htmlFor="" className='form-label'>Specialization</label>
                    <input type="text" className='form-control' placeholder='Enter specialization' name='specialization' onChange={(e) => setSpecialization(e.target.value)} />
                </div>
                <div className="mb-3">
                    <button className='btn btn-success' onClick={handleSubmit}>Submit</button>
                </div>
            </div>
        </div>
    )
}
