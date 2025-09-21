import Header from "./Header/Header";
import Products from "./Products/Products";
import report from "../../../assets/Reports.png";
import pieChar from "../../../assets/Analytics (1).png";
import Footer from "./Footer/Footer";

export default function Main() {
  return (
    <>
      <div className="flex flex-col w-[95%] bg-gray-100 pl-[2%] ">
        <Header />
        <div className="flex gap-[1rem]  ">
          <Products />
        </div>
        <div className="flex w-[90%] pt-[3%] gap-[3%] ">
          <img className="w-[65%]" src={report}></img>
          <img className="w-[35%]" src={pieChar}></img>
        </div>
        <Footer />
      </div>
    </>
  );
}
