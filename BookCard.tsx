import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import CardActionArea from "@mui/material/CardActionArea";
import CardActions from "@mui/material/CardActions";
import StarIcon from "@mui/icons-material/Star";
import './App.css';

type BookProps = {
  sample_book: {
    title: string;
    author: string;
    image: string;
    rating: number;
  };
};

function BookCard({ sample_book }: BookProps) {
  return (
    <Card
      sx={{
        maxWidth: 345,
        marginTop: "15px",
        padding: "5px",
        transition: "transform 0.2s ease-in-out",
        "&:hover": {
          boxShadow: "0px 0px 15px grey",
          transform: "scale(1.03)"
        }
      }}
    >
      <CardActionArea>
        <CardMedia
          component="img"
          image={sample_book.image}
          alt={sample_book.title}
          sx={{
            objectFit: "contain",
            height: "250px",
          }}
        />
        <CardContent>
          <Typography gutterBottom variant="h6" component="div">
            {sample_book.title}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {sample_book.author}
          </Typography>
          <Typography
            component="div"
            sx={{
              display: "flex",
              height: "35px",
              alignItems: "center",
              gap: "8px", // Add spacing between star and rating
            }}
          >
            <StarIcon
              sx={{
                color: "#B8A200",
              }}
            />
            {sample_book.rating}
          </Typography>
        </CardContent>
      </CardActionArea>
      <CardActions>
        <a
          href={`https://www.amazon.in/s?k=${sample_book.title.replace(/ /g, "+")}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{ textDecoration: 'none' }}
        >
          <Button size="small" color="primary">
            Get buy link
          </Button>
        </a>
      </CardActions>
    </Card>
  );
}

export default BookCard;