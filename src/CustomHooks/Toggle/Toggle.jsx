import { useToggle } from "./useLocalStorage";

export const ToggleBtn = () => {

    let [theme, update] = useToggle("theme", "light");

    return (
        <>
            <div className={`vh-100 ${theme == "light" ? "bg-dark" : "bg-light"}`}>

                <button
                    className="btn btn-primary"
                    onClick={() =>
                        update(theme == "light" ? "dark" : "light")
                    }
                >
                    {
                        theme == "light"
                            ? "switch to lightMode"
                            : "switch to DarkMode"
                    }
                </button>

            </div>
        </>
    );
};
