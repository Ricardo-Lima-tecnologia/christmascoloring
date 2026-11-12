import { createFileRoute } from "@tanstack/react-router";
import { ChristmasLanding } from "@/components/ChristmasLanding";

const title = "Christmas Kids Coloring Bundle | 100 Printable Christmas Pages";
const description = "Discover 100 printable Christmas coloring and cut-out designs for kids ages 4–8. Download A4 and US Letter PDFs and enjoy festive screen-free fun.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: "100 festive coloring and cut-out printables for kids ages 4–8. A4 and US Letter PDFs. US$18." },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ChristmasLanding,
});
