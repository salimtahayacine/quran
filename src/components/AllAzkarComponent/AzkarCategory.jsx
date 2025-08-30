import { useMainContext } from "../../Context/MainContext";
import { useState, useEffect } from "react";
import axios from "axios";
import Azkar from "./Azkar";
import Loading from "../Loading/Loading";
import { AZKAR_API_URL } from "../../apiConfig";

const AzkarCategory = ({ category, nameOfAzkar }) => {
  const { theme } = useMainContext();
  const [azkar, setAzkar] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAzkar = async () => {
      setLoading(true);
      try {
        const response = await axios.get(AZKAR_API_URL);
        const azkarData = response.data[category].map((item, index) => ({
          id: index,
          text: item.content,
          count: item.count,
          info: item.description,
          where: item.reference,
        }));
        setAzkar(azkarData);
      } catch (error) {
        console.log(error);
        setError("Failed to fetch Azkar data. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchAzkar();
  }, [category]);

  return (
    <div className={`praying_azkar ${theme}`}>
      {loading && <Loading />}
      {error && <div className="error-message">{error}</div>}
      {!loading && !error && <Azkar data={azkar} nameOfAzkar={nameOfAzkar} />}
    </div>
  );
};

export default AzkarCategory;
