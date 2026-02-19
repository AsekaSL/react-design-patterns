interface LoadingSpinnerProps {
    message: string;
}
const LoadingSpinner = ({message} : LoadingSpinnerProps) => {
  return (
    <div className="loading-container">
        <div className="spinner"></div>
        <p>{message}</p>
      </div>
  )
}

export default LoadingSpinner