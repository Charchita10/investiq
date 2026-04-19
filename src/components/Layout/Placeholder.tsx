import styles from "./Placeholder.module.css";

interface Props {
  title: string;
  description: string;
  comingSoon?: string;
}

export function Placeholder({ title, description, comingSoon }: Props) {
  return (
    <div className={styles.container}>
      <div className={styles.badge}>Coming soon</div>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.description}>{description}</p>
      {comingSoon && (
        <div className={styles.preview}>
          <p className={styles.previewLabel}>What you'll be able to do:</p>
          <p className={styles.previewText}>{comingSoon}</p>
        </div>
      )}
    </div>
  );
}
