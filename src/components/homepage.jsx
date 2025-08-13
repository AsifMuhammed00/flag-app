import React, { useEffect, useState } from "react";
import { Carousel, Container, Row, Col, Button } from "react-bootstrap";
import "./homepage.css";
import placeholder from "../assets/Placeholder.jpg";
import CustomCarousel from "./curousel";
import { useSelector, useDispatch } from "react-redux";
import {
  fetchCountries,
  setSelectedRegion,
  loadMore,
} from "../features/countriesSlice";
import Loader from "../reusables/loader";
import countryPlaceholder from "../assets/countryPlaceholder.png";
import ErrorHandler from "../reusables/error";
import AlertHandler from "../reusables/alert";

const Homepage = () => {
  const dispatch = useDispatch();
  const [alertText, setAlertText] = useState("");

  const { list, status, error, selectedRegion, all, page, perPage } =
    useSelector((state) => state.countries);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchCountries());
    }
  }, [status, dispatch, selectedRegion]);

  const handleFilterClick = (region) => {
    dispatch(setSelectedRegion(region));
    dispatch(fetchCountries(region));
    setAlertText(`Region changed to ${region}`);
    setTimeout(() => setAlertText(""), 3000);
  };

  const handleLoadMore = () => {
    dispatch(loadMore());
  };

  // if (status === "loading") return <p>Loading...</p>;
  // if (status === "failed") return <p>Error: {error}</p>;

  return (
    <div className="countries-page">
      {alertText && <AlertHandler alertText={alertText} />}
      {/* Header */}
      <header className=" d-flex justify-content-between page-header">
        <div>
          <span className="fs-3 fw-bold">Countries</span>
        </div>
        <div>
          <nav className="filters-nav d-none d-md-block">
            <ul className=" position-relative">
              {["All", "Asia", "Europe"].map((region, i) => {
                const firstItemStyle =
                  i === 0
                    ? { width: 26, position: "absolute", left: "-25px" }
                    : {};

                return (
                  <li
                    key={region}
                    style={firstItemStyle}
                    className={selectedRegion === region ? "active" : ""}
                    onClick={() => handleFilterClick(region)}
                  >
                    {region}
                  </li>
                )
              })}
            </ul>
          </nav>
          <div className="hamburger-icon">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </header>
      <div className="welcome-section">
        <div className="welcome-line welcome-line-left"></div>
        <div className="welcome-heading-wrapper">
          <h4 className="welcome-heading">WELCOME</h4>
        </div>
        <div className="welcome-line welcome-line-right"></div>
      </div>
      <div className="mobile-welcome-only">
        <div className="mobile-line-top"></div>
        <h2 className="mobile-welcome-heading">WELCOME</h2>
        <div className="mobile-line-bottom"></div>
      </div>
      <Container fluid className="carousel-section">
        <Row>
          <Col xs={12} md={4} className="order-1 order-md-2 pe-0 ps-0">
            <div className="side-frame">
              <img className="placeholder-img" src={placeholder} alt="" />
            </div>
          </Col>

          <Col xs={12} md={8} className="order-2 order-md-1 ps-0 pe-md-3 pe-0">
            {/* <Carousel
                            indicators={true}
                            interval={null}
                            className="custom-carousel"
                        >
                            <Carousel.Item>
                                <div className="carousel-placeholder">
                                    <img className='placeholder-img'
                                        src={placeholder}
                                        alt=""
                                    />
                                </div>
                            </Carousel.Item>
                            <Carousel.Item>
                                <div className="carousel-placeholder"><img className='placeholder-img'
                                    src={placeholder}
                                    alt=""
                                /></div>
                            </Carousel.Item>
                            <Carousel.Item>
                                <div className="carousel-placeholder"><img className='placeholder-img'
                                    src={placeholder}
                                    alt=""
                                /></div>
                            </Carousel.Item>
                        </Carousel> */}
            <CustomCarousel />
          </Col>
        </Row>
      </Container>

      {/* Country cards */}
      <Container className="cards-section">
        <Row>
          {status === "loading" ? (
            <Loader loaderText={"Fetching Countries"} />
          ) : status === "failed" ? (
            <ErrorHandler errorText={"Something went wrong!"} />
          ) : (
            list.map((c, idx) => (
              <Col xs={12} lg={6} key={idx} className={`card-wrapper`}>
                <div
                  className={`country-card ${idx % 2 === 0 ? "card-margin" : ""
                    }`}
                >
                  <div className="image-placeholder">
                    <img src={c.flag} alt={`${c.name} flag`} />
                  </div>
                  <div className="country-info">
                    <h6 className="text-truncate mb-0">{c.name}</h6>
                    <span>{c.region}</span>
                  </div>
                </div>
              </Col>
            ))
          )}
        </Row>
      </Container>

      {/* Load More */}
      {list.length < all.length && (
        <div className="text-center btn-wrapper">
          <button className="load-more-btn" onClick={handleLoadMore}>
            Load more
          </button>
        </div>
      )}

      {/* Footer */}
      <footer className="page-footer">
        <div
          className="socials d-flex justify-content-center gap-3"
          role="list"
          aria-label="Social sign in"
        >
          <button className="social-btn" aria-label="Sign in with Google">
            G
          </button>
          <button className="social-btn" aria-label="Sign in with Facebook">
            f
          </button>
          <button className="social-btn" aria-label="Sign in with LinkedIn">
            in
          </button>
          <button className="social-btn" aria-label="Sign in with Twitter">
            t
          </button>
        </div>
        <p className="footer-text">Example@email.com</p>
        <p className="footer-text m-0">
          Copyright © 2025. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default Homepage;
