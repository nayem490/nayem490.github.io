/** Listed in page order so the active indicator moves left to right. */
export const navigation = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "expertise", label: "Expertise" },
  { id: "ai", label: "AI Engineering" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const sectionIds = navigation.map((item) => item.id);
