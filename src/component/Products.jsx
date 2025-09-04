import head from "../assets/head.png";
import Speaker1 from "../assets/Speaker1.png";
import airphone from "../assets/airphone.png"
import { IoIosArrowForward } from "react-icons/io";
export default function Products() {
  return (
    <div className="bg-white w-full h-[60vh] flex items-center justify-center" >
        <div className="container">
            <div className="w-full  h-full flex items-end justify-between" >
                <div className="h-[284px] flex items-end w-[350px] ">
                    <div className="w-full rounded-md relative h-[204px] bg-[#F1F1F1]"> 
                        <img className="w-[122.95px] absolute left-[113.68px] -top-[72.5px] h-[160px]" src={head} alt="" />
                        <p className="text-black font-semiboldold mt-[102px]  text-[18px] ml-[118px] ">HEADPHONES</p>
                        
                        <p className="text-[#6e6868] flex items-center ml-[145px] mt-[20px]">SHOPE <IoIosArrowForward className="w-[10px] ml-[10px]  h-[20px] text-[#D87D4A]" /></p>
                       
                    </div>
                </div>
                <div className="flex items-end h-[276px] w-[350px]">
                    <div className="w-full rounded-md relative h-[204px] bg-[#F1F1F1]">
                        <img className="w-[121.49px] absolute left-[113.68px] -top-[72.5px] h-[146px]" src={Speaker1} alt="" />
                        <p className="text-black font-semiboldold mt-[102px]  text-[18px] ml-[130px]">SPEAKERS</p>
                        
                        <p className="text-[#6e6868] flex items-center ml-[148px] mt-[20px] ">SHOPE <IoIosArrowForward className="w-[10px] ml-[10px]  h-[20px] text-[#D87D4A]" /></p>
                        
                    </div>
                </div>
                <div className="flex items-end h-[263px] w-[350px]">
                    <div className="w-full rounded-md relative h-[204px] bg-[#F1F1F1]">
                        <img className="w-[125px] absolute left-[112px] -top-[72.5px] h-[126px]" src={airphone} alt="" />
                        <p className="text-black font-semiboldold mt-[102px] text-[18px] ml-[130px]">AIRPHONES</p>
                        
                        <p className="text-[#6e6868] flex items-center  ml-[155px] mt-[20px] ">SHOPE <IoIosArrowForward className="w-[10px] ml-[10px]  h-[20px] text-[#D87D4A]" /></p>
                        
                    </div>
                </div>
            </div>
        </div>
        
    </div>
  )
}
