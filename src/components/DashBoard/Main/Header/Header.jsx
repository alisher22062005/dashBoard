import date from "../../../../assets/Date.png";
export default function Header() {
  return (
    <>
      <div className="flex w-[90%] p-[3%] pl-[0px] gap-[60%]">
        <div className="flex items-center font-semibold text-[1.2rem]">
          DashBoard
        </div>
        <div>
          <img src={date}></img>
        </div>
      </div>
    </>
  );
}
