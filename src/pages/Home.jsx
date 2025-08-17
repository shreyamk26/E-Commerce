/**
 * @file Home.jsx
 * @description The main landing page of the application. It displays a banner,
 * search/filter controls, and a paginated grid of products.
 */
import React, { useState, useEffect, useMemo } from 'react';
import { Container, Row, Col, Alert } from 'react-bootstrap';
import { useSearchParams } from 'react-router-dom';
import Banner from '../components/Banner';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import SearchAndFilter from '../components/SearchAndFilter';
import Loader from '../components/Loader';
import Pagination from '../components/common/Pagination';
import EmptyState from '../components/common/EmptyState';
import { FaBoxOpen } from 'react-icons/fa';
import './Home.css';

const Home = () => {
  const [searchParams] = useSearchParams();
  
  // State for search and filter inputs
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '');
  const [priceRange, setPriceRange] = useState('');
  
  // State for product data and loading status
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // State for pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerPage] = useState(8);

  // Effect to simulate fetching product data on initial component mount.
  useEffect(() => {
    const timer = setTimeout(() => {
      setAllProducts(products);
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);
  
  // Effect to reset the current page to 1 whenever a filter is changed.
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory, priceRange]);

  // Memoized calculation to filter products based on user selections.
  // This re-runs only when the filters or the main product list change.
  const filteredProducts = useMemo(() => {
    let result = allProducts;

    if (searchQuery) {
      result = result.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }
    if (selectedCategory) {
      result = result.filter(product => product.category === selectedCategory);
    }
    if (priceRange) {
      const [min, max] = priceRange.split('-').map(Number);
      result = result.filter(product => product.price >= min && product.price < (max || Infinity));
    }
    return result;
  }, [searchQuery, selectedCategory, priceRange, allProducts]);

  // Pagination Logic: Calculate the products to display for the current page.
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  const handlePageChange = (pageNumber) => setCurrentPage(pageNumber);
  
  // Memoized calculation to get all unique categories for the filter dropdown.
  const categories = useMemo(() => [...new Set(products.map(p => p.category))], []);

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <Banner />
      <Container>
        <SearchAndFilter
          searchQuery={searchQuery}
          onSearchChange={e => setSearchQuery(e.target.value)}
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={e => setSelectedCategory(e.target.value)}
          priceRange={priceRange}
          onPriceChange={e => setPriceRange(e.target.value)}
        />
        <h2 className="products-heading">Featured Products</h2>
        <Row className="product-grid">
          {currentProducts.length > 0 ? (
            currentProducts.map((product, index) => (
              <Col
                key={product.id}
                xs={12} sm={6} lg={4} xl={3}
                className="mb-4 product-grid-item"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <ProductCard product={product} />
              </Col>
            ))
          ) : (
            <Col>
              <EmptyState
                icon={FaBoxOpen}
                title="No Products Found"
                message="Your search did not match any products. Please try a different filter."
                buttonText="Clear Filters"
                buttonLink="/"
              />
            </Col>
          )}
        </Row>
        
        <Pagination 
          totalPages={totalPages}
          currentPage={currentPage}
          onPageChange={handlePageChange}
        />
      </Container>
    </>
  );
};

export default Home;