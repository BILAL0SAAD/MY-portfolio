import { socialImgs } from "../constants";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="flex flex-col justify-center">
          <a className="footer-mail" href="mailto:belalsaad2001@gmail.com">
            belalsaad2001@gmail.com
          </a>
        </div>

        <div className="socials">
          {socialImgs.map((social) => (
            <a
              key={social.name}
              className="icon"
              href={social.url}
              target="_blank"
              rel="noreferrer noopener"
              aria-label={social.name}
            >
              <img src={social.imgPath} alt="" width="24" height="24" />
            </a>
          ))}
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-center sm:text-end">
            &copy; {new Date().getFullYear()} MHD Bilal Saad
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
