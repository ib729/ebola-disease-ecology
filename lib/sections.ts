export interface SectionLink {
  readonly href: string;
  readonly label: string;
}

export const SECTIONS: readonly SectionLink[] = [
  { href: "/what-is-ebola/", label: "What is Ebola?" },
  { href: "/history/", label: "History and Medicalization" },
  { href: "/who-gets-sick/", label: "Who Gets Sick and Why" },
  { href: "/living-with-ebola/", label: "Living with Ebola" },
  { href: "/policy/", label: "Policy Recommendations" },
];
