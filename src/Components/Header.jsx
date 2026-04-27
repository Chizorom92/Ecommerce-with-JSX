import "./Header.css";  

const Header = ({ setPage }) => {
  // const coffee = "\u2615";
  // const plank = "\u{1F331}";
  // const blanket = "\u{1F9E6}"; 

  return (
    <header className="header">
      <div className="header_overlay">
        <div className="heder-content">
          {/* <p className="header_eyebrow"> Kitchen Collection</p> */}
          <h1 className="header_title">
            
            Cookware and Utensils for <em>Every Home</em>
          </h1>
          
          <p className="header_sub">
            Discover our curated selection of hitchen essentials.
          </p>
          
          <div className="header_actions">
            
            <button
              className="header_btn-primary"
              onClick={() => setPage("shop")}
            >

              {" "}  
              Shop Now{" "}

            </button>

            <button
              className="header_btn-secondary"
              onClick={() => setPage("about")}
            >

              Our Story{" "}
            </button>
          </div>
        </div>

        {/* <div className="header_deco-grid">
          {[`${coffee}`, `${blanket}`, `${plank}`].map((emoji, i) => (
            <div
              key={i}
              className="header_deco-cell"
              // style={{ animationDelay: `${i * 0.5}s` }}
            >
              <span className="header_deco-emoji">{emoji}</span>
            </div>
          ))}
          
        </div> */}
      </div>
    </header>
  );
};

export default Header; 
