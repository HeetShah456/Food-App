import React from 'react'
import {Link} from "react-router-dom"
import { FaGoogle } from "react-icons/fa";
import { FaMicrosoft } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { useForm } from "react-hook-form"
import Modal from "./Modal.jsx"

const Signup = () => {
     const {
        register,
        handleSubmit,
        formState: { errors },
      } = useForm({
        defaultValues: { email: "" },
      })
    
      const onSubmit = (data) => console.log(data)
  return (
    
    <div className="max-w-md bg-white shadow w-full mx-auto  justify-center mt-20 ">
        <div className="modal-action flex flex-col justify-center -mt-4 bg-white  border border-black border-3 ">
          <Link
     to="/"
    className="btn btn-sm btn-circle absolute right-2 top-2"
  >
    ✕
  </Link>
          <div className="card-body ">
            <form onSubmit={handleSubmit(onSubmit)}>
              <h1 className='text-lg text-center font-bold'>Please Signup</h1>
              <label className="label font-bold">Email</label>
              <input type="email" {...register("email", { required: "Email is required" })} className="input border border-black border-1" placeholder="Email" />
              <label className="label font-bold">Password</label>
              <input type="password" {...register("password", { required: " is required" })} className="input border border-black border-1" placeholder="Password" />
              <div><a className="link link-hover">Forgot password?</a></div>
              <input type="submit" value="Signup" className="btn btn-neutral mt-6 text-center text-4px w-full"/>
    
            </form>
             Already have an account?<button onClick={()=>document.getElementById('my_modal_5').showModal()} className='underline text-white bg-black font-bold btn  rounded-1xl px-6 flex items-center gap-2'>Login</button>
            
           
            <div className='flex flex-row justify-center gap-5'>
               <button className="btn btn-4px btn-circle btn-ghost border border-black hover:text-white border-2">
     <FaGoogle />
                </button>
               <button className="btn btn-4px btn-circle btn-ghost border border-black hover:text-white  border-2">
    <FaMicrosoft />
                </button>
               <button className="btn btn-4px btn-circle btn-ghost border border-black hover:text-white  border-2">
      <FaFacebook />
                </button>
            </div>
            
           
          </div>
           
        </div>
        <Modal/>
      </div>
   
  )
}

export default Signup
