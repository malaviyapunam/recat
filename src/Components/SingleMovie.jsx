import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getSingleMovieAsync } from "../Services/Actions/MovieAction";

const SingleMovie = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { movie, errMSG } = useSelector((state) => state.movieReducer);

  useEffect(() => {
    dispatch(getSingleMovieAsync(id));
  }, [dispatch, id]);

  if (errMSG) {
    return <h2 className="text-center mt-5 text-danger">{errMSG}</h2>;
  }

  if (!movie) {
    return (
      <div className="text-center mt-5">
        <h2>Movie Not Found</h2>
        <Link to="/" className="btn btn-danger mt-3">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="container my-5" style={{ maxWidth: "900px" }}>
      <div
        className="card shadow-lg p-4 rounded"
        style={{ backgroundColor: "#fff" }}
      >
        <div className="row g-4 align-items-center">
          <div className="col-md-5 text-center">
            <img
              src={movie.image}
              alt={movie.title}
              className="img-fluid rounded"
              style={{
                maxHeight: "400px",
                objectFit: "cover",
                boxShadow: "0 8px 24px rgba(217,4,41,0.3)",
                borderRadius: "12px",
              }}
            />
          </div>
          <div className="col-md-7">
            <h1
              className="mb-3"
              style={{
                fontWeight: "700",
                color: "#d90429",
                letterSpacing: "1.5px",
              }}
            >
              {movie.title}
            </h1>
            <p style={{ fontSize: "1.1rem" }}>
              <strong>Category: </strong>
              <span className="text-muted">{movie.category}</span>
            </p>
            <p
              style={{
                fontSize: "1rem",
                lineHeight: "1.6",
                color: "#333",
                marginTop: "1rem",
                whiteSpace: "pre-line",
              }}
            >
              <strong>Description: </strong>
              {movie.desc}
            </p>
            <p
              style={{
                fontSize: "1.2rem",
                fontWeight: "600",
                marginTop: "1.5rem",
              }}
            >
              Price:{" "}
              <span style={{ color: "#d90429" }}>₹{movie.price}</span>
            </p>

            <Link
              to="/"
              className="btn mt-4"
              style={{
                backgroundColor: "#d90429",
                color: "#fff",
                padding: "10px 25px",
                fontWeight: "600",
                borderRadius: "8px",
                boxShadow: "0 6px 12px rgba(217,4,41,0.4)",
                transition: "background-color 0.3s ease",
                display: "inline-block",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.backgroundColor = "#9b021b")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.backgroundColor = "#d90429")
              }
            >
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleMovie;
