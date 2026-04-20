export interface GalleryAlbum {
  slug: string
  title: string
  category: string
  description: string
  date?: string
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
    description:
      "The CEO conducting Trainings at our RESLARC Tiger Centre",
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
      { src: "/gallery/naic/webpic-NAIC.jpg", caption: "The CEO in the middle of a training session" },
      { src: "/gallery/naic/webpic-1.jpg", caption: "Participants taking notes during training" },
      { src: "/gallery/naic/webpic-2.jpg", caption: "Participants taking notes during training" },
      { src: "/gallery/naic/webpic-3.jpg", caption: "Geospatial photos used during training sessions" },
      { src: "/gallery/naic/webpic-4.jpg", caption: "Geospatial photos used during training sessions" },
      { src: "/gallery/naic/webpic-5.jpg", caption: "Geospatial photos used during training sessions" },
      { src: "/gallery/naic/webpic-6.jpg", caption: "Participants during training sessions" },
      { src: "/gallery/naic/webpic-7.jpg", caption: "Participants during training sessions" },
      { src: "/gallery/naic/webpic-8.jpg", caption: "Participants during training sessions" },
      { src: "/gallery/naic/webpic-9.jpg", caption: "Participants during training sessions" },
      { src: "/gallery/naic/webpic-10.jpg", caption: "Participants during training sessions" },
      { src: "/gallery/naic/webpic-11.jpg", caption: "Participants during training sessions" },
      { src: "/gallery/naic/webpic-12.jpg", caption: "Participants during training sessions" },
      { src: "/gallery/naic/webpic-13.jpg", caption: "Participants during training sessions" },
      { src: "/gallery/naic/webpic-14.jpg", caption: "Participants during training sessions" },
      { src: "/gallery/naic/webpic-15.jpg", caption: "Participants during training sessions" },
      { src: "/gallery/naic/webpic-16.jpg", caption: "Participants during training sessions" },
      { src: "/gallery/naic/webpic-18.jpg", caption: "Participants during training sessions" },
      { src: "/gallery/naic/webpic-19.jpg", caption: "Geospatial Specialist in the middle of a training session" },
      { src: "/gallery/naic/webpic-20.jpg", caption: "Geospatial Specialist in the middle of a training session" },
      { src: "/gallery/naic/webpic-33.jpg", caption: "The CEO in the middle of a training session" },
      { src: "/gallery/naic/webpic-34.jpg", caption: "Participants during training sessions" },
      { src: "/gallery/naic/webpic-35.jpg", caption: "Participants during training sessions" },
      { src: "/gallery/naic/webpic-36.jpg", caption: "Participants during training sessions" },
      { src: "/gallery/naic/webpic-37.jpg", caption: "Participants during training sessions" },
      { src: "/gallery/naic/webpic-38.jpg", caption: "Participants during training sessions" },
      { src: "/gallery/naic/webpic-39.jpg", caption: "Participants during training sessions" },
      { src: "/gallery/naic/webpic-40.jpg", caption: "Participants during training sessions" },
      { src: "/gallery/naic/webpic-41.jpg", caption: "Participants during training sessions" },
      { src: "/gallery/naic/webpic-42.jpg", caption: "Participants during training sessions" },
      { src: "/gallery/naic/webpic-43.jpg", caption: "Participants during training sessions" },
      { src: "/gallery/naic/webpic-44.jpg", caption: "Participants during training sessions" },
      { src: "/gallery/naic/webpic-66.jpg", caption: "Participants during training sessions" },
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
      { src: "/gallery/inec-cert/webpic-inec.jpg", caption: "Presentation of Certificate to INEC staff by the CEO" },
      { src: "/gallery/inec-cert/webpic-45.jpg", caption: "CEO during training Session" },
      { src: "/gallery/inec-cert/webpic-46.jpg", caption: "Presentation of Certificate to INEC staff by the CEO" },
      { src: "/gallery/inec-cert/webpic-47.jpg", caption: "Presentation of Certificate to INEC staff by the CEO" },
      { src: "/gallery/inec-cert/webpic-48.jpg", caption: "Presentation of Certificate to INEC staff by the CEO" },
      { src: "/gallery/inec-cert/webpic-49.jpg", caption: "Presentation of Certificate to INEC staff by the CEO" },
      { src: "/gallery/inec-cert/webpic-50.jpg", caption: "Presentation of Certificate to INEC staff by the CEO" },
      { src: "/gallery/inec-cert/webpic-51.jpg", caption: "Presentation of Certificate to INEC staff by the CEO" },
      { src: "/gallery/inec-cert/webpic-52.jpg", caption: "Presentation of Certificate to INEC staff by the CEO" },
      { src: "/gallery/inec-cert/webpic-53.jpg", caption: "Presentation of Certificate to INEC staff by the CEO" },
      { src: "/gallery/inec-cert/webpic-54.jpg", caption: "Presentation of Certificate to INEC staff by the CEO" },
      { src: "/gallery/inec-cert/webpic-55.jpg", caption: "Presentation of Certificate to INEC staff by the CEO" },
      { src: "/gallery/inec-cert/webpic-56.jpg", caption: "Presentation of Certificate to INEC staff by the CEO" },
      { src: "/gallery/inec-cert/webpic-57.jpg", caption: "Presentation of Certificate to INEC staff by the CEO" },
      { src: "/gallery/inec-cert/webpic-58.jpg", caption: "Presentation of Certificate to INEC staff by the CEO" },
      { src: "/gallery/inec-cert/webpic-60.jpg", caption: "Presentation of Certificate to INEC staff by the CEO" },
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
