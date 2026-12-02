/** Business facts transcribed from the original site (3 Dec 2026). */
export const site = {
  name: "Surplus Gym & Fitness",
  phone: "(586) 745-0033",
  phoneHref: "tel:+15867450033",
  orderEmail: "Order@SurplusGym.com",
  infoEmail: "info@SurplusGym.com",
  address: { street: "1215 Chicago Rd", city: "Troy", region: "MI", zip: "48083" },
  hours: [
    { day: "Sunday – Friday", time: "11am – 7pm", note: "By appointment" },
    { day: "Saturday", time: "Closed" },
  ],
  sellRegions: [
    { id: "mi", label: "Michigan", detail: "Lower Peninsula facilities" },
    { id: "ca", label: "California", detail: "Southern California and San Francisco" },
    { id: "co", label: "Colorado", detail: "Denver and Ft. Collins areas" },
  ],
  reviewsUrl: "https://g.page/r/CYhWevN0qXw3EBM/review",
  originalUrl: "https://www.surplusgymequipment.com/",
  policies: {
    deposits: "Pickup or delivery of items held with a deposit must be arranged within three weeks of the initial deposit, unless Surplus Gym & Fitness staff approve other arrangements.",
    returns: "Returns are not accepted on used equipment. Contact us to discuss return options on brand-new equipment.",
    cardFee: "A surcharge (usually 4%) applies to credit and debit card payments. The exact rate is shown on each item.",
  },
  /** The original's own audience segmentation, mapped to the brands it names for each. */
  facilities: [
    { id: "pt", title: "Personal training & therapy", copy: "Commercial equipment from brands like Cybex, Icarian and Nautilus.", brands: ["Cybex", "Icarian", "Nautilus"], image: "flexant-1" },
    { id: "commercial", title: "Commercial gyms & CrossFit", copy: "Commercial equipment from brands like Life Fitness and Hammer Strength.", brands: ["Life Fitness", "Hammer Strength"], image: "floor-1" },
    { id: "home", title: "Home gyms & studios", copy: "Commercial equipment from brands like Nautilus and Cybex.", brands: ["Nautilus", "Cybex"], image: "latrow-1" },
  ],
} as const;
