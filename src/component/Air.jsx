 
import airPPP from "../assets/airPPP.png";

export default function Air() {
  return (
    <div className='w-full flex items-center h-[80vh] bg-white justify-center'>
        <div className='container'>
            <div className='items-center  justify-center gap-5 grid grid-cols-2 w-full h-[350px]'>
                <div className='h-full rounded-lg overflow-hidden'>
                    <img className="rounded-2xl " src={airPPP} alt="" />
                </div>
                <div className="h-full rounded-md   bg-[#f1f1f1] ">
                    <div className=" mt-[110px] ml-[110px]">
                        <p className="text-3xl mb-[30px]  text-black font-semibold">YX1 EARPHONES</p>
                        <button className="w-[160px] h-[48px]  flex justify-center  text-black items-center border-2 border-black text-[13px]" > SEE PRODUCT</button>
                    </div> 
                    
                </div>
            </div>
        </div>
    </div>
  )
}
