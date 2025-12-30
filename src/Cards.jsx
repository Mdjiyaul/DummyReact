import { Component } from "react";
import { hotelCards,foodCards,movieCards,productCards } from "./Data";
import HotelCards from "./components/cards/HotelCards";
import FoodCards from "./components/cards/FoodCards";
import MovieCards from "./components/cards/MovieCards";
import ProductCards from "./components/cards/ProductCards";

export default class Cards extends Component{
    constructor(props){
        super(props)
    }
    render(){
        // console.log(this.props);
        console.log(hotelCards);
        return <>
            {/* <div id="basic_cards">
                <img style={{width:"200px",height:"200px"}} src={this.props.imgsrc} alt={this.props.imgAlt} />
                <h1>{this.props.title}</h1>
                <p>{this.props.description}</p>
            </div> */}
            <h1 id="hotel_heading">5 ⭐ Hotels</h1>
            <div id="hotel_cards_container">
                {hotelCards.map(res =>{
                    return  <HotelCards title={res.title} imgSrc={res.imgSrc} description={res.description} location={res.location} pricePerNight={res.pricePerNight} rating={res.rating} amenities={res.amenities.map(ame => <ul><li>{ame}</li></ul>)}/>
                })}
            </div>

            <h1 id="food_heading">5 ⭐ Foods</h1>
            <div id="food_cards_container">
                {foodCards.map(foodCard =>{
                    return  <FoodCards title={foodCard.title} imgSrc={foodCard.imgSrc} description={foodCard.description} category={foodCard.category} price={foodCard.price} rating={foodCard.rating} isVeg={foodCard.isVeg ? "💚" : "❌"}/>
                })}
            </div>

            <h1 id="movie_heading">⭐ Movies ⭐</h1>
            <div id="movie_cards_container">
                {movieCards.map(movieCard =>{
                    return  <MovieCards title={movieCard.title} imgSrc={movieCard.imgSrc} description={movieCard.description} duration={movieCard.duration} releaseYear={movieCard.releaseYear} rating={movieCard.rating} genre={movieCard.genre.map(ame => <ul><li>{ame}</li></ul>)}/>
                })}
            </div>

            <h1 id="food_heading">5 ⭐ Products</h1>
            <div id="food_cards_container">
                {productCards.map(productCard =>{
                    return  <ProductCards title={productCard.title} imgSrc={productCard.imgSrc} description={productCard.description} brand={productCard.brand} price={productCard.price} rating={productCard.rating} inStock={productCard.inStock ? "In Stock" : "Sorry, Out of Stock."}/>
                })}
            </div>
        </>
    }
}