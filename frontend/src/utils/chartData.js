function startOfWeek(date) {
    const d = new Date(date);
    const daysSinceMonday = (d.getDay() + 6) % 7;

    d.setDate(d.getDate() - daysSinceMonday);
    d.setHours(0, 0, 0, 0);
    return d;
}

function parseLocalDate(isoDate) {
    return new Date(`${isoDate}T00:00:00`);
}

export function applicaitonsPerWeek(jobs, weeks = 8){
    const thisWeek = startOfWeek(new Date());

    const buckets = [];
    for (let i = weeks - 1; i >= 0; i--){
        const start = new Date(thisWeek);
        start.setDate(start.getDate() - i * 7);
        buckets.push({
            start: start.getTime(),
            label: start.toLocaleDateString(undefined, {month: "short", day: "numeric"}),
            count: 0,
        });
    }

    for (const job of jobs){
        if (!job.dateApplied) continue;

        const week = startOfWeek(parseLocalDate(job.dateApplied)).getTime();
        const bucket = buckets.find((b) => b.start === week);

        if(bucket) bucket.count += 1;
    }

    return buckets.map(({label, count}) => ({label, count}));
}

export function pipelineFunnel(jobs){
    const applied = jobs.filter((j) => j.status !== "wishlist").length;
    const interviewed = jobs.filter((j) => j.status === "interview" || j.status === "offer").length;
    const offers = jobs.filter((j) => j.status === "offer").length;

    return [
        {label: "Applied", count: applied},
        {label: "Interviewed", count: interviewed},
        {label: "Offer", count: offers},
    ];
}

export function topLocations(jobs, limit = 3){
    const counts = new Map();

    for (const job of jobs){
        const raw = job.location?.trim();

        if(!raw) continue;

        const key = raw.toLowerCase();
        const entry = counts.get(key) || {label: raw, count: 0};
        entry.count+=1;
        counts.set(key, entry);
    }

    return [...counts.values()]
        .sort((a, b) => b.count - a.count)
        .slice(0, limit);
}