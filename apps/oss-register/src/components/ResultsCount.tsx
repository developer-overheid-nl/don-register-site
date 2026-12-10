import { Paragraph } from "@developer-overheid-nl/don-register-components";
import i18n from "@developer-overheid-nl/don-register-components/i18n";
import { useStore } from "@nanostores/react";
import "../helpers/registerAppTranslations";
import { useResultsContext } from "../helpers/useResultsContext";
import { $pagination } from "../store/repositories";

const { t } = i18n;

/**
 * Number of results, kept in line with the store after filters or sorting change client-side.
 */
const ResultsCount = () => {
  const pagination = useStore($pagination);
  const context = useResultsContext();

  return (
    <Paragraph role="status">
      {t("components.search-results-amount", {
        context,
        amount: pagination?.headers.totalCount ?? 0,
      })}
    </Paragraph>
  );
};

export default ResultsCount;
