import Input from "./Input";

const EditBox = ({ changeHandler, okHandler, setEditBox }) => {
  return (
    <div className="flex flex-col gap-2 absolute top-8 z-10 border border-[var(--border)] p-4 rounded-xl w-[900px] -right-38 bg-[var(--gray)]">
      <form className="space-y-3" onChange={changeHandler}>
        <div className="flex gap-2">
          <Input
            name="fullName"
            white={true}
            placeholder="Full Name ..."
            label=""
          />
          <Input name="phone" white={true} placeholder="Phone ..." label="" />
          <Input name="email" white={true} placeholder="Email ..." label="" />
          <Input
            name="officePhone"
            white={true}
            placeholder="Office Phone ..."
            label=""
          />
        </div>
        <div className="flex justify-center gap-10">
          <button
            onClick={okHandler}
            className="border border-lime-600 text-lime-600 bg-lime-100 font-bold rounded w-20"
          >
            Ok
          </button>
          <button
            onClick={(e) => {
              (setEditBox(false), e.preventDefault());
            }}
            className="border border-red-600 text-red-600 bg-red-100 font-bold rounded w-20"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditBox;
