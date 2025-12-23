import React from "react";
import Navbar from "./Navbar";

const Layout = ({ children }) => {
  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        overflowX: "hidden", // mobilde sağa taşma/boşluk problemini keser
      }}
    >
      <Navbar />

      <main
        style={{
          width: "100%",
          maxWidth: "100vw", // ekran genişliğini aşamasın
          overflowX: "hidden",
        }}
      >
        {children}
      </main>
    </div>
  );
};

export default Layout;
