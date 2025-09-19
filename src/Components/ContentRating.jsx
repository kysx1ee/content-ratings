
import React, { Component } from 'react';
import './ContentRating.css';

class ContentRating extends Component {
  constructor() {
    super();
    this.state ={
      likes: 0,
      dislikes: 0,
      handleLike:() => {
        this.setState((prevState) => ({
          likes: prevState.likes +1
        }));
      },

      handleDislike:() => {
        this.setState((prevState) => ({
          dislikes: prevState.dislikes +1
        }));

      }
    }

      }
  render() {
    return (
     <>
        <div className='content_rating'>

        <p>
          Social media has become a powerful tool for communication and entertainment, 
          but some users like it for staying connected while others dislike 
          it due to its impact on mental health and privacy.
        </p>

          <div className='rating-buttons'>

          <button className="like-button" onClick={this.state.handleLike} >
            Like ({this.state.likes})
          </button>
          <button className="dislike-button" onClick={this.state.handleDislike} >
            Dislike ({this.state.dislikes})
          </button>
          </div>
        </div>
     </>
    );
  }
}

export default ContentRating;
