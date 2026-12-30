import { AnimatePresence, motion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "../hooks/useTheme";

function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();
    const isDark = theme === "dark";

    return(
        <button
            className="icon-btn"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Light Mode" : "Dark Mode"}
        >
            <AnimatePresence mode="wait" initial={false}>
                <motion.span
                    key={theme}
                    initial={{rotate: -90, scale: 0.6, opacity: 0}}
                    animate={{rotate: 0, scale: 1, opacity: 1}}
                    exit={{rotate: 90, scale: 0.6, opacity: 0}}
                    transition={{duration: 0.2}}
                    style={{display: "inline-flex"}}
                >
                    {isDark ? <Moon size={18} /> : <Sun size={18}/>}

                </motion.span>
            </AnimatePresence>
            
        </button>
    );
}

export default ThemeToggle;