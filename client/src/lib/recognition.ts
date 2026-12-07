export type Recognition = {
  award: string;
  year: number;
  honor: string;
  work: string;
  role: string;
  url: string;
};

export const WEBBY_2026_URL =
  "https://winners.webbyawards.com/2026/creators/creator-excellence/best-thought-leadership/376937/delegation-strategies-for-people-leaders";

export const recognition: Recognition[] = [
  {
    award: "The Webby Awards",
    year: 2026,
    honor: "Honoree, Best Thought Leadership (Creators)",
    work: "Delegation Strategies for People-Leaders",
    role: "Producer",
    url: WEBBY_2026_URL,
  },
];
