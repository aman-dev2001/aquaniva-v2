/**
 * Hero photography per page. Free-licence Unsplash photos (replace with your own before launch).
 * Each page gets its own set so heroes don't repeat across the site.
 */
import type { HeroImage } from "@/components/common/PageHero";

export const U = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=2400&q=80`;

export const heroImages = {
  about: [
    { src: U("1654346713091-dfe735b64017"), alt: "A wide freshwater pond fringed with tall grass", caption: "Healthy ponds start with healthy surroundings" },
    { src: U("1761529729790-b3cdcc25fe24"), alt: "Fishermen casting nets at dawn", caption: "Working alongside farming communities" },
    { src: U("1731552466010-55ac49726bc6"), alt: "A group of fish swimming in a pond", caption: "Fish raised the way nature intended" },
  ],
  solutions: [
    { src: U("1758535012952-67e5f5f133e7"), alt: "Fish-farm cages and a service boat on open water", caption: "Farm design and management" },
    { src: U("1758685848543-5c8ba81bc822"), alt: "A team testing water samples in a laboratory", caption: "Water quality and fish health" },
    { src: U("1519122295308-bdb40916b529"), alt: "Aerial view of fish-farm frames on water", caption: "Pond and cage development" },
  ],
  species: [
    { src: U("1510018572596-e40e2619b412"), alt: "A school of grey fish swimming together", caption: "Freshwater species for productive farms" },
    { src: U("1731552467185-aadc0dc27c7e"), alt: "Young fish in a rearing pond", caption: "Seed and fingerlings for stocking" },
    { src: U("1544551763-77ef2d0cfc6c"), alt: "Silver fish moving through clear water", caption: "Fast-growing, market-ready fish" },
  ],
  projects: [
    { src: U("1723134085909-19da487ac9bd"), alt: "Aerial view of a boat between fish-farm structures", caption: "Projects on the water" },
    { src: U("1770491525071-7b100e5233dc"), alt: "A boat beside circular fish pens", caption: "Infrastructure that lasts" },
    { src: U("1765721684901-bd596ae9b551"), alt: "Floats and buoys of an aquaculture installation", caption: "Practical, well-built installations" },
  ],
  gallery: [
    { src: U("1673200219645-72f5f55d248e"), alt: "Fish swimming just below the water surface", caption: "Life below the surface" },
    { src: U("1685853996091-f9b4fe630374"), alt: "Freshly harvested fish sorted into crates", caption: "Harvest day" },
    { src: U("1648039634122-af7c09a9d55e"), alt: "A small boat on calm water", caption: "Early mornings on the farm" },
    { src: U("1519523455862-675ed05f6fa4"), alt: "A shoal of fish in blue water", caption: "Shoals in motion" },
  ],
  products: [
    { src: U("1783408355128-c6a45a91c130"), alt: "Fresh freshwater fish on display", caption: "Fresh fish" },
    { src: U("1660680300128-f3436f8fa072"), alt: "Fish fry swimming in a group", caption: "Seed and fingerlings" },
    { src: U("1611214774777-3d997a9d0e35"), alt: "Fish on crushed ice", caption: "Handled cold, delivered fresh" },
  ],
  news: [
    { src: U("1649347173558-a305d7b8ff98"), alt: "A bunch of fish gathered in the water", caption: "Field notes and expert insights" },
    { src: U("1541441056316-443fff347c40"), alt: "Dark fish close to the water surface", caption: "Practical knowledge for farmers" },
  ],
  contact: [
    { src: U("1516741539888-96b4c96adf0c"), alt: "A school of fish in open water", caption: "We're here to help" },
    { src: U("1766716968228-692bb7564666"), alt: "Pond water with fish just beneath the surface", caption: "Talk to our aquaculture team" },
  ],
  privacy: [{ src: U("1766716968233-0f84f7226023"), alt: "Still pond water" }],
  terms: [{ src: U("1607629194532-53c98b8180da"), alt: "Hands holding freshly caught fish" }],
  notFound: [{ src: U("1577105106699-5c230ed0bd70"), alt: "Fish in a crate" }],
} satisfies Record<string, HeroImage[]>;

/** Water/pond backgrounds for each species detail hero (the specimen photo is shown in a card on top). */
export const speciesBackdrops: Record<string, string> = {
  rohu: U("1731552466010-55ac49726bc6"),
  catla: U("1519523455862-675ed05f6fa4"),
  mrigal: U("1731552466135-549d9f101794"),
  tilapia: U("1769771861175-2cdcdf5108db"),
  pangasius: U("1544551763-77ef2d0cfc6c"),
  "common-carp": U("1541441056316-443fff347c40"),
};
