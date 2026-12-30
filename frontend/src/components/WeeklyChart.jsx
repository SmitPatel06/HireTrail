import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

function ChartTooltip({active, payload, label}){
    if(!active || !payload?.length) return null;

    const count = payload[0].value;

    return(
        <div className="chart-tooltip">
            <div className="chart-tooltip-label">Week of {label}</div>
            <div className="chart-tooltip-value">
                {count} applications{count === 1 ? "" : "s"}
            </div>
        </div>
    );
}

function WeeklyChart({data}){
    const total = data.reduce((sum, week) => sum + week.count, 0);

    return (
        <figure className="chart-card">
            <figcaption className="chart-title">
                Applications per week
                <span className="chart-subtitle">Last 8 weeks . {total} total</span>
            </figcaption>

            {total === 0 ? (
                <p className="chart-empty"> 
                    No applications with a date in the last 8 weeks yet.
                </p>
            ) : (
                <div aria-hidden="true">
                    <ResponsiveContainer width="100%" height={240}>
                        <BarChart data={data} margin={{top: 8, right: 8, bottom: 0, left: -20}}>
                            <CartesianGrid vertical={false} stroke="var(--border)" />
                            
                            <XAxis 
                                dataKey="label"
                                tickLine={false}
                                axisLine={false}
                                tick={{fill: "var(--text-3)", fontSize: 12}}
                            />

                            <YAxis 
                                allowDecimals={false}
                                tickLine={false}
                                axisLine={false}
                                tick={{fill: "var(--text-3)", fontSize: 12}}
                            />

                            <Tooltip content={<ChartTooltip/>} cursor={{fill: "var(--primary-soft)"}} />

                            <Bar
                                dataKey="count"
                                fill="var(--primary)"
                                radius={[4, 4, 0, 0]}
                                maxBarSize={36}
                                animationDuration={800}
                            />

                        </BarChart>
                    </ResponsiveContainer>
                </div>
            )}

            <table className="sr-only">
                <caption>Applications per week, last 8 weeks</caption>
                <thead>
                    <tr><th>Week of</th><th>Applications</th></tr>
                </thead>

                <tbody>
                    {data.map((week) => (
                        <tr key={week.label}><td>{week.label}</td><td>{week.count}</td></tr>
                    ))}
                </tbody>
            </table>
        </figure>
    );
}

export default WeeklyChart;