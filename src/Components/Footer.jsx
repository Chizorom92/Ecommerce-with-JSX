import "./Footer.css";

const Footer = ({ setPage }) => {
  const copyRighthex = "\xA9";
  const spark = "\u2726";

  
  const colums = [
    { heading: "shop", links: ["ALL Products", "Kitchen", "Home", "Garden"] },
    { heading: "Company", links: ["About us", "Journals", "Blog", "Press"] },
    { heading: "Support", links: ["FAQ", "Shipping", "Return", "Contact"] },
  ];

  return (
    <footer className="footer">
      <div className="footer_inner">
        <div className="footer_brand">
          <button className="footer_logo" onClick={() => setPage("home")}>
            KONGA<span className="footer_logo-dot">SHOP</span>
          </button>

          <p className="footer_tagline">
            KONGA is an online business ecommerce web app.
          </p>

          <div className="footer_socials">
            {[`${spark} IG`, `${spark} PIN`, `${spark} TK `].map((sparks) => (
              <span key={sparks} className="footer_social " onClick={() => setPage('about', 'cart')} >
                {" "}
                {sparks}{" "}
              </span>
            ))}
          </div>
          
        </div>
        {/*for html use bracket. js use braces */}

        {colums.map((colum) => (
          <div key={colum.heading} className="footer_col">
            <p className="footer_col-heading"> {colum.heading}</p>

            {colum.links.map((link) => (
              <button
                key={link}
                className="footer_link"
                onClick={() => setPage("shop", "company")}
              >
                
                {link}
              </button>
            ))}
          </div>
        ))}
      </div>


  


      <div className="footer_copy">
        <h4 className="footer">
          {" "}
          {copyRighthex} 2026 Shopping Cart. All rights reserved{" "}
        </h4>
      </div>
    </footer>
  );
};

export default Footer;
