import "./ReaderInfo.scss";
import { useMainContext } from "../../Context/MainContext";
import { useEffect, useState } from "react";
import axios from "axios";
import { readerApiMapping } from "../../components/Data/readerApiMapping";
import { SURAH_API_URL } from "../../apiConfig";
import Loading from "../../components/Loading/Loading";

const ReaderInfo = () => {
  const {
    theme,
    readerName,
    readerIdentifier,
    setAudioClass,
    setAudioScource: setGlobalAudioSource,
  } = useMainContext();
  const [allSurah, setAllSurah] = useState([]);
  const [searchData, setSearchData] = useState("");
  const [copyClass, setCopyClass] = useState("not-blok");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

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

  const getAudioUrl = (surahNumber) => {
    const readerApi = readerApiMapping[readerIdentifier];
    if (!readerApi) return null;

    const numberOfSurah =
      surahNumber < 10
        ? `00${surahNumber}`
        : surahNumber >= 10 && surahNumber < 100
        ? `0${surahNumber}`
        : surahNumber;
    return `${readerApi}${numberOfSurah}.mp3`;
  };

  const handleClick = (surahNumber) => {
    const audioUrl = getAudioUrl(surahNumber);
    if (audioUrl) {
      setAudioClass("block");
      setGlobalAudioSource(audioUrl);
    }
  };

  const handleDownload = async (surahNumber) => {
    const audioUrl = getAudioUrl(surahNumber);
    if (!audioUrl) return;

    try {
      const response = await fetch(audioUrl);
      const blob = await response.blob();
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = `${readerName}_-_${surahNumber}.mp3`;
      link.click();
    } catch (error) {
      console.error("Error downloading audio:", error);
    }
  };

  const handleCopyClick = async (surahNumber) => {
    const audioUrl = getAudioUrl(surahNumber);
    if (!audioUrl) return;

    try {
      await navigator.clipboard.writeText(audioUrl);
      setCopyClass("block");
      setTimeout(() => setCopyClass("not-block"), 1000);
    } catch (err) {
      console.error("Unable to copy text: ", err);
    }
  };

  const filteredSurahs = allSurah.filter((item) =>
    item.name.includes(searchData)
  );

  return (
    <div className={`raeder_info ${theme}`}>
      <div className="container">
        <h2> {readerName} </h2>
        <div className="reader_info_content">
          <div className="search">
            <input
              type="text"
              placeholder="ابحث عن سورة"
              value={searchData}
              onChange={(e) => setSearchData(e.target.value)}
            />
            <div className="icon">
              <i className="fa-solid fa-magnifying-glass"></i>
            </div>
          </div>
          <div className="all_surah">
            {loading && <Loading />}
            {error && <div className="error-message">{error}</div>}
            {!loading && !error &&
              filteredSurahs.map((item) => (
                <div className="surah" key={item.number}>
                  <div className="icons">
                    <div
                      className="icon"
                      onClick={() => handleDownload(item.number)}
                    >
                      <i className="fa-solid fa-download"></i>
                    </div>
                    <div
                      className="icon"
                      onClick={() => handleCopyClick(item.number)}
                    >
                      <i className="fa-solid fa-link"></i>
                    </div>
                  </div>
                  <div
                    className="surah_text"
                    onClick={() => handleClick(item.number)}
                  >
                    <div>
                      <p> {item.name} </p> - <p> {item.number} </p>
                    </div>
                    <div className="icon">
                      <i className="fa-solid fa-play"></i>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
        <div className={`copy ${copyClass}`}>
          تم نسخ الرابط الى الحافظة
        </div>
      </div>
    </div>
  );
};

export default ReaderInfo;
