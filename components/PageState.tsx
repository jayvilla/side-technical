import styles from "./PageState.module.css";

interface PageStateProps {
  title: string;
  message?: string;
}

interface ErrorStateProps extends PageStateProps {
  onRetry: () => void;
  isRetrying: boolean;
}

export function LoadingState({ title, message }: PageStateProps) {
  return (
    <div className={styles.state} aria-live="polite" aria-busy="true">
      <div className={styles.skeleton} aria-hidden="true" />
      <div>
        <p className={styles.title}>{title}</p>
        {message ? <p className={styles.message}>{message}</p> : null}
      </div>
    </div>
  );
}

export function EmptyState({ title, message }: PageStateProps) {
  return (
    <div className={styles.state}>
      <p className={styles.title}>{title}</p>
      {message ? <p className={styles.message}>{message}</p> : null}
    </div>
  );
}

export function ErrorState({
  title,
  message,
  onRetry,
  isRetrying,
}: ErrorStateProps) {
  return (
    <div className={styles.state} role="alert">
      <p className={styles.title}>{title}</p>
      {message ? <p className={styles.message}>{message}</p> : null}
      <button
        type="button"
        className={styles.retryButton}
        disabled={isRetrying}
        onClick={onRetry}
      >
        {isRetrying ? "Retrying..." : "Try again"}
      </button>
    </div>
  );
}
