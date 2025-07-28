import axios from 'axios';
import React, { useEffect, useState, useContext } from 'react';
import { FaEdit } from "react-icons/fa";
import { MdLibraryBooks } from "react-icons/md";
import { useNavigate } from 'react-router-dom';
import DataTable from 'react-data-table-component';
import { RiDeleteBin2Fill } from "react-icons/ri";
import Swal from 'sweetalert2';
import { AuthContext } from './Authcontext';
import { Col, Container, Form, Row, Button, Spinner, Card } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import './Management.css';

function ManagementData() {
    const [datas, setData] = useState([]);
    const [passValue, setPassValue] = useState({
        title: "",
        author: "",
        genre: "",
        bookId: ""
    });
    const [returnStatuses, setReturnStatuses] = useState({});
    const [isEditing, setIsEditing] = useState(false);
    const [loading, setLoading] = useState(false);

    const { isAuthenticated } = useContext(AuthContext);
    const navigate = useNavigate();

    const goToBorrowedBooks = () => navigate('/books');

    const getAllData = () => {
        setLoading(true);
        axios.get("http://92.205.109.210:8051/library/getall")
            .then((res) => {
                setData(res.data.data);
                const initialReturnStatuses = {};
                res.data.data.forEach(book => {
                    initialReturnStatuses[book.bookId] = true;
                });
                setReturnStatuses(initialReturnStatuses);
            })
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        if (!isAuthenticated) navigate('/manage');
        else getAllData();
    }, [isAuthenticated, navigate]);

    const validateFields = () => {
        if (!passValue.title.trim()) {
            Swal.fire('Validation Error', 'Please enter a book title.', 'warning');
            return false;
        }
        if (!passValue.author.trim()) {
            Swal.fire('Validation Error', 'Please enter the author name.', 'warning');
            return false;
        }
        if (!passValue.genre.trim()) {
            Swal.fire('Validation Error', 'Please enter the genre.', 'warning');
            return false;
        }
        return true;
    };

    const handleCreateOrUpdate = (e) => {
        e.preventDefault();
        if (!validateFields()) return;

        const apiCall = isEditing
            ? axios.post(`http://92.205.109.210:8051/library/update/${passValue.bookId}`, passValue)
            : axios.post("http://92.205.109.210:8051/library/create", passValue);

        apiCall.then(() => {
            setPassValue({ title: '', author: '', genre: '', bookId: '' });
            setIsEditing(false);
            getAllData();
        });
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setPassValue({ ...passValue, [name]: value });
    };

    const handleEdit = (row) => {
        setPassValue(row);
        setIsEditing(true);
    };

    const handleDelete = (bookId) => {
        Swal.fire({
            title: 'Are you sure?',
            text: "You won't be able to revert this!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            confirmButtonText: 'Yes, delete it!'
        }).then((result) => {
            if (result.isConfirmed) {
                axios.delete(`http://92.205.109.210:8051/library/delete/${bookId}`)
                    .then(() => {
                        Swal.fire('Deleted!', 'The book has been deleted.', 'success');
                        getAllData();
                    })
                    .catch(() => Swal.fire('Error!', 'There was an error deleting the book.', 'error'));
            }
        });
    };

    const handleBorrow = (bookId) => {
        Swal.fire({
            title: 'Enter your name',
            input: 'text',
            inputPlaceholder: 'Enter your name',
            showCancelButton: true,
            confirmButtonText: 'Borrow the book',
            showLoaderOnConfirm: true,
            preConfirm: (name) => {
                const regex = /^[a-zA-Z]{3,}$/;
                if (!regex.test(name.trim())) {
                    Swal.showValidationMessage('You need to enter a valid name with at least 3 letters.');
                    return false;
                }
                return name.trim();
            }
        }).then((result) => {
            if (result.isConfirmed) {
                const userName = result.value;
                axios.post(`http://92.205.109.210:8051/library/borrow`, {
                    bookId: bookId,
                    name: userName,
                    date: new Date()
                })
                .then(() => {
                    Swal.fire('Borrowed!', `The book has been borrowed by ${userName}.`, 'success');
                    setReturnStatuses(prev => ({ ...prev, [bookId]: false }));
                    getAllData();
                })
                .catch(() => Swal.fire('Error!', 'Something went wrong while borrowing the book.', 'error'));
            }
        });
    };

    const handleReturn = async (bookId) => {
        const today = new Date().toISOString().slice(0, 10);
        if (returnStatuses[bookId]) {
            const { value: returnDate } = await Swal.fire({
                title: "Please Enter Return Date",
                input: "text",
                inputValue: today,
                preConfirm: (val) => val === today ? val : Swal.showValidationMessage('Return date must be today.')
            });

            if (returnDate) {
                Swal.fire(`Your Return Date is: ${returnDate}`);
                axios.post(`http://92.205.109.210:8051/library/returnbook`, {
                    bookId,
                    date: returnDate
                })
                .then(() => {
                    setReturnStatuses(prev => ({ ...prev, [bookId]: false }));
                    setData(prev => prev.map(book => book.bookId === bookId ? { ...book, availabilityStatus: 'Available' } : book));
                })
                .catch(() => Swal.fire('Error!', 'Something went wrong while returning the book.', 'error'));
            }
        } else {
            Swal.fire("This book has already been returned.");
        }
    };

    const col = [
        { name: '📘 ID', selector: row => row.bookId, sortable: true, maxWidth: '80px' },
        { name: '📖 Title', selector: row => row.title, wrap: true },
        { name: '👤 Author', selector: row => row.author, wrap: true },
        { name: '🏷️ Genre', selector: row => row.genre, wrap: true },
        {
            name: '📌 Status',
            selector: row => row.availabilityStatus,
            cell: row => <span className={`status-badge ${row.availabilityStatus === 'Available' ? 'available' : 'borrowed'}`}>{row.availabilityStatus}</span>
        },
        {
            name: '⚙️ Actions',
            cell: row => (
                <div className="d-flex justify-content-center gap-2 w-100 flex-wrap">
                    <Button id='edit' className="edit-btn" onClick={() => handleEdit(row)}><FaEdit /></Button>
                    <Button id='del' className="delete-btn" onClick={() => handleDelete(row.bookId)}><RiDeleteBin2Fill /></Button>
                </div>
            ),
            center: true
        },
        {
            name: '📕 Borrow',
            cell: row => <Button className="borrow-btn" onClick={() => handleBorrow(row.bookId)} disabled={row.availabilityStatus === 'Borrowed'}>Borrow</Button>
        },
        {
            name: '🔁 Return',
            cell: row => <Button className="return-btn" onClick={() => handleReturn(row.bookId)} disabled={row.availabilityStatus === 'Available'}>Return</Button>
        }
    ];

    useEffect(() => getAllData(), []);

    return (
        <div className="management-data p-2">
            <Container fluid>
            <div className="library-header">
  <span className="library-icon"><MdLibraryBooks /></span>
  <h2 className="library-title">Library Management</h2>
</div>

                <Row className="justify-content-end mb-3">
                    <Col xs={12} sm="auto" className="text-end">
                        <Button className="logout-btn" onClick={() => navigate('/login')}>Logout</Button>
                    </Col>
                </Row>

                <Card className="shadow-lg p-4 mb-4">
                    <Card.Body>
                        <h4 className="mb-3 text-center">📖 {isEditing ? "Edit Book" : "Add New Book"}</h4>
                        <Form onSubmit={handleCreateOrUpdate}>
                            <Row className="g-3">
                                <Col xs={12} md={6} lg={4}>
                                    <Form.Group>
                                        <Form.Label>Title</Form.Label>
                                        <Form.Control name="title" value={passValue.title} onChange={handleInputChange} placeholder="Enter book title" />
                                    </Form.Group>
                                </Col>
                                <Col xs={12} md={6} lg={4}>
                                    <Form.Group>
                                        <Form.Label>Author</Form.Label>
                                        <Form.Control name="author" value={passValue.author} onChange={handleInputChange} placeholder="Enter book author" />
                                    </Form.Group>
                                </Col>
                                <Col xs={12} md={6} lg={4}>
                                    <Form.Group>
                                        <Form.Label>Genre</Form.Label>
                                        <Form.Control name="genre" value={passValue.genre} onChange={handleInputChange} placeholder="Enter book genre" />
                                    </Form.Group>
                                </Col>
                            </Row>
                            <Row className="mt-3">
                                <Col xs={12} className="d-flex justify-content-between flex-wrap gap-2">
                                    <Button type="submit" className="lookup-btn">{isEditing ? 'Update Book' : 'Create Book'}</Button>
                                    <Button onClick={goToBorrowedBooks} className="view-borrowed-btn">View Borrowed Books</Button>
                                </Col>
                            </Row>
                        </Form>
                    </Card.Body>
                </Card>

                <div className="table-responsive-wrapper">
                    {loading ? <Spinner animation="border" /> : (
                        <DataTable
                            title="Books Table"
                            columns={col}
                            data={datas}
                            pagination
                            highlightOnHover
                        />
                    )}
                </div>
            </Container>
        </div>
    );
}

export default ManagementData;