export default function Header() {
  return (
    <header id="home">
      <div className="content">
        <h1>
          Welcome To <span className="primary-text">Food Lover</span> Restaurant
        </h1>

        <p>Here you can find most delicacies food in the world</p>

        <a
          className="btn btn-primary"
          href="#menu"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById("menu")?.scrollIntoView({
              behavior: "smooth",
            });
          }}>
          View Menu
        </a>
      </div>
    </header>
  );
}
