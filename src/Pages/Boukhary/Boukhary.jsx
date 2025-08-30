import "./Boukhary.scss";
import { useMainContext } from "../../Context/MainContext";
import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Loading from "../../components/Loading/Loading";
import { HADITH_API_URL } from "../../apiConfig";

const Boukhary = () => {
  const { theme } = useMainContext();
  const navigate = useNavigate();
  const [editions, setEditions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEditions = async () => {
      try {
        const response = await axios.get(HADITH_API_URL);
        const bukhariEditions = Object.values(response.data).filter(
          (edition) => edition.collection.some(c => c.slug.includes("bukhari"))
        );
        setEditions(bukhariEditions);
      } catch (error) {
        console.log(error);
        setError("Failed to fetch Hadith editions. Please try again later.");
      } finally {
        setLoading(false);
      }
    };
    fetchEditions();
  }, []);

  const handleHadithCategory = (editionName) => {
    localStorage.setItem("edition", editionName);
    navigate("/hadith");
  };

  return (
    <div className={`boukhary ${theme}`}>
      <div className="container">
        <h1>أَبُو عَبْدِ ٱللَّٰه مُحَمَّدُ بْنُ إِسْمَاعِيْلَ ٱلْبُخَارِيّ</h1>
        <h3>
          (13 شوال 194 هـ - 1 شوال 256 هـ) / (20 يوليو 810 م - 1 سبتمبر 870 م)
          هو أحد كبار الحفّاظ(1) الفقهاء من أهم علماء الحديث وعلوم الرجال
          والجرح والتعديل والعلل عند أهل السنة والجماعة، له مصنّفات كثيرة
          أبرزها كتاب الجامع الصحيح، المشهور باسم صحيح البخاري، الذي يعد أوثق
          الكتب الستة الصحاح والذي أجمع علماء أهل السنة والجماعة أنه أصح الكتب
          بعد القرآن الكريم. وقد أمضى في جمعه وتصنيفه ستة عشر عاماً. نشأ
          يتيماً وطلب العلم منذ صغره ورحل في أرجاء العالم الإسلامي رحلة طويلة
          للقاء العلماء وطلب الحديث وسمع من قرابة ألف شيخ، وجمع حوالي ستمائة
          ألف حديث. اشتهر شهرة واسعة وأقرّ له أقرانه وشيوخه ومن جاء بعده من
          العلماء بالتقدّم والإمامة في الحديث وعلومه، حتّى لقّب بأمير المؤمنين
          في الحديث.(2) وتتلمذ عليه كثير من كبار أئمة الحديث كمسلم بن الحجاج
          وابن خزيمة والترمذي وغيرهم، وهو أول من وضع في الإسلام كتاباً مجرّداً
          للحדיث الصحيح. ومن أوّل من ألّف في تاريخ الرجال. امتُحن أواخر حياته
          وتُعصّب عليه حتى أُخرج من نيسابور وبخارى فنزل إحدى قرى سمرقند فمرض
          وتوفِّي بها.
        </h3>
        <div className="all_categories">
          {loading && <Loading />}
          {error && <div className="error-message">{error}</div>}
          {!loading && !error &&
            editions.map((item) => (
              <div
                className="category"
                key={item.name}
                onClick={() => handleHadithCategory(item.name)}
              >
                {item.collection[0].title} ({item.language})
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default Boukhary;
