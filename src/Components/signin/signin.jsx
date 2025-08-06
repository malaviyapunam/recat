import { useEffect, useState } from "react";
import { Button, Card, Col, Container, Form, Row } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { signInAsync, signINWithGoogleAsync } from "../../Services/actions/userAction";

const SignIN = () => {
  const { user, errMSG } = useSelector((state) => state.userReducer);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [inputForm, setInputForm] = useState({
    email: "",
    password: "",
  });

  const handleChanged = (e) => {
    const { name, value } = e.target;
    setInputForm({
      ...inputForm,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(signInAsync(inputForm));
  };

  const handleSignInGoogle = () => {
    dispatch(signINWithGoogleAsync());
  };

  useEffect(() => {
    if (user) navigate("/");
  }, [user]);

  // Inline styles
  const wrapperStyle = {
    background: "#f8f9fa",
    minHeight: "100vh",
  };

  const cardStyle = {
    width: "100%",
    maxWidth: "400px",
    borderRadius: "12px",
    background: "white",
    border: "none",
  };

  return (
    <div style={wrapperStyle}>
      <Container className="d-flex justify-content-center align-items-center vh-100">
        <Card style={cardStyle} className="shadow p-4">
          <h3 className="text-center text-danger fw-bold mb-4">Sign In to BookMyShow</h3>

          {errMSG && <p className="text-danger text-center">{errMSG}</p>}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={inputForm.email}
                onChange={handleChanged}
                placeholder="Enter your email"
                required
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                name="password"
                value={inputForm.password}
                onChange={handleChanged}
                placeholder="Enter your password"
                required
              />
            </Form.Group>

            <Button type="submit" variant="danger" className="w-100">
              Sign In
            </Button>
          </Form>

          <div className="text-center mt-3">or</div>

          <Button variant="outline-danger" className="w-100 mt-2" onClick={handleSignInGoogle}>
            Sign in with Google
          </Button>

          <p className="text-center mt-3">
            Don't have an account?{" "}
            <Link to="/signUp" className="text-decoration-none text-danger fw-semibold">
              Sign Up
            </Link>
          </p>
        </Card>
      </Container>
    </div>
  );
};

export default SignIN;
