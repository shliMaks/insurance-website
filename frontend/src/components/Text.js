import React, { Component } from "react";


export default class Text extends Component {
  constructor(props) {
    super(props);
  }

  render() {
    const { text, photoNum, date } = this.props;

    return (
      <div className="insurance-info-container">
        <div className="main-text-photo-container">
          <img className="main-text-photo" alt={text.title}
            src={`/static/images/insurance_text${photoNum}.webp`} />
        </div>
        <div className="insurance-info-details">
          <p className="insurance-info-date">{date}</p>
          <p className="insurance-info-text-creator">by admin</p>
        </div>
        <h2 className="insurance-info-title">{text.title}</h2>
        <h3 className="insurance-info-description"
          dangerouslySetInnerHTML={{ __html: text.main_text }} />
      </div>
    );
  }

}
