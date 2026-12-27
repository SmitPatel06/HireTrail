import { motion } from "motion/react";
import CountUp from "./CountUp";
import { scoreLevel } from "../constants";

const SIZE = 88;
const STROKE = 8;
const RADIUS = (SIZE - STROKE) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const COLORS = {high: "#16a34a", medium: "#d97706", low: "#dc2626"};

function ScoreRing({score}){
    const level = scoreLevel(score);
    const center = SIZE / 2;

    return(
        <div className="score-ring">
            <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`}>
                <circle cx={center} cy={center} r={RADIUS} fill="none" stroke="#e5e7eb" strokeWidth={STROKE} />
                <motion.circle 
                    cx={center}
                    cy={center}
                    r={RADIUS}
                    fill="none"
                    stroke={COLORS[level]}
                    strokeWidth={STROKE}
                    strokeLinecap="round"
                    strokeDasharray={CIRCUMFERENCE}
                    initial={{strokeDashoffset: CIRCUMFERENCE}}
                    animate={{strokeDashoffset: CIRCUMFERENCE * (1 - score / 100)}}
                    transition={{duration: 1.1, ease: [0.22, 1, 0.36, 1]}}
                    transform={`rotate(-90 ${center} ${center})`}
                />
            </svg>

            <span className={`score-ring-label ${level}`}>
                <CountUp value={score} duration={1.1} suffix="%" />
            </span>
        </div>
    );
}

export default ScoreRing;