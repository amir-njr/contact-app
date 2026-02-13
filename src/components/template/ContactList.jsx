// Hook
import { useEffect, useState } from "react";
// Modules
import ContactCard from "../modules/ContactCard";
import Modal from "../modules/Modal";
// Icons
import { TbListCheck } from "react-icons/tb";
import { FaTrashCan } from "react-icons/fa6";

const ContactList = ({ data, setData }) => {
  // States
  const [operation, setOperation] = useState("");
  const [message, setMessage] = useState("");
  const [query, setQuery] = useState("");
  const [searchedData, setSearchedData] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [deleteAll, setDeleteAll] = useState(false);
  const [id, setId] = useState(false);
  const [editBox, setEditBox] = useState(false);
  const [editData, setEditData] = useState({
    fullName: "",
    phone: "",
    email: "",
    officePhone: "",
  });

  const { fullName, phone, email, officePhone } = editData;

  // Handlers
  const modalHandler = (process, message) => {
    if (typeof process === "number") setId(process);
    setShowModal(true);
    setOperation(process);
    setMessage(message);
  };

  // ==================================
  const deleteAllHandler = () => {
    setData([]);
  };

  // ==================================

  const deleteHandler = () => {
    const removedArray = data.filter((contact) => contact.id !== id);
    setData(removedArray);
  };

  // ==================================

  const confirmHandler = () => {
    setShowModal(false);
    if (operation === "delete-all") {
      deleteAllHandler();
    } else {
      deleteHandler();
    }
  };

  // ==================================
  useEffect(() => {
    if (query)
      setSearchedData(
        data.filter(
          (item) =>
            item.fullName.includes(query.toLowerCase()) ||
            item.phone.includes(query),
        ),
      );
    else {
      setSearchedData([]);
      setData(data);
    }
  }, [query]);

  // ==================================

  const okHandler = (e) => {
    e.preventDefault();
    const editItem = data.filter((item) => item.id === id);
    if (!fullName.trim() || !phone.trim()) return;
    editItem.map((item) => {
      item.fullName = fullName;
      item.phone = phone;
      item.email = email;
      item.officePhone = officePhone;
    });
    setData((prev) => [...prev, editItem]);
    console.log(data, "data");
    setEditBox(false);
  };

  return (
    <div className="space-y-4">
      <section className="flex justify-between items-center">
        {/* ===== TITLE SECTION ===== */}
        <h1 className="text-2xl font-bold text-[var(--them)]">Contact List</h1>

        {/* ===== SEARCH SECTION ===== */}
        <div className="flex gap-4">
          <input
            onChange={(e) => setQuery(e.target.value)}
            placeholder="search ..."
            className="border border-[var(--border)] rounded w-full px-2 placeholder:text-sm focus:outline-none focus:bg-[var(--light_them)]"
          />
          <button
            onClick={() => setDeleteAll(!deleteAll)}
            className={`${deleteAll && "text-sky-500"} text-2xl hover:text-[var(--them)]`}
          >
            <TbListCheck />
          </button>
          <button
            onClick={() =>
              modalHandler("delete-all", "Are you sure you want to All delete?")
            }
            className={`${deleteAll && data.length ? " visible" : " invisible"} text-xl hover:text-[var(--them)] text-[var(--danger)]`}
          >
            <FaTrashCan />
          </button>
        </div>

        {/* ===== COUNT SECTION ===== */}
        <div className="flex gap-2 text-[var(--them)] font-bold">
          <span>Contact Count:</span>
          <span className="bg-[var(--them)] rounded-full text-white w-7 h-7 text-center">
            {data.length}
          </span>
        </div>
      </section>

      {/* ===== LIST SECTION ===== */}
      <div className="border border-[var(--border)] p-10 space-y-8 rounded-xl overflow-y-scroll max-h-60">
        <div className="flex flex-col">
          <section className="flex bg-[var(--them)] text-white font-bold rounded-t py-1">
            <span className="basis-2/12 text-center">Full Name</span>
            <span className="basis-2/12 text-center">Phone</span>
            <span className="basis-2/12 text-center">Email</span>
            <span className="basis-2/12 text-center">Office Phone</span>
            <span className="basis-2/12 text-center"></span>
            <span className="basis-2/12 text-center"></span>
          </section>
          <section className="flex flex-col h-[800px]">
            {searchedData.length > 0 ? (
              searchedData.map((contact, index) => (
                <ContactCard
                  colorFullName={searchedData.map((item) =>
                    item.fullName.includes(query),
                  )}
                  colorPhone={searchedData.map((item) =>
                    item.phone.includes(query),
                  )}
                  key={index}
                  information={contact}
                  index={index}
                  deleteAll={deleteAll}
                  handler={modalHandler}
                />
              ))
            ) : data.length === 0 ? (
              <p className="text-[var(--them)] font-bold text-center py-4">
                No Contacts Yet!
              </p>
            ) : (
              data.map((contact, index) => (
                <ContactCard
                  key={index}
                  information={contact}
                  index={index}
                  deleteAll={deleteAll}
                  handler={modalHandler}
                  editData={editData}
                  setEditData={setEditData}
                  setId={setId}
                  okHandler={okHandler}
                  editBox={editBox}
                  setEditBox={setEditBox}
                />
              ))
            )}
          </section>
        </div>
      </div>
      {showModal ? (
        <Modal
          message={message}
          handler={confirmHandler}
          setShowModal={setShowModal}
        />
      ) : null}
    </div>
  );
};

export default ContactList;
