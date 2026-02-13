// Hook
import { useState } from "react";
// Modules
import Button from "../modules/Button.jsx";
import Input from "../modules/Input.jsx";
import Warning from "../modules/Warning.jsx";

const GetInfoContact = ({ setData }) => {
  const [err, setErr] = useState(false);
  const [contactData, setContactData] = useState({
    id: Math.floor(Math.random() * 999999999 - 100000000) + 100000000,
    fullName: "",
    phone: "",
    email: "",
    officePhone: "",
  });

  const changeHandler = (e) => {
    // Validation fullName & phone
    const { name, value } = e.target;

    if (name === "fullName")
      if (value.length < 4 || value.length > 15) {
        e.target.className =
          "border border-[var(--danger)] rounded w-full py-1 px-2 placeholder:text-sm focus:outline-none focus:bg-[var(--light_them)]";
      } else {
        e.target.className =
          "border border-[var(--border)] rounded w-full py-1 px-2 placeholder:text-sm focus:outline-none focus:bg-[var(--light_them)]";
      }
    if (name === "phone")
      if (value.length !== 11) {
        e.target.className =
          "border border-[var(--danger)] rounded w-full py-1 px-2 placeholder:text-sm focus:outline-none focus:bg-[var(--light_them)]";
      } else {
        e.target.className =
          "border border-[var(--border)] rounded w-full py-1 px-2 placeholder:text-sm focus:outline-none focus:bg-[var(--light_them)]";
      }

    setContactData((prev) => ({ ...prev, [name]: value }));
  };

  const submitHandler = (e) => {
    const { fullName, phone } = contactData;
    e.preventDefault();

    if (
      !fullName.trim() ||
      fullName.length < 4 ||
      fullName.length > 15 ||
      !phone.trim() ||
      phone.length !== 11
    ) {
      setErr(true);
      e.target.parentNode[0].className = `border ${fullName ? "border-[var(--border)]" : "border-[var(--danger)]"} rounded w-full py-1 px-2 placeholder:text-sm focus:outline-none focus:bg-[var(--light_them)]`;
      e.target.parentNode[1].className = `border ${phone ? "border-[var(--border)]" : "border-[var(--danger)]"} rounded w-full py-1 px-2 placeholder:text-sm focus:outline-none focus:bg-[var(--light_them)]`;
      return;
    } else {
      setErr(false);
    }
    setContactData((prev) => ({
      ...prev,
      id: Math.floor(Math.random() * 999999999 - 100000000) + 100000000,
    }));
    setData((prev) => [...prev, contactData]);
  };

  return (
    <div className="space-y-10">
      <form
        onChange={changeHandler}
        className="border border-[var(--border)] p-10 space-y-8 rounded-xl"
      >
        {/* ===== FIRST SECTION ===== */}
        <section className="flex gap-8">
          <Input
            err={err}
            type="text"
            name="fullName"
            placeholder="example: Amir Najjar"
            label="Full Name *"
          />
          <Input
            err={err}
            type="text"
            name="phone"
            placeholder="example: 09146924023"
            label="Phone *"
          />
        </section>

        {/* ===== SECOND SECTION ===== */}
        <section className="flex gap-8">
          <Input
            type="email"
            name="email"
            placeholder="example: amirr.najjar.78@gmail.com"
            label="Email"
          />
          <Input
            type="text"
            name="officePhone"
            placeholder="example: 041 - 34228367"
            label="Office Phone"
          />
        </section>
        <Button handler={submitHandler} text="Add Contact" />
      </form>
      <Warning
        invisible={err ? "visible" : "invisible"}
        text={"Please Enter Valid Data!"}
      />
    </div>
  );
};

export default GetInfoContact;
