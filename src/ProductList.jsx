import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addItem } from "./CartSlice";
import CartItem from "./CartItem";

const plantsArray = [
  {
    category: "Air Purifying Plants",
    plants: [
      { name: "Snake Plant", image: "https://placehold.co/300x200?text=Snake+Plant", description: "Tough, low-maintenance plant that filters indoor air.", cost: 15 },
      { name: "Peace Lily", image: "https://placehold.co/300x200?text=Peace+Lily", description: "Elegant white blooms and glossy leaves for shaded rooms.", cost: 18 },
      { name: "Spider Plant", image: "https://placehold.co/300x200?text=Spider+Plant", description: "Fast-growing plant with arching striped leaves.", cost: 12 },
      { name: "Pothos", image: "https://placehold.co/300x200?text=Pothos", description: "Trailing vine that thrives in low light.", cost: 10 },
      { name: "Boston Fern", image: "https://placehold.co/300x200?text=Boston+Fern", description: "Lush fronds that add humidity and texture.", cost: 20 },
      { name: "Rubber Plant", image: "https://placehold.co/300x200?text=Rubber+Plant", description: "Bold, glossy leaves that make a strong statement.", cost: 25 },
    ],
  },
  {
    category: "Succulents and Cacti",
    plants: [
      { name: "Aloe Vera", image: "https://placehold.co/300x200?text=Aloe+Vera", description: "Soothing gel-filled leaves that need little water.", cost: 9 },
      { name: "Echeveria", image: "https://placehold.co/300x200?text=Echeveria", description: "Rosette succulent in soft blue-green tones.", cost: 8 },
      { name: "Jade Plant", image: "https://placehold.co/300x200?text=Jade+Plant", description: "Thick-leaved plant that can live for decades.", cost: 14 },
      { name: "Haworthia", image: "https://placehold.co/300x200?text=Haworthia", description: "Compact plant with striped, patterned leaves.", cost: 11 },
      { name: "String of Pearls", image: "https://placehold.co/300x200?text=String+of+Pearls", description: "Cascading strands of bead-like leaves.", cost: 16 },
      { name: "Zebra Cactus", image: "https://placehold.co/300x200?text=Zebra+Cactus", description: "Small cactus with striking white ridges.", cost: 13 },
    ],
  },
  {
    category: "Low Light Plants",
    plants: [
      { name: "ZZ Plant", image: "https://placehold.co/300x200?text=ZZ+Plant", description: "Glossy, drought-tolerant plant for dim corners.", cost: 22 },
      { name: "Parlor Palm", image: "https://placehold.co/300x200?text=Parlor+Palm", description: "Classic palm that suits indoor spaces.", cost: 28 },
      { name: "Cast Iron Plant", image: "https://placehold.co/300x200?text=Cast+Iron+Plant", description: "Nearly indestructible plant for low-light rooms.", cost: 19 },
      { name: "Chinese Evergreen", image: "https://placehold.co/300x200?text=Chinese+Evergreen", description: "Colorful leaves with very low care needs.", cost: 17 },
      { name: "Dracaena", image: "https://placehold.co/300x200?text=Dracaena", description: "Upright plant with long, striped leaves.", cost: 21 },
      { name: "Philodendron", image: "https://placehold.co/300x200?text=Philodendron", description: "Heart-shaped leaves on a easy-care vine.", cost: 15 },
    ],
  },
];

function ProductList() {
  const [page, setPage] = useState("plants");
  const [addedToCart, setAddedToCart] = useState({});
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const cartQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  function handleAddToCart(plant) {
    dispatch(addItem(plant));
    setAddedToCart((prev) => ({ ...prev, [plant.name]: true }));
  }

  return (
    <div>
      <nav className="navbar">
        <span className="brand">Paradise Nursery</span>
        <button onClick={() => setPage("home")}>Home</button>
        <button onClick={() => setPage("plants")}>Plants</button>
        <button onClick={() => setPage("cart")}>
          Cart <span className="cart-badge">{cartQuantity}</span>
        </button>
      </nav>

      {page === "home" && (
        <h2>Welcome to Paradise Nursery, where green meets serenity!</h2>
      )}

      {page === "cart" && <CartItem />}

      {page === "plants" && (
        <div className="product-grid">
          {plantsArray.map((category, index) => (
            <div key={index}>
              <h2>{category.category}</h2>
              <div className="product-list">
                {category.plants.map((plant) => (
                  <div className="product-card" key={plant.name}>
                    <img src={plant.image} alt={plant.name} />
                    <h3>{plant.name}</h3>
                    <p>{plant.description}</p>
                    <p>${plant.cost}</p>
                    <button
                      disabled={addedToCart[plant.name]}
                      onClick={() => handleAddToCart(plant)}
                    >
                      {addedToCart[plant.name] ? "Added to Cart" : "Add to Cart"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductList;