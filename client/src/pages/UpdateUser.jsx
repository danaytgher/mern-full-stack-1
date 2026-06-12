import React, { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useState} from 'react'
import axios from 'axios'

export const UpdateUser = () => {
        const {id} = useParams()
        const [name, setName] = useState()
        const [email, setEmail] = useState()
        const [age, setAge] = useState()
        const navigate = useNavigate()

        useEffect(() => {
           axios.get(`http://localhost:3000/getUser/${id}`)
            .then(result => {
            setName(result.data.name)
            setEmail(result.data.email)
            setAge(result.data.age)
            })
            .catch(err => console.log(err))
        },[])


        const handleUpdate = (e) => {
            e.preventDefault();
             axios.put("http://localhost:3000/updateUser/"+id, {name, email, age})
            .then(result =>{ console.log(result)
                 navigate('/')
            }
         )

           .catch(err => console.log(err))
          }
  return (
    <div className='d-flex vh-100 bg-primary justify-content-center align-items-center'>
        <div className="w-50 bg-white roounded p-3">
            <form onSubmit={handleUpdate}>
                <h2>Update Users</h2>
                <div className="mb-2">
                    <label htmlFor=''>Name</label>
                    <input type="text" placeholder='enter name' className='form-control' value={name} onChange={(e) => setName(e.target.value)} />
                </div>
                <div className="mb-2">
                    <label htmlFor=''>Email</label>
                    <input type='email' placeholder='enter email' className='form-control' value={email} onChange={(e) => setEmail(e.target.value)}/>
                </div>
                <div className="mb-2">
                    <label htmlFor=''>Age</label>
                    <input type='number' placeholder='enter age' className='form-control' value={age}  onChange={(e) => setAge(e.target.value)}/>
                  </div>
                  <button className='btn btn-success'>Update</button>
            </form>
        </div>

    </div>
  )
}
