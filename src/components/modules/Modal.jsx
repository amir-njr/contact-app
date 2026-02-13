import { AiFillCloseCircle } from "react-icons/ai";

const Modal = ({ setShowModal, handler, message }) => {
  return (
    <div className="absolute z-20 inset-0 bg-black/40 flex justify-center items-center">
      <div className="flex flex-col w-[1000px]">
        <section className="bg-[var(--them)] p-5 rounded-t-xl flex justify-between">
          <button
            onClick={() => setShowModal(false)}
            className="text-[var(--danger)] text-2xl bg-white rounded-full"
          >
            <AiFillCloseCircle />
          </button>
          <h1 className="text-white font-bold">Dialog Box</h1>
        </section>
        <section className="bg-white p-5 space-y-8">
          <p className="text-center">{message}</p>
          <div className="flex justify-center gap-10">
            <button
              onClick={handler}
              className="border border-lime-600 text-lime-600 bg-lime-100 font-bold rounded w-20"
            >
              Ok
            </button>
            <button
              onClick={() => setShowModal(false)}
              className="border border-red-600 text-red-600 bg-red-100 font-bold rounded w-20"
            >
              Cancel
            </button>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Modal;
