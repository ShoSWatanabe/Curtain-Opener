import night from "../assets/night.svg";
import day from "../assets/day.svg";

function Theme({
  isDark,
  setIsDark,
}: {
  isDark: boolean;
  setIsDark: (_content: boolean) => void;
}) {
  // update local storage asw when updating theme
  const changeTheme = () => {
    setIsDark(!isDark);
    localStorage.setItem("isDark", !isDark ? "Y" : "N");
  };
  return (
    <div
      className="fixed w-[max(8vw,60px)] h-[max(8vw,60px)] top-10 right-10 z-50 rounded-[50%] p-[5px] cursor-pointer shadow-lg bg-gray-200 dark:bg-gray-700"
      onClick={changeTheme}
    >
      {isDark ? (
        <img src={night} alt="night Theme" />
      ) : (
        <img src={day} alt="day Theme" />
      )}
    </div>
  );
}
export default Theme;
