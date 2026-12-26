import { useEffect, useState } from "react";

export function useSlow(active, delay = 5000){
    const [slow, setSlow] = useState(false);

    useEffect(() => {
        if(!active) return;

        const timer = setTimeout(() => setSlow(true), delay);
        return () => {
            clearTimeout(timer);
            setSlow(false);
        };
    }, [active, delay]);

    return active && slow;
}