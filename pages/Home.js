import Navbar from "../components/Navbar";
import WorkshopList from "../components/WorkshopList";
import Footer from "../components/Footer";
import "../styles/main.css";

function Home() {
  return (
    <>
      <Navbar />

      <section className="hero">
        <h1>Upgrade Your Skills 🚀</h1>
        <p>Join workshops designed for students</p>
        <button className="primary-btn">Explore Workshops</button>
      </section>

      <section className="content">
        <h2>Upcoming Workshops</h2>
        <WorkshopList />
      </section>

      <Footer />
    </>
  );
}

export default Home;