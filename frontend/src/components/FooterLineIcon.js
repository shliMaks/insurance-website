import React, { Component } from "react";

export default class FooterLineIcon extends Component {
  constructor(props) {
    super(props);

    this.state = {
      regUrl: "/static/images/icons/",
    };
  }

  render() {
    const { icon } = this.props;
    const { isHovered, regUrl } = this.state;

    return (
      <div
        className={`footer-line-icon ${icon}`}
        style={{
          backgroundImage: `url(${regUrl}${icon}.webp)`,
        }}
      // onMouseEnter={this.handleMouseEnter}
      // onMouseLeave={this.handleMouseLeave}
      ></div>
    );
  }
}
