import React, { Component } from "react";
import FooterLine from "./FooterLine";
import FooterIcon from "./FooterIcon";

export default class Footer extends Component {
  render() {
    return (
      <footer>
        <FooterLine />
        <div className="footer">
          <div className="footer-column">
            <div className="footer-block">
              <h3 className="footer-title">Polis24.in.ua</h3>
              <p>
                Ми працюємо на ринку страхових
                послуг з 2008р. Наша мета допомогти
                вам обрати оптимальний продукт
              </p>
              <p className="footer-contact">
                <span>Адреса: 02156, м.Київ, вул. Братиславська 26</span>
                <span>Телефон: +38 (067) 311-55-12</span>
                <span>Пошта: polis24.in.ua@gmail.com</span>
              </p>
            </div>
            <FooterIcon />
          </div>

          <div className="footer-map">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d657.3971348543679!2d30.6238879401333!3d50.470954483154394!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40d4d00fe78fbc0f%3A0x45190fb8ce21efd7!2sPolisy%20Strakhuvannya%20%22Oranta%22!5e1!3m2!1sen!2sua!4v1739647973306!5m2!1sen!2sua"
              width="350" height="260" allowFullScreen=""
              loading="lazy" referrerPolicy="no-referrer-when-downgrade"></iframe>
          </div>
          <div className="footer-column footer-pages">
            <h3 className="footer-title">Ми пропонуємо послуги:</h3>
            <ul className="footer-links">
              <li><a href="/phone-call">Оформлення страхівки по телефону</a></li>
              <li><a href="/osago">Автоцивілка</a></li>
              <li><a href="/zelena-karta">Зелена карта</a></li>
              <li><a href="/kasko">Нещасний випадок</a></li>
              <li><a href="/turystychna">Туристичне страхування</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">© 2025 polis.24.in.ua Всі права захищені</div>
      </footer>
    );
  }
}
