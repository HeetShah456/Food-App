import React from 'react'
import {Link} from "react-router-dom"
import { FaGoogle } from "react-icons/fa";
import { FaMicrosoft } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { useForm } from "react-hook-form"

const Modal = () => {
    const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { email: "" },
  })

  const onSubmit = (data) => console.log(data)
   
  return (
   <dialog id="my_modal_5" className="modal modal-middle sm:modal-middle">
  <div className="modal-box">
    <div className="modal-action flex flex-col justify-center -mt-4 bg-white">
      <div className="card-body ">
        <form onSubmit={handleSubmit(onSubmit)}>
          <h1 className='text-lg text-center font-bold'>Please Login</h1>
          <label className="label font-bold">Email</label>
          <input type="email" {...register("email", { required: "Email is required" })} className="input border border-black border-1" placeholder="Email" />
          <label className="label font-bold">Password</label>
          <input type="password" {...register("password", { required: " is required" })} className="input border border-black border-1" placeholder="Password" />
          <div><a className="link link-hover">Forgot password?</a></div>
          <input type="submit" value="Login" className="btn btn-neutral mt-6 text-center text-4px w-full"/>
        </form>
        <p className='my-2'>
  Don't have an account?
  <Link
    to="/signup"
    onClick={() => document.getElementById('my_modal_5')?.close()}
    className='underline text-red font-bold'
  >
    SignUp
  </Link>
</p>
        <button htmlFor="my_modal_5" onClick={()=>document.getElementById("my_modal_5").close()} className='btn btn-sm btn-circle btn-ghost absolute right-2 top-2'>X</button>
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
  </div>
       </dialog>
  )
}

export default Modal
