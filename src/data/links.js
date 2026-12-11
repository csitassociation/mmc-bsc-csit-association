// Built-in navigation, used for any link slot that has no links in the CMS (or when the API is down).
// Slot keys match LINK_LOCATIONS in backend/app/main.py.
export const linkLocations = [
  ["header", "Header menu"],
  ["footer_explore", "Footer · Explore column"],
  ["footer_resources", "Footer · Resources column"],
];

export const defaultLinks = {
  header: [
    { label: "Home", url: "/" },
    { label: "Organization", url: "/organization" },
    { label: "Events", url: "/events" },
    { label: "Blog", url: "/blog" },
    { label: "Gallery", url: "/gallery" },
    { label: "Clubs", url: "/clubs" },
    { label: "Contact", url: "/contact" },
  ],
  footer_explore: [
    { label: "Organization", url: "/organization" },
    { label: "Events", url: "/events" },
    { label: "Blog", url: "/blog" },
    { label: "Notices", url: "/notices" },
    { label: "Gallery", url: "/gallery" },
    { label: "Clubs", url: "/clubs" },
    { label: "Admission", url: "/admission" },
    { label: "Contact", url: "/contact" },
  ],
  footer_resources: [
    { label: "CSRD", url: "https://csrd.csitassociation.org/", new_tab: true },
    { label: "T-shirt Application", url: "/tshirt-application" },
    { label: "Internship Survey 2023", url: "/internship-survey-2023.pdf", new_tab: true },
    { label: "Member sign in", url: "/login" },
  ],
};
