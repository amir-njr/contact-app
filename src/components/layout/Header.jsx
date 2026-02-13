// Icons
import { IoMdHelp } from "react-icons/io";

const Header = ({ setGuide }) => {
  return (
    <header className="flex items-end mt-20">
      <button
        onClick={() => setGuide(true)}
        className="basis-1/12 text-2xl text-[var(--them)]"
      >
        <IoMdHelp className="bg-[var(--gray)] rounded-full p-1 box-content" />
      </button>
      <div className="basis-10/12 flex flex-col items-center">
        <h1 className="text-2xl font-bold text-[var(--them)]">Contact App</h1>
        <div className="flex items-center gap-2">
          <span className="text-[var(--them)] bg-[var(--light_them)] px-2 py-1 rounded-xl">
            BootCamp
          </span>
          | <span>Contact App Project</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
