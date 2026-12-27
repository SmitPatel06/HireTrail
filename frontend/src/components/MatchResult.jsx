import { scoreLevel } from "../constants";
import { motion, scale } from "motion/react";
import ScoreRing from "./ScoreRing";

function MatchResult({score, analysis}){
    const level = scoreLevel(score);

    const list = {hidden: {}, show: {transition: {staggerChildren: 0.05, delayChildren: 0.3}}};
    const pop = {hidden: {opacity: 0, scale: 0.8}, show: {opacity: 1, scale: 1, transition: {type: "spring", stiffness: 400, damping: 22}},};

    return(
        <motion.div className="match-result" initial={{opacity: 0, y: 12}} animate={{opacity: 1, y: 0}} transition={{duration: 0.3}}>
            
                <div className="match-header">
                    <ScoreRing score={score} />
                    <p className="match-summary">{analysis.summary}</p>
                </div>
        

                <h4>✅ Skills you have</h4>

                <motion.div className="chips" variants={list} initial="hidden" animate="show" >
                    {analysis.matchedSkills.map((skill) => (
                        <motion.span key={skill} className="chip chip-match" variants={pop}>
                            {skill}
                        </motion.span>
                    ))}
                </motion.div>

                <h4>⚠️ Missing Skills</h4>
                
                <motion.div className="chips" variants={list} initial="hidden" animate="show">
                    {analysis.missingSkills.length === 0 ? (
                        <span className="empty-inline">None 🎉</span>
                    ) : (
                        analysis.missingSkills.map((skill) => (
                            <motion.span key={skill} className="chip chip-match" variants={pop}>
                                {skill}
                            </motion.span>
                        ))
                    )}
                </motion.div>


                <h4>💡 How to tailor your resume</h4>
                

                <motion.ul className="suggestions" variants={list} initial="hidden" animate="show">
                    {analysis.suggestions.map((tip) => (
                        <motion.li key={tip} variants={pop}>
                            {tip}
                        </motion.li>
                    ))}
                </motion.ul>

        </motion.div>
    );
}

export default MatchResult;