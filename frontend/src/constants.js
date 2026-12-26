export const STATUSES = [
    {key: "applied", label: "Applied", emoji: "📨"},
    {key: "interview", label: "Interview", emoji: "🎤"},
    {key: "offer", label: "Offer", emoji: "🎉🎊"},
    {key: "rejected", label: "Rejected", emoji: "❌"},
];

export const scoreLevel = (score) => score >= 75 ? "high" : score >=50 ? "medium" : "low";