import './Alert.css';

const Alert = ({ type, message, onClose }) => {
  if (!message) return null;

  return (
    <div className={`alert-box alert-${type}`}>
      <span>{message}</span>
      <button className="alert-close" onClick={onClose}>
        &times;
      </button>
    </div>
  );
};

export default Alert;