import ReactDOM from "react-dom/client";

const quote = "Смысл жизни в том, чтобы жить, а не существовать";

ReactDOM.createRoot(document.getElementById("root")).render(
  <h3>
    {quote} &copy;
  </h3>
);