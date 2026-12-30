import { motion } from "motion/react";

function FunnelChart({data}){
    const max = Math.max(...data.map((step) => step.count), 1);
    const first = data[0].count;

    return (
        <figure className="chart-card">
            <figcaption className="chart-title">
                Pipeline
                <span className="chart-subtitle">How far your applications get</span>
            </figcaption>

            <ul className="funnel">
                {data.map((step, index) => {
                    const percentOfFirst = first ? Math.round((step.count / first) * 100) : 0;

                    return(
                        <li key={step.label} className="funnel-row">
                            <div className="funnel-labels">
                                <span className="funnel-label">{step.label}</span>
                                <span className="funnel-value">
                                    {step.count}
                                    {index > 0 && <span className="funnel-percent"> . {percentOfFirst}%</span>}
                                </span>
                            </div>

                            <div className="funnel-track">
                                <motion.div 
                                    className="funnel-bar"
                                    style={{width: `${(step.count / max) * 100}%`}}
                                    initial={{scaleX: 0}}
                                    animate={{scaleX: 1}}
                                    transition={{duration: 0.7, delay: 0.15 + index * 0.12, ease: [0.22, 1, 0.36, 1]}}
                                />
                            </div>
                        </li>
                    );
                })}
            </ul>
        </figure>
    );
}

export default FunnelChart;