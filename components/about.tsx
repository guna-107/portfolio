// client-side component
"use client";

// Import necessary dependencies and components.
import { motion } from "framer-motion";

import { useSectionInView } from "@/lib/hooks";

import SectionHeading from "./section-heading";

// Define the About component.
const About = () => {
  // Use the useSectionInView custom hook to track when the "About" section is in view.
  const { ref } = useSectionInView("About");

  // Return the About section, which uses framer-motion for animations.
  return (
    <motion.section
      ref={ref}
      id="about"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.175 }}
      className="mb-28 max-w-[45rem] text-center leading-8 sm:mb-40 scroll-mt-28"
    >
      {/* Display the section heading for "About me." */}
      <SectionHeading>About me</SectionHeading>

      {/* Display a paragraph with information about the user's background and interests. */}
      <p className="mb-3">
        AWS Cloud Practitioner with foundation in Data Science, Machine
        Learning, and Cloud Computing and a background in Pharmaceutical
        Technology and Quality Assurance. Certified through AWS re/Start an
        AI programmer, with hands-on experience in core AWS services and
        Python-based AI/ML development, and data analytics workflows.
        Passionate about leveraging cloud technologies to optimize data-driven
        applications in healthcare, life sciences and deploying intelligent
        models using AWS infrastructure.
      </p>

      {/* Display another paragraph about the user's interests and hobbies. */}
      <p>
       
      </p>
    </motion.section>
  );
};

// Export the About component.
export default About;
