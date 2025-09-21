import { menu } from "../../../data/menu";
import img from "../../../assets/Illustration.png";
import logOut from "../../../assets/Log Out.png";
import logCompany from "../../../assets/Logo and company.png";
import { useState } from "react";
import minImage from "../../../assets/Analytics (2).png";
import MinlogCompany from "../../../assets/Logo and company (1).png";
import logOutOff from "../../../assets/Log Out (1).png";
import dash2 from "../../../assets/Dashboard (2).png";
export default function Menu() {
  const [clicked, setClicked] = useState(false);

  return (
    <>
      <div
        className={`flex flex-col w-[20%] min-h-screen bg-red-300 pt-[1%] pl-[1%] bg-white   justify-between  ${
          clicked
            ? "w-[10%]  flex jistify-center items-center rounded-[0.7rem]"
            : ""
        } `}
      >
        <div
          className={`flex flex-col  w-[95%] h-[70%] items-center   ${
            clicked ? "w-[60%]" : ""
          }`}
        >
          <div
            // onClick={() => setClicked(!clicked)}
            className={`flex justify-center items-center p-[13%] `}
          >
            {clicked && <img src={MinlogCompany}></img>}
            {!clicked && <img src={logCompany}></img>}
          </div>
          <div className="flex flex-col gap-[1.5rem] w-full ">
            {menu.map((item, index) => (
              <div
                key={index}
                onClick={index == 0 ? () => setClicked(!clicked) : undefined}
                className="flex justify-center w-full hover:bg-gray-100 rounded-[0.5rem]"
              >
                <div
                  className={`w-[10rem] ${
                    clicked ? "flex justify-center" : ""
                  } `}
                >
                  {clicked && index > 0 && <img src={minImage}></img>}
                  {clicked && index == 0 && <img src={dash2}></img>}
                  {!clicked && <img src={item.name}></img>}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          className={`flex flex-col mb-[20%]  bg-white  gap-[2rem] w-full justify-center items-center pb-[3%]   ${
            clicked ? "pt-[0] rounded-[0.7rem]" : ""
          }`}
        >
          {!clicked && (
            <>
              <div className="w-[80%]">
                <img src={img} alt="" />
              </div>
              <div className="w-[80%] hover:bg-gray-100">
                <img src={logOut} alt="" />
              </div>
            </>
          )}
          {clicked && (
            <>
              <div className="w-[80%] flex justify-center hover:bg-gray-100 rounded-[0.5rem]">
                <img src={logOutOff} alt="" />
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}
