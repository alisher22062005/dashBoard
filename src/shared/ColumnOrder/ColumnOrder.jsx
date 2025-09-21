export default function ColumnOrder({ columnName, array, images }) {
  return (
    <>
      <div className="flex flex-col  ">
        <div className="pb-[1rem] w-full  border-gray-300">{columnName}</div>
        <div className="flex flex-col gap-[1.5rem] border-t-[2px] ">
          {columnName == "Total Order"
            ? array.map((item, index) => (
                <div
                  className=" bg-cyan-100 text-cyan-400 font-bold flex justify-center items-center rounded-[0.7rem] h-[2.5rem]"
                  key={index}
                >
                  {item}
                </div>
              ))
            : columnName == "Product Name"
            ? array.map((item, index) => (
                <div
                  className=" h-[2.5rem] flex items-center gap-[0.3rem] "
                  key={index}
                >
                  {images && images[index] && <img src={images[index]}></img>}
                  {item}
                </div>
              ))
            : array.map((item, index) => (
                <div className=" h-[2.5rem] flex items-center " key={index}>
                  {item}
                </div>
              ))}
        </div>
      </div>
    </>
  );
}
