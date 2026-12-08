import "./Header.css"

function Header() {
  return (
    <>
      <div className="header-main">
        <div className="header-left">
          <img src="null" alt="" />
          <h2>GAMESHOP</h2>
        </div>
        <nav>
            <a href="">Žaidimų parduotuvė</a>
            <a href="">LT / EUR</a>
        </nav>
      </div>
      <div className="hero">
        <h3 className="special"></h3>
        <h1>Kitas tavo nuotykis</h1>
        <h3>Atrask. Žaisk. Kartok.</h3>
      </div>
    </>
  );
}

export default Header;
