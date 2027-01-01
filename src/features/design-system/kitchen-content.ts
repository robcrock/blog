export const kitchenCopy = {
  heroName: "Robert Crocker",
  tagline: "Craft obsessed developer who designs.",
  bio: "Senior frontend engineer at Abbott. Previously Helix and product engineer for Apple, Nike, and IBM via Vizsimply.",
  postsLead:
    "Thoughts on frontend development, CSS tricks, and lessons learned from building user interfaces.",
  craftLead: "Essays on how something was built and why.",
  seeAll: "See all",
  toggleTheme: "Toggle theme",
  hidingScrollbars: {
    title: "Hiding Scrollbars in Tailwind",
    topic: "Tailwind CSS",
    description: "A better solution for hiding scrollbars without dependencies",
    image: "/images/posts/hiding-scrollbars-in-tailwind/image_00.jpg",
    imageAlt:
      "Discord interface showing default browser scrollbars in the Server and Channel sections",
    heading: "TL;DR",
    paragraph: "Add this utility class to your globals.css file.",
  },
  frontendMentor: {
    title: "My Frontend Mentor Development Process",
    topic: "Development",
    description:
      "The process I have polished after developing 10 projects on Frontend Mentor.",
  },
  crafts: {
    interactiveDotGrid: {
      title: "Interactive Dot Grid",
      description:
        "Play with a canvas of dots that grow and shrink as you move your cursor.",
      date: "Mar 2026",
    },
    proximityReveal: {
      title: "Proximity Reveal",
      description:
        "Map the distance between cursor and element to blur, scale, and opacity, turning a binary hover into a continuous, spatial interaction.",
      date: "Feb 2026",
    },
    transformExplorer: {
      title: "Transform Explorer",
      description:
        "An interactive CSS transform visualizer with real-time controls for translation, rotation, scale, and transform-origin.",
      date: "Jan 2025",
    },
  },
} as const;
