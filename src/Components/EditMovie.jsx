import { useEffect, useState } from "react";
import { Button, Col, Container, Form, Row, Card } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { getSingleMovieAsync, updateMovieAsync } from "../Services/Actions/MovieAction";
import { useNavigate, useParams } from "react-router";

const EditMovie = () => {
  const { id } = useParams();
  const intialState = {
    id: "",
    title: "",
    desc: "",
    price: "",
    image: "",
    category: "",
  };
  const [inputForm, setInputForm] = useState(intialState);
  const [errors, setErrors] = useState({});
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { movie, isUpdate, errMSG } = useSelector((state) => state.movieReducer);

  const handleChanged = (e) => {
    const { name, value } = e.target;
    setInputForm({
      ...inputForm,
      [name]: value,
    });
  };

  const validate = () => {
    const formError = {};

    if (!inputForm.title.trim()) formError.title = "Title is required!";
    if (!inputForm.desc.trim()) formError.desc = "Description is required!";
    if (!inputForm.category.trim()) formError.category = "Category is required!";
    if (!inputForm.image.trim()) formError.image = "Image URL is required!";
    if (!inputForm.price.trim()) formError.price = "Price is required!";

    setErrors(formError);
    return Object.keys(formError).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    dispatch(updateMovieAsync(inputForm));
    setInputForm(intialState);
  };

  useEffect(() => {
    if (movie) setInputForm(movie);
  }, [movie]);

  useEffect(() => {
    dispatch(getSingleMovieAsync(id));
  }, [id, dispatch]);

  useEffect(() => {
    if (isUpdate) navigate("/");
  }, [isUpdate, navigate]);

  return (
    <Container
      style={{ maxWidth: 700, marginTop: 40, marginBottom: 40 }}
      className="shadow p-4 rounded bg-white"
    >
      <h2 className="mb-4 text-center" style={{ fontWeight: "700", color: "#d90429" }}>
        Edit Movie
      </h2>
      {errMSG && (
        <p className="text-danger text-center mb-3" style={{ fontWeight: "600" }}>
          {errMSG}
        </p>
      )}
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-4" controlId="title">
          <Form.Label className="fw-semibold">Title</Form.Label>
          <Form.Control
            type="text"
            name="title"
            value={inputForm.title}
            onChange={handleChanged}
            placeholder="Enter Movie Title"
            isInvalid={!!errors.title}
          />
          <Form.Control.Feedback type="invalid">{errors.title}</Form.Control.Feedback>
        </Form.Group>

        <Form.Group className="mb-4" controlId="desc">
          <Form.Label className="fw-semibold">Description</Form.Label>
          <Form.Control
            as="textarea"
            rows={4}
            name="desc"
            value={inputForm.desc}
            onChange={handleChanged}
            placeholder="Enter Movie Description"
            isInvalid={!!errors.desc}
          />
          <Form.Control.Feedback type="invalid">{errors.desc}</Form.Control.Feedback>
        </Form.Group>

        <Row className="mb-4">
          <Form.Group as={Col} controlId="price">
            <Form.Label className="fw-semibold">Price</Form.Label>
            <Form.Control
              type="number"
              name="price"
              value={inputForm.price}
              onChange={handleChanged}
              placeholder="Enter Movie Price"
              isInvalid={!!errors.price}
              min={0}
              step="0.01"
            />
            <Form.Control.Feedback type="invalid">{errors.price}</Form.Control.Feedback>
          </Form.Group>

          <Form.Group as={Col} controlId="category">
            <Form.Label className="fw-semibold">Category</Form.Label>
            <Form.Select
              name="category"
              value={inputForm.category}
              onChange={handleChanged}
              isInvalid={!!errors.category}
            >
              <option value="">Select Category</option>
              <option value="Action">Action</option>
              <option value="Comedy">Comedy</option>
              <option value="Drama">Drama</option>
              <option value="Horror">Horror</option>
              <option value="Romantic">Romantic</option>
            </Form.Select>
            <Form.Control.Feedback type="invalid">{errors.category}</Form.Control.Feedback>
          </Form.Group>
        </Row>

        <Form.Group className="mb-4" controlId="image">
          <Form.Label className="fw-semibold">Image URL</Form.Label>
          <Form.Control
            type="text"
            name="image"
            value={inputForm.image}
            onChange={handleChanged}
            placeholder="Enter Movie Image URL"
            isInvalid={!!errors.image}
          />
          <Form.Control.Feedback type="invalid">{errors.image}</Form.Control.Feedback>
        </Form.Group>

        <div className="d-flex justify-content-center">
          <Button
            type="submit"
            style={{
              backgroundColor: "#d90429",
              border: "none",
              padding: "10px 30px",
              fontWeight: "700",
              fontSize: "16px",
              borderRadius: "6px",
              boxShadow: "0 6px 12px rgba(217, 4, 41, 0.5)",
              transition: "background-color 0.3s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#9b021b")}
            onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#d90429")}
          >
            Update Movie
          </Button>
        </div>
      </Form>
    </Container>
  );
};

export default EditMovie;
