import React, { useState, useEffect } from "react";
import "./App.css";
import Header from "./components/layouts/Header";
import Main from "./components/Main";
import Footer from "./components/layouts/Footer";
import Preloader from "./components/layouts/Preloader.Jsx";

function App() {
  const [contentLoaded, setContentLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setContentLoaded(true);
    }, 860);
  }, []);

  return (
    <>
      {contentLoaded ? (
        <>
          <Header />
          <Main />
          <Footer />
        </>
      ) : (
        <Preloader />
      )}
    </>
  );
}

export default App;
