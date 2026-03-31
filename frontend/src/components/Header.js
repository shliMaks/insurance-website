import React, { Component } from "react";

class Header extends Component {
  constructor(props) {
    super(props);
    this.state = {
      currentPath: window.location.pathname,
    };
  }

  isActive(path) {
    return this.state.currentPath === path;
  }

  render() {
    const menuItems = [
      { label: "Головна", path: "/" },
      { label: "Автоцивілка", path: "/osago" },
      { label: "Зелена карта", path: "/zelena-karta" },
      { label: "Нещасний випадок", path: "/neshchasnyi-vypadok" },
      { label: "Туристична", path: "/turystychna" },
    ];

    return (
      <header className="header">
        <div className="header-container">
          {/* Logo */}
          <div className="header-logo">
            <a href="/">Polis24.in.ua</a>
          </div>

          {/* Navigation */}
          <nav className="header-nav">
            <ul className="header-nav-list">
              {menuItems.map((item) => (
                <li key={item.path} className="header-nav-item">
                  <a href={item.path}
                    className={`header-nav-link ${this.isActive(item.path) ? "header-active" : ""}`}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact Information */}
          <div className="header-contact">
            <p>
              <a href="tel:0673115512" className="header-contact-link">
                +38 (067) 311-55-12
              </a>
            </p>
          </div>
        </div>
      </header>
    );
  }
}

export default Header;
