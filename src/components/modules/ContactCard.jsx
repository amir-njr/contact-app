// Icons
import { BiSolidEditAlt } from "react-icons/bi";
import { FaTrashCan } from "react-icons/fa6";
import { BiSolidCheckSquare } from "react-icons/bi";
// Modules
import EditBox from "./EditBox";

const ContactCard = ({
  information,
  index,
  deleteAll,
  handler,
  editData,
  setEditData,
  setId,
  okHandler,
  editBox,
  setEditBox,
  colorPhone = "",
  colorFullName = "",
}) => {
  const { fullName, phone, email, officePhone, id } = information;

  // Handlers
  const editHandler = () => {
    setId(id);
    setEditBox(!editBox);
  };

  const changeHandler = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section
      className={`flex items-center ${index % 2 && "bg-[var(--gray)]"} border-b border-gray-300`}
    >
      <span
        className={`${colorFullName[0] && "text-red-400"} basis-2/12 text-center py-1 relative`}
      >
        {fullName}
        <BiSolidCheckSquare
          className={`${deleteAll ? "block" : "hidden"} absolute left-1 bottom-1 text-sky-500 text-xl`}
        />
      </span>
      <span
        className={`${colorPhone[0] && "text-red-400"} basis-2/12 text-center py-1`}
      >
        {phone}
      </span>
      <span className="basis-2/12 text-center py-1">{email ? email : "-"}</span>
      <span className="basis-2/12 text-center py-1">
        {officePhone ? officePhone : "-"}
      </span>

      <span className="basis-2/12 flex justify-center relative">
        <button onClick={editHandler} className="text-sky-500 text-xl">
          <BiSolidEditAlt />
        </button>

        {editBox ? (
          <EditBox
            setEditBox={setEditBox}
            okHandler={okHandler}
            changeHandler={changeHandler}
          />
        ) : null}
      </span>
      <span className="basis-2/12 flex justify-center">
        <button
          onClick={() => handler(id, "Are you sure you want to delete?")}
          className="text-[var(--danger)]"
        >
          <FaTrashCan />
        </button>
      </span>
    </section>
  );
};

export default ContactCard;
