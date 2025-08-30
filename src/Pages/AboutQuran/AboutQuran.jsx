import "./AboutQuran.scss";
import { useMainContext } from "../../Context/MainContext";
import Azkar from "../../components/AllAzkarComponent/Azkar";
import { Link } from "react-router-dom";

const AboutQuran = () => {
  const { theme } = useMainContext();
  const data = [
    {
      id: 1,
      title: "What is the Quran?",
      text: "The Quran is the central religious text of Islam, which Muslims believe to be a revelation from God (Allah). It is widely regarded as the finest work in classical Arabic literature.",
    },
    {
      id: 2,
      title: "Revelation",
      text: "Muslims believe that the Quran was orally revealed by God to the final prophet, Muhammad, through the archangel Gabriel (Jibril), incrementally over a period of some 23 years, beginning in the month of Ramadan, when Muhammad was 40; and concluding in 632, the year of his death.",
    },
  ];

  return (
    <div className={`about_quran ${theme}`}>
      <div className="about_quran_content">
        <Azkar data={data} nameOfAzkar={"القران الكريم"} />
        <Link to="/read-surah" className="btn">
          ابدأ قراءة القران
        </Link>
      </div>
    </div>
  );
};

export default AboutQuran;
