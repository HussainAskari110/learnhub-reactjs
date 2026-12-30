import {
  Code2,
  GraduationCap,
  PanelsTopLeft,
  Terminal,
} from "lucide-react";
import profileImage from "./assets/profile.png";
import { CardsSection } from "./components/CardsSection";
import { FeaturesListing } from "./components/FeaturesListing";
import { Footer } from "./components/Footer";
import { HeroBanner } from "./components/HeroBanner";
import { Navbar } from "./components/Navbar";
import { ProductBanner } from "./components/ProductBanner";
import { SkillsSection } from "./components/SkillsSection";
import { StudentInformation } from "./components/StudentInformation";
import { StudentInformationUpdated } from "./components/StudentInformationUpdated";
import { ProductListApi } from "./components/ProductListApi";
import { StudentListApi } from "./components/StudentListApi";
import { ContactForm } from "./components/ContactForm";

const cards = [
  {
    icon: PanelsTopLeft,
    title: "Web Development",
    description:
      "A space to showcase web technologies and interface work from coursework.",
  },
  {
    icon: Terminal,
    title: "Programming Skills",
    description:
      "Highlight the languages, tools, and programming concepts you have studied.",
  },
  {
    id: "projects",
    icon: Code2,
    title: "Software Projects",
    description:
      "Add course assignments, personal builds, and a short note about your role.",
  },
  {
    icon: GraduationCap,
    title: "Education",
    description:
      "Update this card with your programme, institution, and current academic details.",
  },
];

function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900">
      <Navbar portfolioName="Syed Hussain Askari Naqvi" />
      <main>
        <HeroBanner
          name="Syed Hussain Askari Naqvi"
          title="Computer Science Student"
          description="Welcome to my personal portfolio. This is a place to share what I am learning, the projects I work on, and my journey as a computer science student."
          image={profileImage}
          projectsButtonText="View Projects"
          contactButtonText="Contact Me"
          studentLabel="Web Engineering Lab · Task 9"
        />
        <SkillsSection />
        <StudentInformation
          studentName="Syed Hussain Askari Naqvi"
          studentId="65868"
          studentDepartment="Computer Science"
          studentDescription="Computer Science student learning programming and web development through coursework."
          studentCourses={["Web Engineering Lab"]}
        />
        <StudentInformationUpdated
          studentName="Syed Hussain Askari Naqvi"
          studentId="65868"
          studentDepartment="4"
          studentDescription="ent through coursework."
          studentCourses={["Web  Lab"]}
        />
        <ProductListApi />
        <StudentListApi />
        <ContactForm />
        <CardsSection
          title="Learning, building, and growing."
          description="Explore the areas of my studies and the work I will add as my experience grows. The details below are editable placeholders."
          cards={cards}
        />
        <section
          aria-labelledby="product-preview-title"
          className="border-t border-slate-200 bg-slate-50 px-5 py-16 sm:px-8 sm:py-20"
        >
          <div className="mx-auto max-w-7xl">
            <h2
              className="mb-8 text-3xl font-bold tracking-tight text-teal-950"
              id="product-preview-title"
            >
              Product component preview
            </h2>
            <div className="rounded-3xl bg-white p-6 shadow-sm sm:p-8">
              <ProductBanner />
            </div>
            <div className="mt-10">
              <FeaturesListing />
            </div>
          </div>
        </section>
      </main>
      <Footer
        name="Syed Hussain Askari Naqvi"
        studentId="65868"
        classId="120768"
        course="Web Engineering Lab"
        labTask="9"
        email="hussainaskari000@gmail.com"
      />
    </div>
  );
}

export default App;
