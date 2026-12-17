import styles from "./Social.module.scss";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faXTwitter,
  faLinkedin,
  faGithub,
} from "@fortawesome/free-brands-svg-icons";

const socialList = [
  { name: "X", href: "https://x.com/miku_starfall", icon: faXTwitter },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/miku-higashio-b00463240/",
    icon: faLinkedin,
  },
  { name: "GitHub", href: "https://github.com/miku-shio", icon: faGithub },
];

export const Social = () => {
  return (
    <ul className={styles.root}>
      {socialList.map((item) => (
        <li key={item.name}>
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${item.name} (opens in a new tab)`}
          >
            <FontAwesomeIcon icon={item.icon} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
};
