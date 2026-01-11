import "./App.css";
import Navbar from "./components/Navbar";
import Cart from "./components/Cart";
import Footer from "./components/Footer";
// import Home from "./components/Home";
// import LoginPage from "./pages/Login";
// import RegisterPage from "./pages/Register";

const App = () => {
  return (
    <>
      <Navbar />

      <main className="container">
        <Cart />
        {/* <Home /> */}
        {/* <LoginPage /> */}
        {/* <RegisterPage /> */}
      </main>

      <Footer />
    </>
  );
};

export default App;



