import React from 'react'
import { FaStar } from "react-icons/fa";
const Testimonials = () => {
  return (
    <div className='section-conatainer'>
       <div className="flex flex-col md:flex-row items-center justify-between gap-12">
           <div className='md:w-1/2'>
            <img className="rounded-full object-cover"src="https://templates.mediamodifier.com/611575b8ef864ff1e49d0020/food-review-testimonial-template.jpg" alt="" />
           </div>
           <div className='md:w-1/2'>
             <div className="text-left">
                <p className='text-4xl font-bold text-red'>Testimonials</p>
                <h3 className='title'>Know what our customers think</h3>
                <backquote className="my-5 text-secondary leading-[30px]">"The customer service is best provided here"</backquote>
              <div className="flex items-center gap-4 flex-wrap">
              <div className='space-y-2'>
            <h5 className='font-bold text-lg text-red'>Customer Feedback</h5>
            <div className='flex flex-row gap-1'>
                {Array(4).fill().map((_, index) => (
    <FaStar key={index} className="text-yellow-400" />
))}
            </div>
             <span className='text-lg font-bold'>4</span><span className='text-[#807E7E]'> (10.2k reviews)</span>
           </div>
           </div>
             </div>
           </div> 
       </div>
    </div>
  )
}

export default Testimonials
