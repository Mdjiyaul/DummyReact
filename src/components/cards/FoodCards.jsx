import { Component } from "react";

class FoodCards extends Component{
    constructor(props){
        super(props);
    }
    render(){
        console.log(this.props);
        
        return <>
            <div id="food_card">
                <img className="food_card_items food_img" src={this.props.imgSrc} alt="img" />
                <h1 className="food_card_items food_title">{this.props.title}</h1>
                <p className="food_card_items food_desc">{this.props.description}</p>
                <span className="food_card_items food_category">Category : {this.props.category}</span>
                <strong className="food_card_items food_price">₹ : {this.props.price} /-</strong>
                <p className="food_card_items food_rating">Rating : <span>{this.props.rating}</span></p>
                <p className="food_card_items food_amenities">isVeg : {this.props.isVeg}</p>
            </div>
        </>
    }
}

export default FoodCards;