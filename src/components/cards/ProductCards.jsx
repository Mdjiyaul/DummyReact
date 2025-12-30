import { Component } from "react";

class ProductCards extends Component{
    render(){
        return<>
            <div id="movie_card">
                <img className="product_card_items movie_img" src={this.props.imgSrc} alt="img" />
                <h1 className="product_card_items movie_title">{this.props.title}</h1>
                <p className="product_card_items movie_desc">{this.props.description}</p>
                <span className="product_card_items movie_brand">Brand : {this.props.brand}</span>
                <strong className="product_card_items product_price">₹ : {this.props.price} /-</strong>
                <p className="product_card_items movie_rating">Rating : <span>{this.props.rating}</span></p>
                <p className="product_card_items product_inStock"> {this.props.inStock}</p>
            </div>
        </>
    }
}

export default ProductCards;