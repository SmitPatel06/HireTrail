import { scoreLevel } from "../constants";

function MatchResult({score, analysis}){
    const level = scoreLevel(score);

    return(
        <div className="match-result">
            <div className="match-header">
                <div className={`match-score ${level}`}>{score}%</div>
                <p className="match-summary">{analysis.summary}</p>
            </div>

            <h4>✅ Skills you have</h4>
            <div className="chips">
                {analysis.matchedSkills.map((skill) => (
                    <span key={skill} className="chip chip-match">{skill}</span>
                ))}
            </div>

            <h4>⚠️ Missing Skills</h4>
            <div className="chips">
                {analysis.missingSkills.length === 0 ? (
                    <span className="empty-inline">None 🎉</span>
                ) : (
                    analysis.missingSkills.map((skill) => (
                        <span key={skill} className="chip chip-missing">{skill}</span>
                    ))
                )}
            </div>

            <h4>💡 How to tailor your resume</h4>
            <ul className="suggestions">
                {analysis.suggestions.map((tip) => (
                    <li key={tip}>{tip}</li>
                ))}
            </ul>
        </div>
    );
}

export default MatchResult;