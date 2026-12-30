import { motion } from "motion/react";
import { MapPin } from "lucide-react";
import { topLocations } from "../utils/chartData";

function TopLocations({data}){
    const max = Math.max(...data.map((loc) => loc.count), 1);

    return(
        <figure className="chart-card">
            <figcaption className="chart-title">
                Top Locations
                <span className="chart-subtitle">Where you apply most</span>
            </figcaption>

            {data.length === 0 ? (
                <p className="chart-empty">Add locations to your applications to see this.</p>
            ) : (
                <ul className="funnel">
                    {data.map((loc, index) => (
                        <li key={loc.label} className="funnel-row">
                            <div className="funnel-labels">
                                <span className="funnel-label location-label">
                                    <MapPin size={13} /> {loc.label}
                                </span>
                                <span className="funnel-value">{loc.count}</span>
                            </div>

                            <div className="funnel-track">
                                <motion.div
                                    className="funnel-bar"
                                    style={{width: `${(loc.count / max) * 100}%`}}
                                    initial={{scaleX: 0}}
                                    animate={{scaleX: 1}}
                                    transition={{duration: 0.7, delay: 0.3 + index * 0.12, ease: [0.22, 1, 0.36, 1]}}
                                />
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </figure>
    );
}

export default TopLocations;