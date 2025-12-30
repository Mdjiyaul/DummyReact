import { Component } from "react";

class MovieCards extends Component{
    render(){
        return<>
            <div id="movie_card">
                <img className="movie_card_items movie_img" src={this.props.imgSrc} alt="img" />
                <h1 className="movie_card_items movie_title">{this.props.title}</h1>
                <p className="movie_card_items movie_desc">{this.props.description}</p>
                <p className="movie_card_items movie_genre">Genre : {this.props.genre}</p>
                <span className="movie_card_items movie_release_year">Release Year : {this.props.releaseYear}</span>
                <p className="movie_card_items movie_rating">Rating : <span>{this.props.rating}</span></p>
                <span className="movie_card_items movie_duration">Duration : {this.props.duration}</span>
            </div>
        </>
    }
}

export default MovieCards;