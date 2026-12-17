
import React from 'react'

const categoriesItem = [
    { id: 1, title: "Breakfast", desc: "23 dishes", image: "https://a.storyblok.com/f/228091/5515x3681/8a4d1822c3/snidane.png/m/1200x1200/filters%3Afocal%28%29%3Aformat%28png%29" },
    { id: 2, title: "Lunch", desc: "23 dishes", image: "https://media.getmood.io/warehouse/dynamic/654993.jpg" },
    { id: 3, title: "Snacks", desc: "23 dishes", image: "https://media-assets.swiggy.com/swiggy/image/upload/f_auto%2Cq_auto%2Cfl_lossy/RX_THUMBNAIL/IMAGES/VENDOR/2026/2/15/56203f36-f3b3-4b01-9cbb-9d675b29265b_1328403.jpg" },
    { id: 4, title: "Dinner", desc: "23 dishes", image: "https://b.zmtcdn.com/data/pictures/chains/3/19595853/9569dcd54b9aeaa2a433cc731b1f373c.jpg" },
    { id: 5, title: "Check All", desc: "All dishes", image: "https://popmenucloud.com/cdn-cgi/image/width%3D1920%2Cheight%3D1920%2Cformat%3Dauto%2Cfit%3Dscale-down/hqrzydbt/ecb03616-c94f-4cde-9abd-5f83bb4c958a.jpg" }
];

const Categories = () => {
    return (
        <div className="section-container py-8 bg-white">

            {/* Heading */}
            <div className='text-center'>
                <p className="subtitle">Customer Favourites</p>
                <h2 className='title'>Popular Categories</h2>
            </div>

            {/* Category Cards */}
            <div className='flex flex-wrap justify-center items-center gap-12 mt-12'>
                {
                    categoriesItem.map((items) => (
                        <div key={items.id} className='flex flex-col items-center text-center shadow-lg rounded-md bg-white py-6 px-5 w-70 mx-auto text-center cursor-pointer hover:-translate-y-10 duration-300 transition-all'>

                            <img
                                src={items.image}
                                alt={items.title}
                                className='bg-[#C1F1C6] p-3 rounded-full w-32 h-32 object-cover shadow-md hover:scale-110 transition duration-300'
                            />

                            <div className='mt-5 space-y-1'>
                                <h5 className='text-lg font-bold'>{items.title}</h5>
                                <p className='text-black-500 font-bold'>{items.desc}</p>
                            </div>

                        </div>
                    ))
                }
            </div>

        </div>
    )
}

export default Categories
