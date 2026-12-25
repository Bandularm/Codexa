/** Plans shown on the site. `price: null` means no price has been decided, and nothing can be bought. */
export interface Plan { code: "free" | "standard" | "premium"; name: string; price: string | null; line: string; features: string[]; open: boolean }
export const plans: Plan[] = [
  { code: "free", name: "Free", price: "Rs. 0", open: true, line: "Everything on the site today.",
    features: ["All five starter courses", "Code playground for Python, JavaScript, HTML and CSS", "Coding challenges with automatic checking", "Progress, streaks and badges"] },
  { code: "standard", name: "Standard AI", price: null, open: false, line: "A tutor for regular questions.",
    features: ["Everything in Free", "AI programming tutor", "A monthly allowance of AI credits", "Top up credits when you need more"] },
  { code: "premium", name: "Premium AI", price: null, open: false, line: "For people learning every day.",
    features: ["Everything in Standard AI", "Unlimited tutor conversations under fair use", "Priority answers", "Deeper debugging help"] },
];
