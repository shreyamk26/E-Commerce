/**
 * @file SearchAndFilter.jsx
 * @description Renders the search and filter controls (search bar, category dropdown, price dropdown)
 * displayed on the home page.
 */
import React from 'react';
import { Form, Row, Col, InputGroup } from 'react-bootstrap';
import { FaSearch } from 'react-icons/fa';
import './SearchAndFilter.css';

/**
 * A component containing all filter and search inputs for the product list.
 * @param {object} props - The component props.
 * @param {string} props.searchQuery - The current value of the search input.
 * @param {function} props.onSearchChange - Callback for when the search input value changes.
 * @param {Array<string>} props.categories - The list of available product categories.
 * @param {string} props.selectedCategory - The currently selected category.
 * @param {function} props.onCategoryChange - Callback for when the category selection changes.
 * @param {string} props.priceRange - The currently selected price range.
 * @param {function} props.onPriceChange - Callback for when the price range selection changes.
 */
const SearchAndFilter = ({
  searchQuery, onSearchChange, categories, selectedCategory, onCategoryChange, priceRange, onPriceChange
}) => {
  return (
    <div className="filter-container my-4 p-3">
      <Row className="g-3">
        <Col md={6} lg={5}>
          <InputGroup>
            <InputGroup.Text><FaSearch /></InputGroup.Text>
            <Form.Control
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={onSearchChange}
            />
          </InputGroup>
        </Col>
        <Col md={6} lg={4}>
          <Form.Select value={selectedCategory} onChange={onCategoryChange}>
            <option value="">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </Form.Select>
        </Col>
        <Col md={12} lg={3}>
           <Form.Select value={priceRange} onChange={onPriceChange}>
            <option value="">All Prices</option>
            <option value="0-1000">₹0 - ₹1,000</option>
            <option value="1000-5000">₹1,000 - ₹5,000</option>
            <option value="5000-10000">₹5,000 - ₹10,000</option>
            <option value="10000-9999999">₹10,000+</option>
          </Form.Select>
        </Col>
        
      </Row>
    </div>
  );
};

export default SearchAndFilter;