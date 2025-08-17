/**
 * @file Pagination.jsx
 * @description Renders a reusable pagination control component.
 * It uses react-bootstrap for the base styling and structure.
 */
import React from 'react';
import { Pagination as BSPagination } from 'react-bootstrap';
import './Pagination.css';

/**
 * A component to display pagination controls for navigating between pages.
 * @param {object} props - The component props.
 * @param {number} props.totalPages - The total number of pages available.
 * @param {number} props.currentPage - The currently active page.
 * @param {function} props.onPageChange - Callback function triggered when a page is clicked.
 */
const Pagination = ({ totalPages, currentPage, onPageChange }) => {
  // A UX improvement: don't render the component if there's only one page.
  if (totalPages <= 1) {
    return null;
  }

  const pageNumbers = [...Array(totalPages).keys()].map(num => num + 1);

  return (
    <BSPagination className="justify-content-center pagination-custom">
      <BSPagination.Prev 
        onClick={() => onPageChange(currentPage - 1)} 
        disabled={currentPage === 1} 
      />
      {pageNumbers.map(number => (
        <BSPagination.Item 
          key={number} 
          active={number === currentPage} 
          onClick={() => onPageChange(number)}
        >
          {number}
        </BSPagination.Item>
      ))}
      <BSPagination.Next 
        onClick={() => onPageChange(currentPage + 1)} 
        disabled={currentPage === totalPages} 
      />
    </BSPagination>
  );
};

export default Pagination;