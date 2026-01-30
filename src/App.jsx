import Hero from "./components/Hero";
import LeadForm from "./components/LeadForm";
import Footer from "./components/Footer";

function App() {
  return (
    <div>
      <Hero />
      <main style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <LeadForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
