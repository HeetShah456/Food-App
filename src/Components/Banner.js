
import React from 'react'
const Banner = () => {
  return (
    <div className='section-container bg-gradient-to-r from-green-500 to-purple-500'>

      <div className='py-16 md:py-20 flex flex-col md:flex-row justify-center items-center gap-10'>

        {/* Left Section */}
        <div className="md:w-1/2 space-y-8 px-4">

          <h2 className='text-5xl md:text-6xl lg:text-7xl font-bold leading-tight'>
            Get the tastiest <span className='text-blue'>Food</span> ever
          </h2>

          <p className='text-xl md:text-2xl lg:text-3xl font-semibold leading-relaxed'>
            Where each bite gives you the taste of Indian Spices
          </p>

          <button className="btn bg-red px-10 text-xl font-bold text-white rounded-full">
            Order Now
          </button>

        </div>

        {/* Right Section */}
        <div className="md:w-1/2 flex flex-col items-center px-4">

          {/* Main Image */}
          <img
            src="images/home/banner.gif"
            alt="Delicious food"
            className='rounded-2xl w-full max-w-[480px] h-[280px] md:h-[320px] object-contain'
          />

          {/* Food Cards */}
          <div className='grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-[480px] mt-5'>

            {/* First Food Card */}
            <div className='flex items-center gap-3 p-3 rounded-2xl shadow-lg bg-white min-w-0'>

              <img
                src="images/home/category/img3.png"
                alt="Food item"
                className='rounded-xl w-16 h-16 object-cover shrink-0'
              />

              <div className='min-w-0'>
                <h5 className='font-bold text-base'>xyz meal</h5>

                <div className="rating rating-sm">
                  <input type="radio" name="rating-1" className="mask mask-star-2 bg-orange-400" aria-label="1 star" />
                  <input type="radio" name="rating-1" className="mask mask-star-2 bg-orange-400" aria-label="2 star" defaultChecked />
                  <input type="radio" name="rating-1" className="mask mask-star-2 bg-orange-400" aria-label="3 star" />
                  <input type="radio" name="rating-1" className="mask mask-star-2 bg-orange-400" aria-label="4 star" />
                  <input type="radio" name="rating-1" className="mask mask-star-2 bg-orange-400" aria-label="5 star" />
                </div>

                <p className='text-red font-bold'>$79.00</p>
              </div>

            </div>

            {/* Second Food Card */}
            <div className='flex items-center gap-3 p-3 rounded-2xl shadow-lg bg-white min-w-0'>

              <img
                src="images/home/category/img2.png"
                alt="Food item"
                className='rounded-xl w-16 h-16 object-cover shrink-0'
              />

              <div className='min-w-0'>
                <h5 className='font-bold text-base'>xyz meal</h5>

                <div className="rating rating-sm">
                  <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="1 star" />
                  <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="2 star" defaultChecked />
                  <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="3 star" />
                  <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="4 star" />
                  <input type="radio" name="rating-2" className="mask mask-star-2 bg-orange-400" aria-label="5 star" />
                </div>

                <p className='text-red font-bold'>$79.00</p>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  )
}

export default Banner
