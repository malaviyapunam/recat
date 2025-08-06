import { useEffect } from "react";
import { Button, Card, Container, Carousel, Row, Col } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";
import {
  deleteMoviesAsync,
  getAllMoviesAsync,
} from "../Services/Actions/MovieAction";

const Home = () => {
  const { user } = useSelector((state) => state.userReducer);
  const { movies, isLoading, errMSG } = useSelector(
    (state) => state.movieReducer
  );
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(getAllMoviesAsync());
  }, [dispatch]);

  useEffect(() => {
    if (!user) {
      navigate("/signIn");
    }
  }, [user, navigate]);

  const handleEdit = (id) => {
    // Navigate to edit page with correct route
    navigate(`/edit-movie/${id}`);
  };

  const handleDelete = (id) => {
    dispatch(deleteMoviesAsync(id));
  };

  return (
    <div style={{ minHeight: "100vh", paddingBottom: 40 }}>
      {/* Carousel */}
      <Carousel
        fade
        controls={false}
        indicators={false}
        className="mb-5"
        style={{
          maxWidth: "1240px",
          margin: "0 auto",
          borderRadius: "20px",
          overflow: "hidden",
          boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
          marginTop: "50px",
        }}
      >
        {[
          "https://assets-in-gm.bmscdn.com/promotions/cms/creatives/1744877848242_revplaycard1240x300.jpg",
          "https://assets-in-gm.bmscdn.com/promotions/cms/creatives/1749205596171_krishnaahmedabaddesktopjune.jpg",
          "https://assets-in-gm.bmscdn.com/promotions/cms/creatives/1752542455323_travismum.jpg",
        ].map((src, i) => (
          <Carousel.Item key={i}>
            <div style={{ height: "300px", width: "100%", overflow: "hidden" }}>
              <img
                src={src}
                alt={`Slide ${i}`}
                className="d-block w-100"
                style={{
                  height: "100%",
                  width: "100%",
                  objectFit: "cover",
                  transition: "transform 0.5s ease-in-out",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
              />
            </div>
          </Carousel.Item>
        ))}
      </Carousel>

      {/* Movie List */}
      <Container>
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h5 className="fw-bold">Recommended Movies</h5>
          <span style={{ color: "red", cursor: "pointer" }}>See All ›</span>
        </div>

        {errMSG && <p className="text-danger">{errMSG}</p>}

        {isLoading ? (
          <h4>Loading...</h4>
        ) : movies.length === 0 ? (
          <h4>No Movies Found</h4>
        ) : (
         <Row>
  {movies.map((movie) => (
    <Col key={movie.id} xs={12} sm={6} md={4} lg={3} className="mb-4">
      <Card className="shadow-sm h-100" style={{ borderRadius: 10 }}>
        <Card.Img
          variant="top"
          src={movie.image}
          style={{
            height: 320,  // thoda height badhaya
            objectFit: "cover",
            borderRadius: "10px 10px 0 0",
          }}
        />
        <Card.Body style={{ padding: "12px 16px" }}>
          <div
            style={{
              backgroundColor: "#000",
              color: "#fff",
              fontSize: 13,
              fontWeight: "600",
              padding: "4px 10px",
              borderRadius: 6,
              width: "fit-content",
              marginBottom: 6,
              display: "inline-block",
            }}
          >
            ⭐ {movie.rating || "8.0"}/10
          </div>
          <small className="text-muted ms-2" style={{ fontSize: 13 }}>
            {movie.votes || "1K Votes"}
          </small>

          <Card.Title
            style={{
              fontSize: 16,
              fontWeight: 600,
              marginTop: 8,
              marginBottom: 8,
            }}
          >
            {movie.title}
          </Card.Title>
          <Card.Text style={{ fontSize: 14, color: "#666" }}>
            {movie.genre || "Drama/Action"}
          </Card.Text>

          <div className="d-flex justify-content-between">
            <Button
              variant="outline-primary"
              size="sm"
              onClick={() => navigate(`/single-movie/${movie.id}`)}
            >
              View
            </Button>
            <Button
              variant="outline-warning"
              size="sm"
              onClick={() => handleEdit(movie.id)}
            >
              Edit
            </Button>
            <Button
              variant="outline-danger"
              size="sm"
              onClick={() => handleDelete(movie.id)}
            >
              Delete
            </Button>
          </div>
        </Card.Body>
      </Card>
    </Col>
  ))}
</Row>

        )}
      </Container>
    </div>
  );
};

export default Home;
