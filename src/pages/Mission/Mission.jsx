import "./Mission.css";

import Navbar from "../../components/Navbar/Navbar";
import Footer from "../../components/Footer/Footer";

function Mission() {
  return (
    <div className="mission-page">
      <Navbar />

      <main className="mission-section">
        <div className="mission-overlay"></div>

        <div className="mission-container">
          <h1 className="mission-title">Mission</h1>

          <div className="mission-content">
            <p>
              Rooted operates at the intersection of archival practice and
historical research, focusing on instruments that are
disappearing from Indian cultural memory such as the Yāl,
Kinnaram, Panjamuga Vaathiyam, Tutari, and Parai. Through
collaboration with tribal musicians and ehtnomusicologists,
researchers and music lovers of all kinds in the southern most
parts of South Asia, Rooted is creating a community on hte
basis of love for culture and appreciation for the arts. The
project aims to create space in today's 21st century world for
instruments and their practices that have lived for hundreds
of years. Rooted serves musicians first and foremost, creating
an equitable money back system in which musicians profit off
the streams and samples sold. Rooted exists because these
instruments are not just musical artifacts—they are living
histories at risk of erasure.
Our value is preservation through activation: we do not
archive these sounds in silence, but bring them into
circulation. Rooted operates with the belief that preservation
without reinvention is incomplete, and that reinvention
without respect is extraction.Rooted operates at the intersection of archival practice and
historical research, focusing on instruments that are
disappearing from Indian cultural memory such as the Yāl,
Kinnaram, Panjamuga Vaathiyam, Tutari, and Parai. Through
collaboration with tribal musicians and ehtnomusicologists,
researchers and music lovers of all kinds in the southern most
parts of South Asia, Rooted is creating a community on hte
basis of love for culture and appreciation for the arts. The
project aims to create space in today's 21st century world for
instruments and their practices that have lived for hundreds
of years. Rooted serves musicians first and foremost, creating
an equitable money back system in which musicians profit off
the streams and samples sold. Rooted exists because these
instruments are not just musical artifacts—they are living
histories at risk of erasure.

            </p>

            <p>
              Our value is preservation through activation: we do not
archive these sounds in silence, but bring them into
circulation. Rooted operates with the belief that preservation
without reinvention is incomplete, and that reinvention
without respect is extraction.
            </p>


          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Mission;
