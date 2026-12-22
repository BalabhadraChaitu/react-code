import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Patients from './Patients'
import Navbar from './Navbar'
import AddDoctor from './AddDoctor'

export default function App() {
  return (
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path='/' element />
        <Route path='/add-doctor' element={<AddDoctor/>} />
        <Route path='/patients' element={<Patients/>} />
      </Routes>
    </BrowserRouter>
  )
}


// import React,{useName} from 'react'
// import Navbar from './Navbar'
// import DoctorCard from './DoctorCard'
// import AddDoctor from './AddDoctor'
// import Patients from './Patients'
// import Doctors from './Doctors'

// export default function App() {
//   return (
//     <div>
//       <Navbar/>
//       {/* <AddDoctor/> */}
//       {/* Doctors logic */}
//       <Patients/>
//       {/* <Doctors/> */}
//       {/* <DoctorCard name='ram' age='35' gender='male' specialization='heart'/>
//       <DoctorCard name='sam' age='55' gender='male' specialization='kidney'/>
//       <DoctorCard name='ultron' age='15' gender='male' specialization='philosophy'/> */}
//     </div>
//   )
// }
