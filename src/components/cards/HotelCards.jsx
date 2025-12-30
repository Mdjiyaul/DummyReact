import { Component } from "react";

class HotelCards extends Component{
    constructor(props){
        super(props);
    }
    render(){
        console.log(this.props);
        
        return<>
            <div id="hotel_card">
                <h1 className="hotel_card_items hotel_title">{this.props.title}</h1>
                <img className="hotel_card_items hotel_img" src={this.props.imgSrc} alt="img" />
                <p className="hotel_card_items hotel_desc">{this.props.description}</p>
                <span className="hotel_card_items hotel_loc">📍{this.props.location}</span>
                <strong className="hotel_card_items hotel_price">₹ : {this.props.pricePerNight} /-</strong>
                <p className="hotel_card_items hotel_rating">Rating : <span>{this.props.rating}</span></p>
                <p className="hotel_card_items hotel_amenities">Amenities : {this.props.amenities}</p>
            </div>
        </>
    }
}
export default HotelCards;