function Loader({ loaderText }) {
  return (
    <div className="d-flex justify-content-center flex-column align-items-center">
      <div className="spinner-border" role="status">
        <span className="sr-only">Loading...</span>
      </div>
      <span style={{ fontFamily: "Noto Sans", fontWeight: 700}}>
        {loaderText}
      </span>
    </div>
  );
}

export default Loader;
