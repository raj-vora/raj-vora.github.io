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
      <h3 className="flex gap-1 font-medium text-xl font-titleFont">
        Full Stack Engineer
        <a href="https://url.rajvora.tech/hmn" target="_blank"><span className="text-textGreen tracking-wide">@Human Motor Neuroscience Lab</span></a>
      </h3>
      <p className="text-sm mt-1 font-medium text-textDark">
        February 2024 - present
      </p>
      <ul className="mt-6 flex flex-col gap-3">
        <li className="text-base flex gap-2 text-textDark">
          <span className="text-textGreen mt-1"><TiArrowForward /></span>
          <span>
            Built and owned <span className="text-textGreen inline">Next.js</span> dashboards to model, and visualize research data, cutting hypothesis validation time by <span className="text-textGreen inline">30%</span>
          </span>
        </li>

        <li className="text-base flex gap-2 text-textDark">
          <span className="text-textGreen mt-1"><TiArrowForward /></span>
          <span>
            Automated multiple <span className="text-textGreen inline">Python</span> workflows to analyze voice data, reducing data prep and analysis time by <span className="text-textGreen inline">70%</span>.
          </span>
        </li>

        <li className="text-base flex gap-2 text-textDark">
          <span className="text-textGreen mt-1"><TiArrowForward /></span>
          <span>
            Shipped <span className="text-textGreen inline">4 Flutter</span> cross platform apps in the field, increasing capture efficiency by <span className="text-textGreen inline">40%</span> and improving data quality.
          </span>
        </li>

        <li className="text-base flex gap-2 text-textDark">
          <span className="text-textGreen mt-1"><TiArrowForward /></span>
          <span>
            Streamlined <span className="text-textGreen inline">MATLAB</span> pipelines for biomedical datasets, increasing data processing efficiency by <span className="text-textGreen inline">60%</span>.
          </span>
        </li>

        <li className="text-base flex gap-2 text-textDark">
          <span className="text-textGreen mt-1"><TiArrowForward /></span>
          <span>
            Crafted user-centric, responsive mobile interfaces in <span className="text-textGreen inline">Figma</span>, driving a <span className="text-textGreen inline">60%</span> improvement in overall user experience.
          </span>
        </li>
      </ul>
    </motion.div>
  );
};

export default HMN;
