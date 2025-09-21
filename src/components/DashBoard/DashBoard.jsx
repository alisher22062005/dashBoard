import Menu from "./Menu/Menu";
import Main from "./Main/Main";
export default function DashBoard() {
  return (
    <>
      <div className="flex min-h-screen gap-[2rem] ">
        <Menu />
        <Main />
      </div>
    </>
  );
}
