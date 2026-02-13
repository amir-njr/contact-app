import { FaCheckCircle } from "react-icons/fa";
import { AiFillCloseCircle } from "react-icons/ai";

const Guide = ({ setGuide }) => {
  return (
    <div className="fixed left-5 top-45 border border-[var(--border)] rounded-xl space-y-5 w-60 overflow-hidden">
      <div className="bg-[var(--gray)] p-2">
        <button
          onClick={() => setGuide(false)}
          className="text-[var(--danger)] text-2xl bg-white rounded-full"
        >
          <AiFillCloseCircle />
        </button>
      </div>

      <div className="py-4 px-2 space-y-7">
        <div className="flex items-center gap-2">
          <FaCheckCircle className="text-lime-500" />
          <p className="text-sm">name min 4 char max 15 char</p>
        </div>
        <div className="flex items-center gap-2">
          <FaCheckCircle className="text-lime-500" />
          <p className="text-sm">mobile 11 digits</p>
        </div>
      </div>
    </div>
  );
};

export default Guide;
