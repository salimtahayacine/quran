import "./Readers.scss";
import { useEffect, useState } from "react";
import axios from "axios";
import { useMainContext } from "../../Context/MainContext";
import { useNavigate } from "react-router-dom";

const Readers = () => {
  const navigate = useNavigate();
  const { theme, setReaderName, setReaderImg, setReaderInfo, setAudioScource } =
    useMainContext();
  const [readers, setReaders] = useState([]);

  useEffect(() => {
    const fetchReaders = async () => {
      try {
        const response = await axios.get(
          "http://api.alquran.cloud/v1/edition?format=audio"
        );
        setReaders(response.data.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchReaders();
  }, []);

  const handleReaderClick = (name, identifier) => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
    setReaderName(name);
    setReaderImg(""); // API doesn't provide images
    setReaderInfo(""); // API doesn't provide info
    setAudioScource(identifier);
    navigate("/reader");
  };

  return (
    <div className={`readers ${theme}`}>
      <div className="container">
        <h3> محطات القراء </h3>
        <div className="readers_container">
          {readers.map((item) => (
            <div
              className="reader"
              key={item.identifier}
              onClick={() =>
                handleReaderClick(item.englishName, item.identifier)
              }
            >
              <div className="name">
                <p> {item.englishName} </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Readers;
