import { TiArrowForward } from "react-icons/ti";
import { motion } from "framer-motion";

const Somaiya = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.1 }}
      className="w-full"
    >
      <h3 className="text-xl font-semibold">
        Android Development Intern
        <span className="block md:inline text-purple md:ml-1">@Somaiya PWD Center</span>
      </h3>
      <p className="text-sm mt-1 font-medium text-textDark">
        March 2019 - July 2019
      </p>
      <ul className="mt-6 flex flex-col gap-3">
        <li className="text-base flex gap-2 text-textDark">
          <span className="text-purple mt-1">
            <TiArrowForward />
          </span>
          Led a team of <span className="text-purple inline font-bold">3</span> to develop an application that benefits <span className="text-purple inline font-bold">15%</span> of the differently abled population.
        </li>
        <li className="text-base flex gap-2 text-textDark">
          <span className="text-purple mt-1">
            <TiArrowForward />
          </span>
          Created Android Application for color-blind people to assist in selecting their daily outfits.
        </li>
        <li className="text-base flex gap-2 text-textDark">
          <span className="text-purple mt-1">
            <TiArrowForward />
          </span>
          Deployed a <span className="text-purple inline font-bold">Python</span> API to analyze camera images and identify the predominant color from a dataset of <span className="text-purple inline font-bold">150</span> colors.
        </li>
        <li className="text-base flex gap-2 text-textDark">
          <span className="text-purple mt-1">
            <TiArrowForward />
          </span>
          Presented technical paper titled &quot;Colour Detection and Outfit Planning Application for Visually Challenged&quot; at the National Conference on Disability, Accessibility, Inclusion, and Well-being 2019.
        </li>
      </ul>
    </motion.div>
  );
};

export default Somaiya;
