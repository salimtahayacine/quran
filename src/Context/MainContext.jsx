import { createContext, useContext, useEffect, useState } from "react";

export const MainContext = createContext();

const MainContextProvider = ({ children }) => {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") ? localStorage.getItem("theme") : "light"
  );
  const [showAllSurah, setShowAllSurah] = useState("surah");
  const [settingBlock, setSetingBlock] = useState(false);
  const [searchBlock, setSearchBlock] = useState(false);
  const [asideBlock, setAsideBlock] = useState(false);
  const [writeClase, setWriteClass] = useState(false);
  const [audioClass, setAudioClass] = useState("not-block")
  const [surahNumber, setSurahNumber] = useState(
    localStorage.getItem("surah-number")
    ? JSON.parse(localStorage.getItem("surah-number"))
    : 1
    );
    const [jusNumber, setJushNumber] = useState(1);
    const [fontType, setFontType] = useState("");
    const [readerIdentifier, setReaderIdentifier] = useState(
      localStorage.getItem("readerIdentifier")
       ? localStorage.getItem("readerIdentifier")
       : ""
    )
    const [fontSize, setFontSize] = useState(
    localStorage.getItem("fontSize")
      ? JSON.parse(localStorage.getItem("fontSize"))
      : 1
  );

  const [readerName, setReaderName] = useState(
    localStorage.getItem("reader-name")
      ? localStorage.getItem("reader-name")
      : ""
  );
 
  useEffect(() => {
    localStorage.setItem("fontSize", fontSize);
  }, [fontSize]);

  useEffect(() => {
    localStorage.setItem("surah-number", surahNumber);
  }, [surahNumber]);

  useEffect(() => {
    localStorage.setItem("reader-name", readerName);
  }, [readerName]);

  useEffect(() => {
    localStorage.setItem("readerIdentifier", readerIdentifier);
  }, [readerIdentifier]);

  

  return (
    <MainContext.Provider
      value={{
        theme,
        showAllSurah,
        settingBlock,
        fontType,
        fontSize,
        searchBlock,
        asideBlock,
        writeClase,
        surahNumber,
        jusNumber,
        readerName,
        setTheme,
        audioClass,
        readerIdentifier,
        setShowAllSurah,
        setSetingBlock,
        setFontType,
        setFontSize,
        setSearchBlock,
        setAsideBlock,
        setWriteClass,
        setSurahNumber,
        setJushNumber,
        setReaderName,
        setAudioClass,
        setReaderIdentifier,
      }}
    >
      {children}
    </MainContext.Provider>
  );
};

export default MainContextProvider;

export const useMainContext = () => {
  return useContext(MainContext);
};
