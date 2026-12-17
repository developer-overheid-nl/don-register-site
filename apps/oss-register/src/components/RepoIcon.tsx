import i18n from "@developer-overheid-nl/don-register-components/i18n";
import clsx from "clsx";
import styles from "./RepoIcon.module.css";
import { getRepoProvider } from "./repoProviders";

const { t } = i18n;

export interface RepoIconProps {
  type?: string;
  url: string;
  name?: string;
  className?: string;
}

const providerLogoClass: Record<string, string | undefined> = {
  gitlab: styles.gitlabLogo,
  bitbucket: styles.bitbucketLogo,
};

export default function RepoIcon({
  type,
  url,
  name,
  className,
}: RepoIconProps) {
  const provider = getRepoProvider(url, type);

  if (!provider) {
    return null;
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={clsx(styles.repoLink, className)}
      aria-label={t("components.goto-name-on-site", {
        name,
        site: provider.name,
      })}
    >
      <img
        className={clsx(styles.repoLogo, providerLogoClass[provider.key])}
        src={provider.logo}
        alt={provider.alt}
        width="24"
        height="24"
      />
    </a>
  );
}
