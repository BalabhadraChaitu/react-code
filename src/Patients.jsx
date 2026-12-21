import React,{useState,useEffect} from 'react'
import axios from 'axios'

export default function Patients() {
    useEffect(()=>{
        fetchPatients()
    },[])
    const [patients,setPatients]=useState([])
    const [search,setSearch]=useState("")
    function fetchPatients(){
        axios.get("https://doc-back1.onrender.com/patients")
            .then((res)=>{
                console.log(res.data)
                setPatients(res.data)
            })
    }

    const filteredPatients=patients.filter((i)=>{
        return i.name.toLowerCase().match(search.toLowerCase())
    })

    return (
        <div className="container mt-3">
            <div className="row my-3">
                <div className="col cols-12 col-md-6">
                    <input type="text" placeholder='Enter Patient Name' className='form-control' onChange={(e)=>setSearch(e.target.value)} />
                </div>
            </div>
            <div className="row row-cols-1 row-cols-sm-2 row-cols-md-4 g-3">
                {
                    filteredPatients.length==0 ? (
                        <p>No Data</p>
                    ):(
                        filteredPatients.map((i)=>(
                            <div className="col" key={i.id}>
                                <div className="card p-3">
                                    <p>Name:{i.name}</p>
                                    <p>Age:{i.age}</p>
                                    <p>Gender:{i.gender}</p>
                                    <p>Disease:{i.disease}</p>
                                    <p>Alloted Doctor:{i.doctor.name}</p>
                                </div>
                            </div>
                        ))
                    )
                }
            </div>
        </div>
    )
}
