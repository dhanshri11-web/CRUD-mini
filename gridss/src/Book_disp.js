import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Container, Col, Row, Card, Button, Modal, Form } from 'react-bootstrap';

const Book_disp = () => {
    const [udata, setUdata] = useState([]);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [show, setShow] = useState(false);
    const [editShow, setEditShow] = useState(false);
    const [editProduct, setEditProduct] = useState({});

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = () => {
        axios.get('http://localhost:5000/books/all')
            .then((res) => setUdata(res.data))
            .catch((err) => console.log(err));
    };

    const handleShow = (product) => {
        setSelectedProduct(product);
        setShow(true);
    };

    const handleClose = () => setShow(false);

    // const handleDelete = (id) => {
    //     axios.delete(`http://localhost:8000/products/del/${id}`)
    //         .then(() => fetchProducts())
    //         .catch((err) => console.log(err));
    // };

    // const handleEditShow = (product) => {
    //     setEditProduct(product);
    //     setEditShow(true);
    // };

    // const handleEditClose = () => setEditShow(false);

    // const handleEditChange = (e) => {
    //     setEditProduct({ ...editProduct, [e.target.name]: e.target.value });
    // };

    // const handleUpdate = (e) => {
    //     e.preventDefault();
    //     axios.put(`http://localhost:8000/products/update/${editProduct._id}`, editProduct)
    //         .then(() => {
    //             fetchProducts();
    //             setEditShow(false);
    //         })
    //         .catch((err) => console.log(err));
    // };

    return (
        <Container fluid className='mt-3'>
            <Row>
                {udata.map((u) => (
                    <Col lg={3} md={4} sm={12} key={u._id}>
                        <Card className="border border-success p-2">
                            <Card.Img variant="top" height="200px" src={u.img} className="img-fluid" />
                            <Card.Body>
                                <Card.Title>{u.bookname}</Card.Title>
                                <Card.Text>{u.author}...</Card.Text>
                                <Card.Text>{u.price}...</Card.Text>
                                <Button variant="primary" onClick={() => handleShow(u)}>View</Button>{' '}
                                {/* <Button variant="warning" onClick={() => handleEditShow(u)}>Edit</Button>{' '} */}
                                {/* <Button variant="danger" onClick={() => handleDelete(u._id)}>Delete</Button> */}
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>

            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>{selectedProduct?.bookname}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <img src={selectedProduct?.img} height="200px" className="img-fluid" alt={selectedProduct?.bookname} />
                    <p>{selectedProduct?.author}</p>
                    <p><strong>Price:</strong> ${selectedProduct?.price}</p>
                    <p><strong>Category:</strong> {selectedProduct?.category}</p>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>Close</Button>
                </Modal.Footer>
            </Modal>

            {/* <Modal show={editShow} onHide={handleEditClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Edit Product</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form onSubmit={handleUpdate}>
                        <Form.Group>
                            <Form.Label>Title</Form.Label>
                            <Form.Control type="text" name="title" value={editProduct.title} onChange={handleEditChange} required />
                        </Form.Group>
                        <Form.Group>
                            <Form.Label>Description</Form.Label>
                            <Form.Control as="textarea" name="description" value={editProduct.description} onChange={handleEditChange} required />
                        </Form.Group>
                        <Form.Group>
                            <Form.Label>Price</Form.Label>
                            <Form.Control type="number" name="price" value={editProduct.price} onChange={handleEditChange} required />
                        </Form.Group>
                        <Form.Group>
                            <Form.Label>Category</Form.Label>
                            <Form.Control type="text" name="category" value={editProduct.category} onChange={handleEditChange} required />
                        </Form.Group>
                        <Modal.Footer>
                            <Button variant="secondary" onClick={handleEditClose}>Close</Button>
                            <Button variant="primary" type="submit">Update Product</Button>
                        </Modal.Footer>
                    </Form>
                </Modal.Body>
            </Modal> */}
        </Container>
    );
};

export default Book_disp;