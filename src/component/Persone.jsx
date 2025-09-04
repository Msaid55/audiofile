
import persone1 from "../assets/persone1.png"

export default function Persone() {
  return (
    <div className='h-[100vh] w-full bg-white flex justify-center items-center'>
        <div className='container'>
            <div className='w-full h-[588px] flex items-center justify-between '>
              <div className='w-[445px] h-[295px] '>
                <span className='text-5xl font-semibold text-black uppercase'>Bringing you the <span className='text-[#D87D4A]'>best</span>  audio gear</span>
                <p className='text-[#838383] text-[15px] mt-[35px]'>Located at the heart of New York City, Audiophile is the premier store for high end headphones, earphones, speakers, and audio accessories. We have a large showroom and luxury demonstration rooms available for you to browse and experience a wide range of our products. Stop by our store to meet some of the fantastic people who make Audiophile the best place to buy your portable audio equipment.</p>
              </div>
              <div className='w-[500px] h-[500]'>
                <img className="grayscale rounded-lg" src={persone1} alt="" />
              </div>
            </div>
        </div>

    </div>
  )
}
