import React, { Component } from "react";

export default class Service extends Component {
  render() {
    const { iconPath, title, description, url } = this.props;

    return (
      <div className="service-card">
        <a href={url}>
          <img src={`/static/images/icons/${iconPath}.webp`}
            alt={`Фото ${title}`} className="service-icon" />
          <h3 className="service-title">{title}</h3>
        </a>
        <div className="service-title-underline"></div>
        <p className="service-description">{description}</p>
      </div>
    );
  }
}

