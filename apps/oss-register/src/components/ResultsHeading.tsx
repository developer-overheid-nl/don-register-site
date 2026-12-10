import { HeadingGroup } from "@developer-overheid-nl/don-register-components";
import i18n from "@developer-overheid-nl/don-register-components/i18n";
import "../helpers/registerAppTranslations";
import { useResultsContext } from "../helpers/useResultsContext";
import FilterBadges from "./FilterBadges";
import ResultsCount from "./ResultsCount";
import styles from "./ResultsHeading.module.css";

const { t } = i18n;

/**
 * Heading of the results with the current filters and the number of results. All follow the store.
 */
const ResultsHeading = () => {
  const context = useResultsContext();

  return (
    <HeadingGroup
      className={styles.headingResults}
      title={t("components.search-results", { context })}
      level={2}
    >
      <FilterBadges />
      <ResultsCount />
    </HeadingGroup>
  );
};

export default ResultsHeading;
