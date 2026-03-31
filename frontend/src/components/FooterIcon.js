import React, { Component } from "react";

export default class FooterIcon extends Component {
  render() {


    const iconSrc = `/static/images/icons/`;

    return (
      <div className="footer-icons">
        <div className="footer-icon">
          <a href="https://maps.app.goo.gl/XLM4M8JLaB6iC8GF7" className="footer-icon-image" target="_blank">
            <img src="/static/images/icons/google-maps.webp" className="footer-icon-image"
              alt={`google maps`} />
          </a>
        </div>
        <div className="footer-icon">
          <img src={`${iconSrc}telegram.webp`} alt="telegram" className="footer-icon-image" />
        </div>
        <div className="footer-icon">
          <img src={`${iconSrc}instagram.webp`} alt="instagram" className="footer-icon-image" />
        </div>
        <div className="footer-icon">
          <img src={`${iconSrc}tiktok.webp`} alt="tiktok" className="footer-icon-image" />
        </div>
      </div>
    );
  }
}
