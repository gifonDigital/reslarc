export interface GalleryAlbum {
  slug: string
  title: string
  category: string
  description: string
  date?: string
  month?: string
  location: string
  photos: { src: string; caption: string }[]
}

export const galleryAlbums: GalleryAlbum[] = [
  {
    slug: "reslarc-equipments",
    title: "An Overview of Some of Our Equipments",
    category: "Facility",
    description:
      "RESLARC Academy, Cast-MP and Tiger Centre Facilities & Equipments.",
    // date: "2001–2003",
    location: "RESLARC GROUP, Asokoro, FCT, Nigeria",
    photos: [
      {
        src: "/gallery/eq/webpic-21.jpg",
        caption: "Training Room",
      },
      {
        src: "/gallery/eq/webpic-22.jpg",
        caption: "Training Room",
      },
      {
        src: "/gallery/eq/webpic-23.jpg",
        caption: "Training Room",
      },
      {
        src: "/gallery/eq/webpic-24.jpg",
        caption: "Training Room",
      },
      {
        src: "/gallery/eq/webpic-25.jpg",
        caption: "Training Room",
      },
      {
        src: "/gallery/eq/webpic-26.jpg",
        caption: "Training Room",
      },
      {
        src: "/gallery/eq/webpic-27.jpg",
        caption: "E-Library",
      },
      {
        src: "/gallery/eq/webpic-28.jpg",
        caption: "E-Library",
      },
      {
        src: "/gallery/eq/webpic-29.jpg",
        caption: "",
      },
      {
        src: "/gallery/eq/webpic-30.jpg",
        caption: "Cast-MP Equipment",
      },
      {
        src: "/gallery/eq/webpic-31.jpg",
        caption: "Cast-MP Equipment",
      },
      {
        src: "/gallery/eq/webpic-32.jpg",
        caption: "Servers",
      },
    ],
  },
  {
    slug: "tiger-centre-training",
    title: "Tiger Centre Training",
    category: "Training",
    description: "The CEO conducting Trainings at our RESLARC Tiger Centre",
    date: "2010–2012",
    location: "RESLARC GROUP, Asokoro, FCT, Nigeria",
    photos: [
      { src: "/gallery/tct/webpic-61.jpg", caption: "" },
      { src: "/gallery/tct/webpic-62.jpg", caption: "" },
      { src: "/gallery/tct/webpic-64.jpg", caption: "" },
      { src: "/gallery/tct/webpic-65.jpg", caption: "" },
    ],
  },
  {
    slug: "naic-training",
    title: "Nigerian Army Training",
    category: "Training",
    description:
      "The CEO conducting Trainings for the Nigerian Army Intelligence Corps at our RESLARC Academy",
    date: "2021",
    location: "RESLARC GROUP, Asokoro, FCT, Nigeria",
    photos: [
      {
        src: "/gallery/naic/webpic-NAIC.jpg",
        caption: "The CEO in the middle of a training session",
      },
      {
        src: "/gallery/naic/webpic-1.jpg",
        caption: "Participants taking notes during training",
      },
      {
        src: "/gallery/naic/webpic-2.jpg",
        caption: "Participants taking notes during training",
      },
      {
        src: "/gallery/naic/webpic-3.jpg",
        caption: "Geospatial photos used during training sessions",
      },
      {
        src: "/gallery/naic/webpic-4.jpg",
        caption: "Geospatial photos used during training sessions",
      },
      {
        src: "/gallery/naic/webpic-5.jpg",
        caption: "Geospatial photos used during training sessions",
      },
      {
        src: "/gallery/naic/webpic-6.jpg",
        caption: "Participants during training sessions",
      },
      {
        src: "/gallery/naic/webpic-7.jpg",
        caption: "Participants during training sessions",
      },
      {
        src: "/gallery/naic/webpic-8.jpg",
        caption: "Participants during training sessions",
      },
      {
        src: "/gallery/naic/webpic-9.jpg",
        caption: "Participants during training sessions",
      },
      {
        src: "/gallery/naic/webpic-10.jpg",
        caption: "Participants during training sessions",
      },
      {
        src: "/gallery/naic/webpic-11.jpg",
        caption: "Participants during training sessions",
      },
      {
        src: "/gallery/naic/webpic-12.jpg",
        caption: "Participants during training sessions",
      },
      {
        src: "/gallery/naic/webpic-13.jpg",
        caption: "Participants during training sessions",
      },
      {
        src: "/gallery/naic/webpic-14.jpg",
        caption: "Participants during training sessions",
      },
      {
        src: "/gallery/naic/webpic-15.jpg",
        caption: "Participants during training sessions",
      },
      {
        src: "/gallery/naic/webpic-16.jpg",
        caption: "Participants during training sessions",
      },
      {
        src: "/gallery/naic/webpic-18.jpg",
        caption: "Participants during training sessions",
      },
      {
        src: "/gallery/naic/webpic-19.jpg",
        caption: "Geospatial Specialist in the middle of a training session",
      },
      {
        src: "/gallery/naic/webpic-20.jpg",
        caption: "Geospatial Specialist in the middle of a training session",
      },
      {
        src: "/gallery/naic/webpic-33.jpg",
        caption: "The CEO in the middle of a training session",
      },
      {
        src: "/gallery/naic/webpic-34.jpg",
        caption: "Participants during training sessions",
      },
      {
        src: "/gallery/naic/webpic-35.jpg",
        caption: "Participants during training sessions",
      },
      {
        src: "/gallery/naic/webpic-36.jpg",
        caption: "Participants during training sessions",
      },
      {
        src: "/gallery/naic/webpic-37.jpg",
        caption: "Participants during training sessions",
      },
      {
        src: "/gallery/naic/webpic-38.jpg",
        caption: "Participants during training sessions",
      },
      {
        src: "/gallery/naic/webpic-39.jpg",
        caption: "Participants during training sessions",
      },
      {
        src: "/gallery/naic/webpic-40.jpg",
        caption: "Participants during training sessions",
      },
      {
        src: "/gallery/naic/webpic-41.jpg",
        caption: "Participants during training sessions",
      },
      {
        src: "/gallery/naic/webpic-42.jpg",
        caption: "Participants during training sessions",
      },
      {
        src: "/gallery/naic/webpic-43.jpg",
        caption: "Participants during training sessions",
      },
      {
        src: "/gallery/naic/webpic-44.jpg",
        caption: "Participants during training sessions",
      },
      {
        src: "/gallery/naic/webpic-66.jpg",
        caption: "Participants during training sessions",
      },
    ],
  },
  {
    slug: "inec-certification",
    title: "INEC Staff Certification Training",
    category: "Training",
    description:
      "The CEO presenting certificates to staff of INEC after a training session at our RESLARC Academy",
    date: "2021",
    location: "RESLARC GROUP, Asokoro, FCT, Nigeria",
    photos: [
      {
        src: "/gallery/inec-cert/webpic-inec.jpg",
        caption: "Presentation of Certificate to INEC staff by the CEO",
      },
      {
        src: "/gallery/inec-cert/webpic-45.jpg",
        caption: "CEO during training Session",
      },
      {
        src: "/gallery/inec-cert/webpic-46.jpg",
        caption: "Presentation of Certificate to INEC staff by the CEO",
      },
      {
        src: "/gallery/inec-cert/webpic-47.jpg",
        caption: "Presentation of Certificate to INEC staff by the CEO",
      },
      {
        src: "/gallery/inec-cert/webpic-48.jpg",
        caption: "Presentation of Certificate to INEC staff by the CEO",
      },
      {
        src: "/gallery/inec-cert/webpic-49.jpg",
        caption: "Presentation of Certificate to INEC staff by the CEO",
      },
      {
        src: "/gallery/inec-cert/webpic-50.jpg",
        caption: "Presentation of Certificate to INEC staff by the CEO",
      },
      {
        src: "/gallery/inec-cert/webpic-51.jpg",
        caption: "Presentation of Certificate to INEC staff by the CEO",
      },
      {
        src: "/gallery/inec-cert/webpic-52.jpg",
        caption: "Presentation of Certificate to INEC staff by the CEO",
      },
      {
        src: "/gallery/inec-cert/webpic-53.jpg",
        caption: "Presentation of Certificate to INEC staff by the CEO",
      },
      {
        src: "/gallery/inec-cert/webpic-54.jpg",
        caption: "Presentation of Certificate to INEC staff by the CEO",
      },
      {
        src: "/gallery/inec-cert/webpic-55.jpg",
        caption: "Presentation of Certificate to INEC staff by the CEO",
      },
      {
        src: "/gallery/inec-cert/webpic-56.jpg",
        caption: "Presentation of Certificate to INEC staff by the CEO",
      },
      {
        src: "/gallery/inec-cert/webpic-57.jpg",
        caption: "Presentation of Certificate to INEC staff by the CEO",
      },
      {
        src: "/gallery/inec-cert/webpic-58.jpg",
        caption: "Presentation of Certificate to INEC staff by the CEO",
      },
      {
        src: "/gallery/inec-cert/webpic-60.jpg",
        caption: "Presentation of Certificate to INEC staff by the CEO",
      },
    ],
  },
  {
    slug: "dsa-workshop_april-2026",
    title: "GIFON & RESLARC Capacity Building on Advanced GEOINT for DSA Staff",
    category: "Training",
    description:
      "GIFON in collaboration with RESLARC conducts a Capacity Building on Advanced GEOINT for staff of the Directorate of Earth Observation, Defence Space Administration (DSA). HQ, DSA.",
    month: "April 2026",
    date: "16-29",
    location: "RESLARC GROUP, Asokoro, FCT, Nigeria",
    photos: [
      {
        src: "/gallery/dsa-wksp/dsa-cp-0.jpeg",
        caption: "",
      },
      {
        src: "/gallery/dsa-wksp/dsa-cp-01.jpeg",
        caption: "",
      },
      {
        src: "/gallery/dsa-wksp/dsa-cp-02.jpeg",
        caption: "",
      },
      {
        src: "/gallery/dsa-wksp/dsa-cp-03.jpeg",
        caption: "",
      },
      {
        src: "/gallery/dsa-wksp/dsa-cp-04.jpeg",
        caption: "",
      },
      {
        src: "/gallery/dsa-wksp/dsa-cp-05.jpeg",
        caption: "",
      },
      {
        src: "/gallery/dsa-wksp/dsa-cp-06.jpeg",
        caption: "",
      },
      {
        src: "/gallery/dsa-wksp/dsa-cp-07.jpeg",
        caption: "",
      },
      {
        src: "/gallery/dsa-wksp/dsa-cp-08.jpeg",
        caption: "",
      },
      {
        src: "/gallery/dsa-wksp/dsa-cp-09.jpeg",
        caption: "",
      },
      {
        src: "/gallery/dsa-wksp/dsa-cp-11.jpeg",
        caption: "",
      },
      {
        src: "/gallery/dsa-wksp/dsa-cp-12.jpeg",
        caption: "",
      },
      {
        src: "/gallery/dsa-wksp/dsa-cp-13.jpeg",
        caption: "",
      },
      {
        src: "/gallery/dsa-wksp/dsa-cp-14.jpeg",
        caption: "",
      },
      {
        src: "/gallery/dsa-wksp/dsa-cp-15.jpeg",
        caption: "",
      },
      {
        src: "/gallery/dsa-wksp/dsa-cp-16.jpeg",
        caption: "",
      },
      {
        src: "/gallery/dsa-wksp/dsa-cp-17.jpeg",
        caption: "",
      },
      {
        src: "/gallery/dsa-wksp/dsa-cp-18.jpeg",
        caption: "",
      },
      {
        src: "/gallery/dsa-wksp/dsa-cp-20.jpeg",
        caption: "",
      },
      {
        src: "/gallery/dsa-wksp/dsa-cp-21.jpeg",
        caption: "",
      },
      {
        src: "/gallery/dsa-wksp/dsa-cp-22.jpeg",
        caption: "",
      },
      {
        src: "/gallery/dsa-wksp/dsa-cp-23.jpeg",
        caption: "",
      },
    ],
  },
  {
    slug: "USGIF-2026",
    title: "The USGIF GEOINT Symposium 2026",
    category: "Events",
    description:
      "GIFON participated at the United States Geospatial Intelligence Foundation (USGIF) GEOINT Symposium 2026, where they delved into the critical role of geospatial intelligence in building a secure future in Aurora, Colorado.",
    date: "May 3-6, 2026",
    location: "Gaylord Rockies Resort & Convention Center, Aurora, CO",
    photos: [
      {
        src: "/gallery/usgif26/gifon-usgif1.jpg",
        caption:
          "The Founder, Dr AA. Usman recognized and honored with the USGIF GOLD COIN by the Chief Executive of the United States Geospatial Intelligence Foundation (USGIF) Ronda Schrenk",
      },
      {
        src: "/gallery/usgif26/gifon-usgif2.jpg",
        caption:
          "The Founder, Dr AA. Usman recognized and honored with the USGIF GOLD COIN by the Chief Executive of the United States Geospatial Intelligence Foundation (USGIF) Ronda Schrenk",
      },
      {
        src: "/gallery/usgif26/gifon-usgif3.jpg",
        caption:
          "The Founder, Dr AA. Usman recognized and honored with the USGIF GOLD COIN by the Chief Executive of the United States Geospatial Intelligence Foundation (USGIF) Ronda Schrenk",
      },
      { src: "/gallery/usgif26/gifon-usgif26.jpg", caption: "" },
      { src: "/gallery/usgif26/gifon-usgif26b.jpg", caption: "" },
      { src: "/gallery/usgif26/gifon-usgif26c.jpg", caption: "" },
      { src: "/gallery/usgif26/gifon-usgif26d.jpg", caption: "" },
      { src: "/gallery/usgif26/gifon-usgif26e.jpg", caption: "" },
      { src: "/gallery/usgif26/gifon-usgif26f.jpg", caption: "" },
      { src: "/gallery/usgif26/gifon-usgif26.jpg", caption: "" },
    ],
  },
  //   {
  //   slug: "inec-certification",
  //   title: "INEC Staff Certification Training",
  //   category: "Training",
  //   description:
  //     "The CEO presenting certificates to staff of INEC after a training session at our RESLARC Academy",
  //   date: "2010–2012",
  //   location: "RESLARC GROUP, Asokoro, FCT, Nigeria",
  //   photos: [
  //     { src: "/gallery/tct/webpic-61.jpg", caption: "F" },
  //   ],
  // },
]
