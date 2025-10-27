import React from 'react'

const Botttomdiv = () => {
  return (
<div id="bottomdiv" className=" px-[7vw] mt-[20vw] w-full flex justify-between items-start">
          <div id="part1" className="w-1/2 "></div>
          <div id="part2" className="w-[45%] ">
            <h1 className="text-[5vw] tracking-[0.025em] whitespace-nowrap leading-none">Creame pottery <br /> Decorative <br /> Vase </h1>
            <div className="mt-[2vw] w-full flex items-center justify-between">
              <button id="btn" className="overflow-hidden flex justify-center relative py-5 px-10 rounded-full border-2 text-2xl">
                <span  className=' inline-block relative z-20'>Add to Cart</span>
              </button>
              <h2 className="text-7xl">$57</h2>
            </div>
          </div>
        </div>
)
}

export default Botttomdiv