export const STATUSES = [
    {key: "wishlist", label: "Wishlist", emoji: "🌟", empty: "Save jobs you're eyeing here."},
    {key: "applied", label: "Applied", emoji: "📨", empty: "Drag jobs here once you applied."},
    {key: "interview", label: "Interview", emoji: "🎤", empty: "Interview will show up here. You've got this."},
    {key: "offer", label: "Offer", emoji: "🎉🎊", empty: "Your offers will land here 🤞"},
    {key: "rejected", label: "Rejected", emoji: "❌", empty: "No rejections. Kepp going 💪"},
];

export const scoreLevel = (score) => score >= 75 ? "high" : score >=50 ? "medium" : "low";