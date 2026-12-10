import { TiArrowForward } from "react-icons/ti";
import { motion } from "framer-motion";
const Medianet = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.1 }}
      className="w-full"
    >
      <h3 className="text-xl font-semibold">
        Web Application Developer
        <a href="https://media.net" target="_blank"><span className="text-purple block md:inline md:ml-1">@media.net</span></a>
      </h3>
      <p className="text-sm mt-1 font-medium text-textDark">
        January 2022 - Jul 2022
      </p>
      <ul className="mt-6 flex flex-col gap-3">
        <li className="text-base flex gap-2 text-textDark">
          <span className="text-purple mt-1">
            <TiArrowForward />
          </span>
          <span>
            Slashed page load by <span className="text-purple inline font-bold">800ms</span> by overhauling <span className="text-purple inline font-bold">Redis</span> caching and limiting staleness via event-driven orchestration.
          </span>
        </li>
        <li className="text-base flex gap-2 text-textDark">
          <span className="text-purple mt-1">
            <TiArrowForward />
          </span>
          <span>
            Boosted log availability/integrity by <span className="text-purple inline font-bold">25%</span> by instrumenting <span className="text-purple inline font-bold">Kafka</span>-backed log observability for faster incident diagnosis.
          </span>
        </li>
        <li className="text-base flex gap-2 text-textDark">
          <span className="text-purple mt-1">
            <TiArrowForward />
          </span>
          <span>
            Cut first paint and page load time by <span className="text-purple inline font-bold">50%</span> by refactoring the <span className="text-purple inline font-bold">API proxy service</span> and optimizing client–API interactions.
          </span>
        </li>
        <li className="text-base flex gap-2 text-textDark">
          <span className="text-purple mt-1">
            <TiArrowForward />
          </span>
          <span>
            Grew ad revenue by <span className="text-purple inline font-bold">20%</span> by accelerating the pixel tracking workflow using <span className="text-purple inline font-bold">Logstash and Spring Boot</span>.
          </span>
        </li>
      </ul>
      <br />
      <h3 className="flex gap-1 font-medium text-xl font-titleFont">
        Associate Web Developer
        <span className="text-purple tracking-wide">@media.net</span>
      </h3>
      <p className="text-sm mt-1 font-medium text-textDark">
        January 2021 - December 2021
      </p>
      <ul className="mt-6 flex flex-col gap-3">
        <li className="text-base flex gap-2 text-textDark">
          <span className="text-purple mt-1">
            <TiArrowForward />
          </span>
          <span>
            Provisioned <span className="text-purple inline font-bold">6 Kubernetes</span> clusters for APIs/backends, cutting downtime by <span className="text-purple inline font-bold">20%</span>.
          </span>
        </li>
        <li className="text-base flex gap-2 text-textDark">
          <span className="text-purple mt-1">
            <TiArrowForward />
          </span>
          <span>
            Spearheaded <span className="text-purple inline font-bold">Spring and Elasticsearch</span> pipelines, boosting stream throughput by <span className="text-purple inline font-bold">30%</span> and ad ops efficiency.
          </span>
        </li>
        <li className="text-base flex gap-2 text-textDark">
          <span className="text-purple mt-1">
            <TiArrowForward />
          </span>
          <span>
            Modernized <span className="text-purple inline font-bold">CakePHP</span> from singleton to factory pattern, shorter load time by <span className="text-purple inline font-bold">500ms</span> and increasing revenue by <span className="text-purple inline font-bold">10%</span>.
          </span>
        </li>
        <li className="text-base flex gap-2 text-textDark">
          <span className="text-purple mt-1">
            <TiArrowForward />
          </span>
          <span>
            Administered a hybrid <span className="text-purple inline font-bold">WordPress/PHP</span> platform across <span className="text-purple inline font-bold">700+</span> ad-driven sites; coordinated microservice architecture for <span className="text-purple inline font-bold">Laravel</span> properties.
          </span>
        </li>

      </ul>
    </motion.div>
  );
};

export default Medianet;
