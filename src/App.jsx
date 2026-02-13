// Hook
import { useState } from "react";
// Layout
import Footer from "./components/layout/Footer";
import Header from "./components/layout/Header";
// Components
import ContactList from "./components/template/ContactList";
import GetInfoContact from "./components/template/GetInfoContact";
// Module
import Guide from "./components/modules/Guide";

function App() {
  const [data, setData] = useState([]);
  const [guide, setGuide] = useState(true);
  return (
    <main className="flex flex-col gap-6 ">
      <Header setGuide={setGuide} />
      <GetInfoContact data={data} setData={setData} />
      <ContactList data={data} setData={setData} />
      <Footer />
      {guide ? <Guide guide={guide} setGuide={setGuide} /> : null}
    </main>
  );
}

export default App;
