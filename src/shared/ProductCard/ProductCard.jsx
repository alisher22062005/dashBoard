export default function ProductCard({ productName, number, image }) {
  return (
    <>
      <div className="flex gap-[1rem] w-[22%] p-[2%] bg-white rounded-[0.5rem]">
        <div>
          <img src={image}></img>
        </div>
        <div className="flex flex-col">
          <div className="font-bold r1300:text-[1.2rem] r1100:text-[1.1rem]">
            {number}
          </div>
          <div className="r1100:text-[0.7rem] r1300:text-[1.1rem]">
            {productName}
          </div>
        </div>
      </div>
    </>
  );
}
