import Header from "./components/Header";
import RegistrationForm from "./components/RegistrationForm";
import Footer from "./components/Footer";

import "./styles/App.css";
import "./styles/Form.css";

function App() {
  return (
    <>
      <Header />

      <main>
        <RegistrationForm />
      </main>

      <Footer />
    </>
  );
}

export default App;