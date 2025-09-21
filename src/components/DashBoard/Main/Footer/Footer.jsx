import { orders } from "../../../../data/orders";
import ColumnOrder from "../../../../shared/ColumnOrder/ColumnOrder";
import { topSelling } from "../../../../data/topSelling";
export default function Footer() {
  return (
    <>
      <div className="flex w-[96%]  p-[3%] pl-[0px] gap-[2rem]">
        <div className="w-[85%]  flex flex-col  border-[1px] rounded-[1rem] bg-white ">
          <div className="text-[1.4rem] p-[3%] font-semibold">
            Recent orders
          </div>
          <div className="w-full flex r1100:text-[0.8rem]  r1300:text-[0.9rem] p-[3%] gap-x-[5%] justify-center">
            {orders.map((item, index) => {
              return (
                <ColumnOrder
                  key={index}
                  columnName={item.columnName}
                  array={item.values}
                  images={item.images}
                ></ColumnOrder>
              );
            })}
          </div>
        </div>

        <div className="flex flex-col  w-[42%] p-[2%] gap-[2.9rem] rounded-[0.7rem] border-[1px] bg-white">
          <div className="flex ">
            <div className="text-[1.3rem] font-semibold">
              Top selling products
            </div>
            <div></div>
          </div>
          {topSelling.map((item, index) => {
            return (
              <div
                key={index}
                className={`flex pb-[2rem] gap-[5%]  ${
                  item.producName == "NIKE Shoes Black Pattern"
                    ? "border-b-[2px] border-[gray-100] "
                    : ""
                }`}
              >
                <img className="w-[30%]" src={item.image}></img>
                <div className="flex flex-col gap-[1rem] justify-center">
                  <div className="w-full  r1100:text-[0.8rem] r1300:text-[1rem] ">
                    {item.producName}
                  </div>
                  <img className="w-[5rem]" src={item.stars}></img>
                  <div className="font-bold">{item.price}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
