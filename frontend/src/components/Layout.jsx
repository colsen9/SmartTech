import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";

// Import images
import phoneImage from "../assets/images/phones.webp";
import accessImage from "../assets/images/accessories.jpg"
import laptopImage from "../assets/images/laptops.png";
import phoneBanner from "../assets/images/phoneBanner.jpg";
import laptopBanner from "../assets/images/laptopBanner.avif";
import phone1Image from "../assets/images/phone1.jpg";
import phone2Image from "../assets/images/phone2.avif";
import phone3Image from "../assets/images/phone3.jpg";
import lap1Image from "../assets/images/lap1.jpeg";
import lap2Image from "../assets/images/lap2.jpg";
import lap3Image from "../assets/images/lap3.webp";
import caro1Image from "../assets/images/caro1.jpg";
import caro2Image from "../assets/images/caro2.png";
import caro3Image from "../assets/images/caro3.png";

const Layout = () => {
  const [searchText, setSearchText] = useState("");
  const [showSearchResult, setShowSearchResult] = useState(false);

  const handleSearchClick = (e) => {
    e.preventDefault();
    setShowSearchResult(true);
  };

  if (showSearchResult) {
    return (
      <div style={{ textAlign: "center", marginTop: "20%" }}>
        {searchText ? <h1>Results for "{searchText}"</h1> : <h1>No results found</h1>}
      </div>
    );
  }

  const phones = [
    { src: phone1Image, name: "iPhone 16 Pro", price: "From 4,199", link: "/Climatiseur" },
    { src: phone2Image, name: "Samsung Galaxy", price: "From 5,199", link: "/Climatiseur" },
    { src: phone3Image, name: "Google Phone", price: "From 6,299", link: "/Climatiseur" },
  ];

  const laptops = [
    { src: lap1Image, name: "MacBook", price: "From 6,599", link: "/Tv" },
    { src: lap2Image, name: "Asus Laptop", price: "From 7,199", link: "/Tv" },
    { src: lap3Image, name: "Chromebook", price: "From 8,399", link: "/Tv" },
  ];

  return (
    <>
      {/* Helmet for SEO */}
      <Helmet>
        <title>Best Electronics: Phones, Laptops, and Accessories at Affordable Prices</title>
        <meta name="description" content="Discover unbeatable deals on Climatiseurs, TVs, and Laptops. Shop the latest electronics with high-quality performance and competitive prices, perfect for every need." />
        <meta name="keywords" content="Climatiseur, TVs, Laptops, Electronics, Affordable Deals, Best Electronics, Top-quality Electronics, Best Laptop Deals, Buy TVs Online, Best Climatiseurs" />
        <meta name="robots" content="index, follow" />
        <meta property="og:title" content="Best Electronics: Climatiseurs, TVs, and Laptops at Affordable Prices" />
        <meta property="og:description" content="Shop the best electronics including Climatiseurs, TVs, and Laptops at unbeatable prices. Quality guaranteed for every product." />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="URL_TO_AN_IMAGE_THAT_REPRESENTS_YOUR_PAGE" />
        <meta property="og:url" content="YOUR_PAGE_URL" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Best Electronics: Climatiseurs, TVs, and Laptops at Affordable Prices" />
        <meta name="twitter:description" content="Shop the best electronics including Climatiseurs, TVs, and Laptops at unbeatable prices." />
        <meta name="twitter:image" content="URL_TO_AN_IMAGE_THAT_REPRESENTS_YOUR_PAGE" />
        <link rel="canonical" href="YOUR_PAGE_URL" />
      </Helmet>

      {/* Styles Inline */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&display=swap');

        .layout-container {
          max-width: 1440px;
          margin: 0 auto;
          padding: 20px;
          font-family: 'Roboto', sans-serif;
          background-color: #f9f9f9;
          color: #333;
        }

        h2 {
          font-size: 2.5rem;
          font-weight: 700;
          margin-bottom: 30px;
          color: #2d2d2d;
        }

        .carousel-inner img {
          max-height: 450px;
          object-fit: cover;
        }

        .categories-container {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
          margin-bottom: 50px;
        }

        .category-item {
          text-align: center;
        }

        .category-item p {
          margin-top: 15px;
          font-size: 1.2rem;
          font-weight: 500;
          color: #444;
        }

        .category-image {
          width: 100%;
          height: auto;
          border-radius: 10px;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }

        .category-image:hover {
          transform: scale(1.05);
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
        }

        .banner-container img {
          max-height: 300px;
          object-fit: cover;
          width: 100%;
        }

        .product-container {
          margin-top: 50px;
        }

        .section-title {
          font-size: 2rem;
          font-weight: 700;
          text-align: center;
          color: #2d2d2d;
          margin-bottom: 30px;
        }

        .products {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 30px;
        }

        .article-item {
          text-align: center;
          background-color: #fff;
          padding: 20px;
          border-radius: 10px;
          text-decoration: none;
          color: inherit;
          transition: box-shadow 0.3s ease;
        }

        .article-item:hover {
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
        }

        .article-image {
          width: 100%;
          height: auto;
          border-radius: 10px;
          margin-bottom: 15px;
        }

        .product-name {
          font-size: 1.2rem;
          font-weight: 600;
        }

        .product-price {
          font-size: 1.1rem;
          color: #555;
        }

        .layout {
          display: flex;
          justify-content: center;
          align-items: center;
          height: calc(100vh - 128px);
          overflow: hidden;
        }

        .full-image {
          width: 100%;
          height: auto;
          object-fit: cover;
        }
      `}</style>

      <div className="layout-container">
        {/* Hero Carousel */}
        <section id="hero-carousel" aria-label="Homepage Hero">
          <div id="homeCarousel" className="carousel slide mb-4" data-bs-ride="carousel">
            <div className="carousel-inner">
              <div className="carousel-item active">
                <img src={caro1Image} alt="Affordable Electronics Deals" className="d-block w-100" loading="lazy" />
              </div>
              <div className="carousel-item">
                <img src={caro2Image} alt="High-Quality Products" className="d-block w-100" loading="lazy" />
              </div>
              <div className="carousel-item">
                <img src={caro3Image} alt="Best Prices Online" className="d-block w-100" loading="lazy" />
              </div>
            </div>
            <button className="carousel-control-prev" type="button" data-bs-target="#homeCarousel" data-bs-slide="prev">
              <span className="carousel-control-prev-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Previous</span>
            </button>
            <button className="carousel-control-next" type="button" data-bs-target="#homeCarousel" data-bs-slide="next">
              <span className="carousel-control-next-icon" aria-hidden="true"></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>
        </section>

        {/* Categories */}
        <section id="categories" aria-label="Product Categories" className="text-center mb-4">
          <h2>Choose Your Category</h2>
          <div className="categories-container">
            <Link to="Products" aria-label="Explore Phone products">
              <div className="category-item">
                <img src={phoneImage} alt="Shop Phones" className="category-image" />
                <p>Phones</p>
              </div>
            </Link>
            <Link to="Products" aria-label="Explore TV products">
              <div className="category-item">
                <img src={accessImage} alt="Shop TVs" className="category-image" />
                <p>Accessories</p>
              </div>
            </Link>
            <Link to="Products" aria-label="Explore Laptop products">
              <div className="category-item">
                <img src={laptopImage} alt="Shop Laptops" className="category-image" />
                <p>Laptops</p>
              </div>
            </Link>
          </div>
        </section>

        {/* Products sections */}
        <section id="Phones" aria-label="Phones Section">
          <div className="banner-container text-center mt-5">
            <img src={phoneBanner} alt="Top Phones Deals" className="img-fluid phone-banner" loading="lazy" />
          </div>
          <div className="product-container">
            <h3 className="section-title">Affordable Phones – Top Brands</h3>
            <div className="products">
              {phones.map((product, index) => (
                <Link to={product.link} key={index} className="article-item">
                  <img src={product.src} alt={product.name} className="article-image" />
                  <p className="product-name">{product.name}</p>
                  <p className="product-price">{product.price}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="Laptops" aria-label="Laptops Section">
          <div className="banner-container text-center mt-5">
            <img src={laptopBanner} alt="Laptops" className="img-fluid laptop-banner" loading="lazy" />
          </div>
          <div className="product-container">
            <h3 className="section-title">Best Laptops – Affordable Prices</h3>
            <div className="products">
              {laptops.map((product, index) => (
                <Link to={product.link} key={index} className="article-item">
                  <img src={product.src} alt={product.name} className="article-image" />
                  <p className="product-name">{product.name}</p>
                  <p className="product-price">{product.price}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Layout;
