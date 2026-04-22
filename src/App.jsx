import "./App.css";
import Navbar from "./componets/Navbar/Navbar";
import Banner from "./componets/HomePage/banner/Banner";
import Player from "./componets/Player/Player";
import Footer from "./componets/Footer/Footer";
import { Suspense, useState } from "react";
import { ToastContainer } from "react-toastify";

const fetchData = async () => {
  const res = await fetch("/data.json");
  return res.json();
};

function App() {
  const playerPromise = fetchData();
  const [coin, setCoin] = useState(150);

  return (
    <>
      <Navbar coin={coin} />
      <Banner />
      <main id="players" className="container mx-auto px-4 py-10">
        <Suspense
          fallback={
            <div className="flex justify-center items-center min-h-[300px]">
              <span className="loading loading-infinity loading-lg text-purple-600"></span>
            </div>
          }
        >
          <Player playerPromise={playerPromise} setCoin={setCoin} coin={coin} />
        </Suspense>
      </main>
      <Footer />
      <ToastContainer position="top-right" autoClose={3000} />
    </>
  );
}

export default App;

