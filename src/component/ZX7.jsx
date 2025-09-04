 
import ZX7I from "../assets/ZX7I.png";
export default function ZX7() {
  return (
    <div className='w-full flex items-center h-[60vh] bg-white justify-center  ' >
        <div className='container'>
            <div className=' flex items-center  justify-center w-full h-[350px]' >
               <div className="h-[350px] relative rounded-lg  overflow-hidden  ">
                  <img className=" object-cover rounded-lg   top-[10px]" src={ZX7I} alt="" />
                  <div className='w-[204px] absolute inset-0 mt-[125px] ml-[155px] h-[118px] '>
                    <p className='h-[38px] mb-[33px] text-3xl text-black'>ZX7 SPEAKER</p>
                    <button className="w-[160px] h-[48px]  flex justify-center  text-black items-center border-2 border-black text-[13px]" > SEE PRODUCT</button>

                </div>
                </div>

                
               
            </div>
        </div>
    </div>
  )
}
