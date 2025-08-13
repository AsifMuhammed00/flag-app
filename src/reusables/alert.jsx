function AlertHandler({ alertText }) {
  return (
    <div className="toast-container position-fixed bottom-0 end-0 p-3">
      <div
        className="toast show align-items-center text-bg-success border-0"
        role="alert"
      >
        <div className="d-flex">
          <div className="toast-body">{alertText}</div>
        </div>
      </div>
    </div>
  );
}

export default AlertHandler;
