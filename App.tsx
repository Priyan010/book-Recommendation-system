import "./App.css";
import axios from "axios";
import { BoxReveal } from "@/components/magicui/box-reveal";
import TextField from "@mui/material/TextField";
import Autocomplete from "@mui/material/Autocomplete";
import { topBooks } from "./books";
import { useState } from "react";
import BookCard from "./BookCard";

function App() {
  type Book = {
    author: string;
    title: string;
    rating: number;
    image: string;
  };

  // State declarations
  const [books, setBooks] = useState<Book[]>([]);
  const [loadBooks, setLoadBooks] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [backBut, setBackBut] = useState(false);
  const [mainHead, setMainHead] = useState([
    "Top 50 books",
    "according to rating",
  ]);
  const [initSearchVal, setSearchVal] = useState("");

  async function getPopularBooks() {
    try {
      const { data } = await axios.get("https://bookverse-server.onrender.com");
      setBooks(data.books);
      return data.books;
    } catch (error) {
      setErrorMsg("Failed to fetch popular books");
      setLoadBooks(false);
    }
  }

  if (books.length === 0 && loadBooks) {
    getPopularBooks();
  }

  async function getRecommendation(event: React.FormEvent) {
    setBackBut(true);
    event.preventDefault();

    try {
      const recommendedBook = await axios.post(
        "https://bookverse-server.onrender.com/recommend_books",
        { inputBook: initSearchVal }
      );
      setMainHead(["The", "Recommendations"]);
      setBooks(recommendedBook.data.recommendations);
      setLoadBooks(true);
    } catch (error: any) {
      setErrorMsg(error.response?.data?.error || "An error occurred");
      setBooks([]);
      setLoadBooks(false);
    }
    setSearchVal("");
  }

  function backToHome() {
    setBackBut(false);
    getPopularBooks();
    setLoadBooks(true);
    setMainHead(["Top 50 books", "according to rating"]);
  }

  function changeSearchVal(newVal: string | null) {
    setSearchVal(newVal ?? "");
  }

  return (
    <div className="main-page">
      <img
        src="https://i.ibb.co/SwStW5Tz/Screenshot-2025-03-11-211430.png"
        alt="BookVerse"
        style={{
          height: "80px",
          position: "absolute",
          top: "10px",
          left: "10px",
        }}
      />
      <div className="main-heading-box">
        {mainHead.map((text, index) => (
          <BoxReveal
            key={text + index}
            boxColor={"#5046e6"}
            duration={0.5 + index * 0.4}
          >
            <p className="main-heading text-[3.5rem] font-semibold">{text}</p>
          </BoxReveal>
        ))}
      </div>
      
      <form onSubmit={getRecommendation} className="mt-8">
        <div className="search-box">
          {backBut && (
            <button
              className="back-button"
              style={{
                backgroundColor: "white",
                color: "black",
              }}
              onClick={backToHome}
              type="button"
            >
              Back to Home
            </button>
          )}
          <Autocomplete
            freeSolo
            options={topBooks}
            value={initSearchVal}
            onChange={(_, value) => changeSearchVal(value)}
            sx={{ width: 400 }}
            renderInput={(params) => (
              <TextField
                {...params}
                onChange={(event) => changeSearchVal(event.target.value)}
                label="Tell your favourite book"
                required
              />
            )}
          />
          <button
            type="submit"
            className="recommend-button"
            style={{
              backgroundColor: "black",
              color: "white",
              padding: "10px",
              borderRadius: "10px",
            }}
          >
            Recommend
          </button>
        </div>
      </form>

      <hr className="my-8" />

      <div className="books-grid row row-cols-2">
        {books.length !== 0 ? (
          books.map((el, index) => (
            <BookCard key={index} sample_book={el} />
          ))
        ) : (
          <div className="empty-state">No books found</div>
        )}
      </div>

      {/* Demo elements with animations */}
      <div className="glass-effect p-4 mt-4">Content</div>
      <h2 className="shiny-text mt-4">Animated Text</h2>
      <button className="button-3d mt-4">Click Me</button>
      <div className="tooltip mt-4" data-tooltip="Helpful tip">Hover me</div>
      
      {!loadBooks && (
        <div className="alert alert-danger mt-4" role="alert">
          {errorMsg}
        </div>
      )}
    </div>
  );
}

export default App;