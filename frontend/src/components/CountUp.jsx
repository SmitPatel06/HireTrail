import { useEffect, useState } from "react";
import { animate } from "motion/react";

function CountUp({ value, duration = 1, suffix = "" }){
    const [display, setDisplay] = useState(0);

    useEffect(() => {
        const controls = animate(0, value, {duration, ease: "easeOut", onUpdate: (latest) => setDisplay(Math.round(latest)),});
        return () => controls.stop();
    }, [value, duration]);

    return(
        <>
            {display}
            {suffix}
        </>
    );
}

export default CountUp;