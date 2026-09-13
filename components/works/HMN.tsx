import { motion } from "framer-motion";
import { TiArrowForward } from "react-icons/ti";

const HMN = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.1 }}
      className="w-full"
    >
      <h3 className="text-xl font-semibold">
        Full Stack Engineer
        {/* This span will be a new line on mobile and on the same line on desktop */}
        <span className="block md:inline text-purple md:ml-1">
          <a href="https://url.rajvora.tech/hmn" target="_blank">
            @Human Motor Neuroscience Lab
          </a>
        </span>
      </h3>
      <p className="text-sm mt-1 font-medium text-textDark">
        February 2024 - present
      </p>
      <ul className="mt-6 flex flex-col gap-3">
        <li className="text-base flex gap-2 text-textDark">
          <span className="text-purple mt-1"><TiArrowForward /></span>
          <span>
            Built and owned <span className="text-purple inline font-bold">Next.js</span> dashboards to model, and visualize research data, cutting hypothesis validation time by <span className="text-purple inline font-bold">30%</span>.
          </span>
        </li>

        <li className="text-base flex gap-2 text-textDark">
          <span className="text-purple mt-1"><TiArrowForward /></span>
          <span>
            Automated multiple <span className="text-purple inline font-bold">Python</span> workflows to analyze voice data, reducing data prep and analysis time by <span className="text-purple inline font-bold">70%</span>.
          </span>
        </li>

        <li className="text-base flex gap-2 text-textDark">
          <span className="text-purple mt-1"><TiArrowForward /></span>
          <span>
            Shipped <span className="text-purple inline font-bold">4 Flutter</span> cross platform apps in the field, increasing capture efficiency by <span className="text-purple inline font-bold">40%</span> and improving data quality.
          </span>
        </li>

        <li className="text-base flex gap-2 text-textDark">
          <span className="text-purple mt-1"><TiArrowForward /></span>
          <span>
            Streamlined <span className="text-purple inline font-bold">MATLAB</span> pipelines for biomedical datasets, increasing data processing efficiency by <span className="text-purple inline font-bold">60%</span>.
          </span>
        </li>

        <li className="text-base flex gap-2 text-textDark">
          <span className="text-purple mt-1"><TiArrowForward /></span>
          <span>
            Crafted user-centric, responsive mobile interfaces in <span className="text-purple inline font-bold">Figma</span>, driving a <span className="text-purple inline font-bold">60%</span> improvement in overall user experience.
          </span>
        </li>
      </ul>
    </motion.div>
  );
};

export default HMN;
