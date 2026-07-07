import { feedbackMessageClasses } from "../../constants/componentClasses";

const variantClassMap = {
  info: feedbackMessageClasses.info,
  error: feedbackMessageClasses.error,
};

export default function FeedbackMessage({ variant = "info", children }) {
  return (
    <p className={`${feedbackMessageClasses.base} ${variantClassMap[variant]}`}>
      {children}
    </p>
  );
}
