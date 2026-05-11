import aboutImg from "../assets/images/about_img.png";

export default function About() {
  return (
    <section id="about">
      <div className="container">
        <div className="title">
          <h2>The Food Lover History</h2>
          <p>More than 25+ years of experience</p>
        </div>

        <div className="about-content">
          <div>
            <p>
              At The Food Lover, we craft delicious meals using fresh
              ingredients and rich flavors inspired by cuisines from around the
              world.
            </p>

            <p>
              From pizzas to steaks, every dish is prepared with care to satisfy
              every taste and bring people together.
            </p>

            <a href="#offers" className="btn btn-secondary">
              LEARN MORE
            </a>
          </div>

          <img src={aboutImg} alt="About Food Lover" />
        </div>
      </div>
    </section>
  );
}
