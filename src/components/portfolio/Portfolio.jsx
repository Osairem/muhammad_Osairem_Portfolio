import Projects from "./Projects";
import card1 from "../../assets/images/portfolio-images/card-1.png";
import card2 from "../../assets/images/portfolio-images/card-2.png";
import card3 from "../../assets/images/portfolio-images/card-3.png";
import card4 from "../../assets/images/portfolio-images/card-4.png";


const projectData = [
  {
    id: 1,
    image: card1,
    category: "WEB DEVELOPMENT",
    title: "Osprey Shipping Website",
    description:
      "A professional corporate website developed for a shipping and logistics company, focused on clean layout, clear service presentation, and responsive design across all devices.",
    link: "https://osprey-shipping.com/",
  },
  {
    id: 2,
    image: card2,
    category: "WEB DEVELOPMENT",
    title: "Cable Internet USA",
    description:
      "A modern business website designed to present internet and connectivity services with a user-friendly structure, strong visual hierarchy, and performance-focused frontend development.",
    link: "https://www.cableinternetusa.com/",
  },
  {
    id: 3,
    image: card3,
    category: "WEB DEVELOPMENT",
    title: "Linus International",
    description:
      "A corporate website built for an international company, emphasizing clean UI, structured content, responsive layouts, and a professional digital presence.",
    link: "https://linusinternational.com/",
  },
  {
    id: 4,
    image: card4,
    category: "FINAL YEAR PROJECT",
    title: "Tourism Management System – KPK",
    description:
      "A tourism-focused web application developed as a Final Year Project, designed to promote tourism in Khyber Pakhtunkhwa by presenting destinations, travel information, and user-friendly navigation.",
    link: "#",
  },
];


const Portfolio = () => {
  return (
    <div
      className="content mt-10 md:mt-15 xl:mt-25 mb-10 md:mb-25 max-xxl:p-2"
      id="portfolio"
    >
      <div className="xl:mb-17.5 mb-5">
        <div className="max-sm:px-2 text-center mx-auto max-w-144.25">
          <p className="section-title">Portfolio</p>
          <p className="font-normal text-[18px] max-sm:text-[14px] pt-6 text-gray-400">
            Here is a selection of my recent projects, highlighting my experience in
            building modern, responsive, and user-friendly web applications.
          </p>

        </div>
      </div>
      <div className="mx-auto flex justify-center">
        <div className="grid xl:grid-cols-3 md:grid-cols-2 gap-6">
          {projectData.map((data, index) => (
            <Projects data={data} key={index} />
          ))}
        </div>
      </div>
      {/* <div className="text-center">
        <a
          href="#!"
          className="btn btn-primary py-3 px-6 mt-12.5 text-center text-[16px] font-semibold"
        >
          More Project
        </a>
      </div> */}
    </div>
  );
};

export default Portfolio;
