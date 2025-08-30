import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useMainContext } from "../../Context/MainContext";
import { SURAH_API_URL } from "../../apiConfig";
import Loading from "../Loading/Loading";

const Surahs = () => {
  const { setSurahNumber } = useMainContext();
  const [allSurah, setAllSurah] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchAllSurahs = async () => {
      try {
        const response = await axios.get(SURAH_API_URL);
        setAllSurah(response.data.data);
      } catch (error) {
        console.log(error);
        setError("Failed to fetch Surah data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchAllSurahs();
  }, []);

  const handleClick = (number) => {
    navigate("/read-surah");
    setSurahNumber(number);
  };

  return (
    <div className="all_surah_content">
      {loading && <Loading />}
      {error && <div className="error-message">{error}</div>}
      {!loading && !error &&
        allSurah.map((item) => (
          <div
            className="surah"
            key={item.number}
            onClick={() => handleClick(item.number)}
          >
            <div className="ayah_numbers">
              <div>ايات</div> <div>{item.numberOfAyahs}</div>
            </div>
            <div className="text">
              <div className="ayah_name"> {item.name.slice(6)} </div>
              <div className="ayah_count">
                <span> {item.number} </span>
              </div>
            </div>
          </div>
        ))}
    </div>
  );
};

export default Surahs;