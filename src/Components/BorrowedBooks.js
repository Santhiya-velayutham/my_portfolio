import React, { useEffect, useState } from 'react';
import axios from 'axios';
import DataTable from 'react-data-table-component';
import { useNavigate } from 'react-router-dom';
import { Button, Container, Row, Col } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import './BorrowedBooks.css';

function BorrowedBooks() {
  const [borrowedBooks, setBorrowedBooks] = useState([]);
  const navigate = useNavigate();

  const goBack = () => {
    navigate('/manage');
  };

  useEffect(() => {
    axios.get('http://92.205.109.210:8051/library/borrowedbooks')
      .then((res) => {
        const borrowed = res.data.data.filter(book => book.availabilityStatus === 'Borrowed');
        setBorrowedBooks(borrowed);
      })
      .catch(err => {
        console.error('Error fetching borrowed books:', err);
      });
  }, []);

  const col = [
    { name: '📘 ID', selector: row => row.bookId, sortable: true },
    { name: '👤 Name', selector: row => row.name, sortable: true },
    { name: '📖 Title', selector: row => row.title },
    { name: '✍️ Author', selector: row => row.author },
    { name: '🏷️ Genre', selector: row => row.genre },
    { name: '📅 Date', selector: row => row.date },
    {
      name: '📌 Status',
      cell: () => (
        <Button variant="secondary" size="sm" disabled>
          Borrowed
        </Button>
      )
    }
  ];

  return (
    <div className="borrowed-books">
      <Container>
        <Row className="justify-content-center">
          <Col xs={12}>
            <h2 className="text-center mb-4">📚 Borrowed Books List</h2>
          </Col>
        </Row>
      </Container>

      {/* Full-width table outside card */}
      <div className="table-responsive px-3">
        <DataTable
          columns={col}
          data={borrowedBooks}
          pagination
          selectableRowsHighlight
          highlightOnHover
          className="custom-datatable"
        />
      </div>

      <div className="text-center mt-4">
        <Button variant="primary" id="back" onClick={goBack}>
          🔙 Back to Management
        </Button>
      </div>
    </div>
  );
}

export default BorrowedBooks;
