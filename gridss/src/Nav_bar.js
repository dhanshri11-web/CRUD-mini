import React, { useState, useEffect } from 'react';
import axios from 'axios'
import { Navbar, Nav, Container, Row, Col } from 'react-bootstrap';
import { Card, Button, Modal, Form } from 'react-bootstrap';

// import { Link } from 'react-router-dom';

const Nav_bar = () => {

        const [show, setShow] = useState(false); // Manage product details modal
        const [addShow, setAddShow] = useState(false); // Manage add product modal
        const [newProduct, setNewProduct] = useState({ bookname: '', author: '',price: '', category: '',img: '' });
    
      // Function to open modal and set ID
        
        // Function to open add product modal
        const handleAddShow = () => {
            setAddShow(true);
        };
    
        // Function to close add product modal
        const handleAddClose = () => {
            setAddShow(false);
        };
    
        // Handle input change for new product
        const handleChange = (e) => {
            setNewProduct({ ...newProduct, [e.target.name]: e.target.value });
        };
    
        // Handle add product submission
        const handleAddProduct = (e) => {
            e.preventDefault();
            axios.post('http://localhost:5000/books/add', newProduct)
                .then(() => {
                    // fetchProducts(); // Refresh the product list
                    setAddShow(false);
                    setNewProduct({ bookname: '', author: '', price: '', category: '',img: '' });
                })
                .catch((err) => console.log(err));
        };
    
        // Find the selected product based on ID
    
  return (
    <>
      <Container fluid>
        {/* Responsive Navbar */}
        <Navbar bg="dark" variant="dark" expand="lg" className="p-2">
          <Container fluid>
            <Navbar.Brand>Books Hub</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="ms-auto">
                {/* <Link to="/add" className="nav-link text-white mx-3">Add Product</Link> */}
                {/* <Link to="/products" className="nav-link text-white mx-3">Display Users</Link> */}
                <Button variant="success" onClick={handleAddShow}>
                                Add Book
                </Button>
              </Nav>
              
            </Navbar.Collapse>
             
          </Container>
        </Navbar>

          {/* Modal for Adding Product */}
                    <Modal show={addShow} onHide={handleAddClose}>
                        <Modal.Header closeButton>
                            <Modal.Title>Add New Book</Modal.Title>
                        </Modal.Header>
                        <Modal.Body>
                            <Form onSubmit={handleAddProduct}>
                                <Form.Group>
                                    <Form.Label>bookname</Form.Label>
                                    <Form.Control type="text" name="bookname" value={newProduct.bookname} onChange={handleChange} required />
                                </Form.Group>
                                <Form.Group>
                                    <Form.Label>author</Form.Label>
                                    <Form.Control type="text" name="author" value={newProduct.author} onChange={handleChange} required />
                                </Form.Group>
                               
                                <Form.Group>
                                    <Form.Label>Price</Form.Label>
                                    <Form.Control type="number" name="price" value={newProduct.price} onChange={handleChange} required />
                                </Form.Group>
                                <Form.Group>
                                    <Form.Label>Category</Form.Label>
                                    <Form.Control type="text" name="category" value={newProduct.category} onChange={handleChange} required />
                                </Form.Group>
                                <Form.Group>
                                    <Form.Label>Image URL</Form.Label>
                                    <Form.Control type="text" name="img" value={newProduct.img} onChange={handleChange} required />
                                </Form.Group>
                                <Modal.Footer>
                                    <Button variant="secondary" onClick={handleAddClose}>Close</Button>
                                    <Button variant="primary" type="submit">Add Product</Button>
                                </Modal.Footer>
                            </Form>
                        </Modal.Body>
                    </Modal>

      </Container>
    </>
  );
};

export default Nav_bar;