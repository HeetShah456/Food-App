import React from 'react'

const servicesList = [
    {
        id: 1,
        title: 'Catering',
        des: 'Fresh food for every occasion',
        image: 'https://images.unsplash.com/photo-1555244162-803834f70033?w=500'
    },
    {
        id: 2,
        title: 'Fast Delivery',
        des: 'Quick delivery at your doorstep',
        image: 'https://images.unsplash.com/photo-1526367790999-0150786686a2?w=500'
    },
    {
        id: 3,
        title: 'Online Ordering',
        des: 'Order your favourite meals online',
        image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9mcx7OSj1Xl6mavmyI1gIXmBUoqi4CLb6IkRHtscRlw&s=10'
    },
    {
        id: 4,
        title: 'Coupons',
        des: 'Enjoy exciting offers and discounts',
        image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=500'
    }
]
const OurServices = () => {
  return (
    <div className='section-container my-16'>
      <div className="flex flex-col md:flex-row items-center justify-between gap-12">

                 <div className='md:w-1/2'>
                   <div className="text-left">
                      <p className='text-4xl font-bold text-red'>Our Services</p>
                      <h3 className='title'>Check out our services</h3>
                      <p className="my-5 text-secondary text-2xl leading-[30px]">"I had a great experience in ordering food from here"</p>
                        <button className='btn bg-red text-white px-8 py-3 rounded-full'>Explore</button>
                   </div>
                 </div> 
                 <div className='md:w-1/2'>
                  {/* <img className="rounded-full object-cover"src="https://templates.mediamodifier.com/611575b8ef864ff1e49d0020/food-review-testimonial-template.jpg" alt="" /> */}
                  <div className='grid sm:grid-cols-2 grid-cols-1 gap-8 items-center'>
                     {
                        servicesList.map((services)=>(
                                <div key={services.id} className='shadow-md border border-red rounded-sm py-5 px-5 text-center space-y-2 text-blue cursor-pointer hover:border-indigo-600 transition-all duration-200 hover:border'>
                                    <img src={services.image} alt="" className='mx-auto rounded-full' />
                                    <h5 className='pt-3 font-bold text-lg'>{services.title}</h5>
                                    <p className='text-red'>{services.des}</p>
                                    </div>
                        ))
                     }
                  </div>
                 </div>
             </div>
    </div>
  )
}

export default OurServices
