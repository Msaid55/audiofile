
import speaker from "../assets/speaker.png";
export default function SpeakerSec() {
  return (
    <div className='w-full h-[90vh] flex items-center justify-center  bg-white'>
        <div className='container'>
            <div className='w-full h-[560px] rounded-md flex justify-center gap-[150px] items-center  bg-[#D87D4A]'>
                
                <div className="">
                    <img className="w-[410.23px] rounded-lg h-[493px] mt-[67px]" src={speaker} alt="" />
                </div>
                <div className=" w-[349px] h-[303px]">
                    <p className="mb-[25px]  text-6xl">ZX9 SPEAKER</p>
                    <p className="text-[#F5ded2] mb-[60px] text-[15px]">Upgrade to premium speakers that are phenomenally built to deliver truly remarkable sound.</p>
                    <button className="w-[160px] h-[48px] bg-black flex justify-center items-center text-[13px]" > SEE PRODUCT</button>
                </div>
            </div>
        </div>
    </div>
  )
}
