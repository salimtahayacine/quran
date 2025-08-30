import "./Boukhary.scss";
import React, { useEffect, useState } from "react";
import { useMainContext } from "../../Context/MainContext";
import axios from "axios";
import Loading from "../../components/Loading/Loading";
import { HADITH_API_URL } from "../../apiConfig";

const Hadith = () => {
  const { theme } = useMainContext();
  const [allHadith, setAllHadith] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const edition = localStorage.getItem("edition") || "eng-bukhari";

    const fetchHadith = async () => {
      try {
        const response = await axios.get(
          `https://cdn.jsdelivr.net/gh/fawazahmed0/hadith-api@1/editions/${edition}.json`
        );
        setAllHadith(response.data.hadiths);
      } catch (error) {
        console.error(error);
        setError("Failed to fetch Hadith data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchHadith();
  }, []);

  return (
    <div className={`hadiths ${theme}`}>
      <div className="container">
        <div className="all_hadiths">
          {loading && <Loading />}
          {error && <div className="error-message">{error}</div>}
          {!loading && !error && allHadith && allHadith.length > 0 ? (
            allHadith.map((item) => (
              <div className="hadith" key={item.hadithnumber}>
                {item.text}
              </div>
            ))
          ) : (
            !loading && !error && <div>No hadiths found</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Hadith;
