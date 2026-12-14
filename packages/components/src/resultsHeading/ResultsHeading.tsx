import { I18nextProvider, useTranslation } from "react-i18next";
import HeadingGroup from "../headingGroup/HeadingGroup";
import i18n from "../i18n";
import Paragraph from "../paragraph/Paragraph";
import FilterBadges, { type FilterBadgesProps } from "./FilterBadges";
import styles from "./ResultsHeading.module.css";

export interface ResultsHeadingProps extends FilterBadgesProps {
  /** Number of results of the current search and filters */
  totalCount: number;
  /** i18n context of the result texts: `filtered` when filters are selected, otherwise `all` */
  context: "filtered" | "all";
}

/**
 * Heading of the results, with the current filters and the number of results.
 */
const ResultsHeading = ({
  totalCount,
  context,
  ...badgesProps
}: ResultsHeadingProps) => {
  const { t } = useTranslation();

  return (
    <HeadingGroup
      className={styles.headingResults}
      title={t("components.search-results", { context })}
      level={2}
    >
      <FilterBadges {...badgesProps} />
      <Paragraph role="status">
        {t("components.search-results-amount", { context, amount: totalCount })}
      </Paragraph>
    </HeadingGroup>
  );
};

const TranslatedResultsHeading = (props: ResultsHeadingProps) => (
  <I18nextProvider i18n={i18n}>
    <ResultsHeading {...props} />
  </I18nextProvider>
);

export default TranslatedResultsHeading;
