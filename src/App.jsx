
import { useMemo, useState } from "react";
import { foodItems } from "./data/foodItems";
import "./App.css";

function App() {
  const [budget, setBudget] = useState(150);
  const [cart, setCart] = useState([]);
  const [groupSize, setGroupSize] = useState(3);
  const [pickupPoint, setPickupPoint] = useState("Main Gate");
  const [foodPreference, setFoodPreference] = useState("all");
  const [sortBy, setSortBy] = useState("recommended");
  const [showOrderReview, setShowOrderReview] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  
const affordableItems = useMemo(() => {
  let items = foodItems.filter((item) => item.price <= budget);

  if (foodPreference === "veg") {
    items = items.filter((item) => item.isVeg);
  } else if (foodPreference === "nonveg") {
    items = items.filter((item) => !item.isVeg);
  }

  if (sortBy === "price-low") {
    items.sort((a, b) => a.price - b.price);
  } else if (sortBy === "rating") {
    items.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === "time") {
    items.sort((a, b) => a.prepTime - b.prepTime);
  }

  return items;
}, [budget, foodPreference, sortBy]);


  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  function addToCart(food) {
    setCart((currentCart) => {
      const existingItem = currentCart.find((item) => item.id === food.id);

      if (existingItem) {
        return currentCart.map((item) =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...currentCart, { ...food, quantity: 1 }];
    });
  }

  function removeFromCart(foodId) {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === foodId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  return (
    <div className="app">
      <header className="topbar">
        <a className="brand" href="#home">
          <span className="brand-icon">S</span>
          <span>
            <strong>CampusCircle</strong>
            <small>Good food. Student budgets.</small>
          </span>
        </a>

        <a className="cart-link" href="#squad-order">
          🛒 Your cart <span>{cartCount}</span>
        </a>
      </header>

      <main id="home">
        <section className="hero">
          <div className="hero-content">
            <span className="eyebrow">MADE FOR CAMPUS LIFE 🎓</span>
            <h1>Big cravings.<br />Small budgets.</h1>
            <p>
              Find food that fits your budget, then bring your friends
              together for one squad order.
            </p>
            
            <a className="primary-button" href="#food">
              See Options <span>→</span>
            </a>

          </div>

          <div className="hero-illustration" aria-label="Food illustration">
            <span className="food-circle">🍔</span>
            <span className="floating-food food-one">🍟</span>
            <span className="floating-food food-two">🥤</span>
            <span className="floating-food food-three">🍕</span>
          </div>
        </section>

        <section className="budget-section" id="food">
          <div className="section-heading">
            <div>
              <span className="eyebrow">SMART BUDGET FINDER</span>
              <h2>What's your budget?</h2>
              <p>We'll show you sample meals within your limit.</p>
            </div>

            <div className="budget-amount">₹{budget}</div>
          </div>

          <input
            className="budget-slider"
            type="range"
            min="50"
            max="250"
            step="10"
            value={budget}
            onChange={(event) => setBudget(Number(event.target.value))}
            aria-label="Food budget in rupees"
          />

          <div className="slider-labels">
            <span>₹50</span>
            <span>₹150</span>
            <span>₹250</span>
          </div>


<div className="recommendation-controls">
  <div className="setting-field">
    <label htmlFor="food-preference">Food preference</label>
    <select
      id="food-preference"
      value={foodPreference}
      onChange={(event) => setFoodPreference(event.target.value)}
    >
      <option value="all">All food</option>
      <option value="veg">Vegetarian</option>
      <option value="nonveg">Non-vegetarian</option>
    </select>
  </div>

  <div className="setting-field">
    <label htmlFor="sort-by">Sort meals by</label>
    <select
      id="sort-by"
      value={sortBy}
      onChange={(event) => setSortBy(event.target.value)}
    >
      <option value="recommended">Recommended</option>
      <option value="price-low">Price: low to high</option>
      <option value="rating">Highest rating</option>
      <option value="time">Fastest preparation</option>
    </select>
  </div>
</div>

          <div className="results-heading">
            <h3>Meals for your budget</h3>
            <span>{affordableItems.length} options</span>
          </div>

          {affordableItems.length === 0 ? (
            <p className="empty-state">
              No meals fit this budget yet. Try increasing your limit.
            </p>
          ) : (
            <div className="food-grid">
              {affordableItems.map((food) => (
                <article className="food-card" key={food.id}>
                  <div className="food-art">
                    <span>{food.emoji}</span>
                    <span className="veg-tag">
                      {food.isVeg ? "🟢 Veg" : "🔴 Non-veg"}
                    </span>
                  </div>

                  <div className="food-details">
                    <div className="food-title-row">
                      <h4>{food.name}</h4>
                      <span className="rating">★ {food.rating}</span>
                    </div>

                    <p className="restaurant">{food.restaurant}</p>
                    <p className="description">{food.description}</p>

                    <div className="food-footer">
                      <div>
                        <strong>₹{food.price}</strong>
                        <small> · {food.prepTime} min</small>
                      </div>
                      <button
                        className="add-button"
                        onClick={() => addToCart(food)}
                      >
                        + Add
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <section className="squad-section" id="squad-order">
          <div className="squad-heading">
            <div>
              <span className="eyebrow">BETTER TOGETHER 👯</span>
              <h2>Squad Order</h2>
              <p>Add food to see your group's running total.</p>
            </div>
            <span className="squad-emoji">🧑‍🤝‍🧑</span>
          </div>

          {cart.length === 0 ? (
            <div className="empty-cart">
              <span>🛍️</span>
              <p>Your squad cart is empty.</p>
              <small>Add a meal above to get started.</small>
            </div>
          ) : (
            <>
              <div className="cart-items">
                {cart.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <span className="cart-food-emoji">{item.emoji}</span>
                    <div className="cart-item-info">
                      <strong>{item.name}</strong>
                      <small>₹{item.price} each</small>
                    </div>

                    <div className="quantity-controls">
                      <button
                        onClick={() => removeFromCart(item.id)}
                        aria-label={`Remove one ${item.name}`}
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => addToCart(item)}
                        aria-label={`Add one ${item.name}`}
                      >
                        +
                      </button>
                    </div>

                    <strong className="line-total">
                      ₹{item.price * item.quantity}
                    </strong>
                  </div>
                ))}
              </div>

              
<div className="cart-summary">
  <span>{cartCount} items · Sample subtotal</span>
  <strong>₹{cartTotal}</strong>
</div>

<div className="group-settings">
  <div className="setting-field">
    <label htmlFor="group-size">Who's ordering?</label>
    <select
      id="group-size"
      value={groupSize}
      onChange={(event) => setGroupSize(Number(event.target.value))}
    >
      <option value={1}>Just me</option>
      <option value={2}>2 students</option>
      <option value={3}>3 students</option>
      <option value={4}>4 students</option>
      <option value={5}>5 students</option>
    </select>
  </div>

  <div className="setting-field">
    <label htmlFor="pickup-point">Campus pickup point</label>
    <select
      id="pickup-point"
      value={pickupPoint}
      onChange={(event) => setPickupPoint(event.target.value)}
    >
      <option value="Main Gate">Main Gate</option>
      <option value="Library Entrance">Library Entrance</option>
      <option value="Hostel Block">Hostel Block</option>
      <option value="Student Activity Centre">
        Student Activity Centre
      </option>
    </select>
  </div>
</div>

<div className="contribution-panel">
  <span className="eyebrow">YOUR SQUAD BREAKDOWN</span>
  <div className="contribution-row">
    <span>Estimated contribution per student</span>
    <strong>
      ₹{(cartTotal / groupSize).toFixed(2)}
    </strong>
  </div>
  <div className="contribution-row">
    <span>Group subtotal</span>
    <strong>₹{cartTotal}</strong>
  </div>
  <div className="contribution-row">
    <span>Pickup point</span>
    <strong>{pickupPoint}</strong>
  </div>
</div>

<button
  className="checkout-button"
  onClick={() => setShowOrderReview(true)}
>
  Review demo order →
</button>


{showOrderReview && (
  <div className="review-overlay">
    <section
      className="review-panel"
      role="dialog"
      aria-modal="true"
      aria-labelledby="review-title"
    >
      <button
        className="review-close"
        onClick={() => {
          setShowOrderReview(false);
          setOrderConfirmed(false);
        }}
        aria-label="Close order review"
      >
        ×
      </button>

      {!orderConfirmed ? (
        <>
          <span className="eyebrow">ORDER SUMMARY</span>
          <h3 id="review-title">Your squad order 🛍️</h3>
          <p className="review-subtitle">
            Check your group's estimated order before confirming.
          </p>

          {cart.map((item) => (
            <div className="review-item" key={item.id}>
              <span>
                {item.emoji} {item.name} × {item.quantity}
              </span>
              <strong>₹{item.price * item.quantity}</strong>
            </div>
          ))}

          <div className="review-item">
            <span>Group size</span>
            <strong>{groupSize} students</strong>
          </div>

          <div className="review-item">
            <span>Campus pickup</span>
            <strong>{pickupPoint}</strong>
          </div>

          <div className="review-total">
            <span>Sample subtotal</span>
            <strong>₹{cartTotal}</strong>
          </div>

          <div className="review-contribution">
            <span>Estimated per student</span>
            <strong>₹{(cartTotal / groupSize).toFixed(2)}</strong>
          </div>

          <p className="demo-note">
            Demo only. No real Swiggy order, payment, or pickup
            booking will be created. Fees and taxes are excluded.
          </p>

          <button
            className="checkout-button"
            disabled={cart.length === 0}
            onClick={() => setOrderConfirmed(true)}
          >
            Confirm Demo Order ✓
          </button>
        </>
      ) : (
        <div className="confirmation-content">
          <div
            style={{
              fontSize: "3rem",
              textAlign: "center",
              marginBottom: "12px"
            }}
          >
            ✅
          </div>

          <span className="eyebrow">DEMO CONFIRMATION</span>

          <h3 id="review-title">Your squad order is confirmed!</h3>

          <p className="review-subtitle">
            Great choice! Your CampusCircle demo flow is complete.
          </p>

          <div className="review-item">
            <span>Demo order ID</span>
            <strong>CC-DEMO-001</strong>
          </div>

          <div className="review-item">
            <span>Items</span>
            <strong>{cartCount}</strong>
          </div>

          <div className="review-item">
            <span>Group size</span>
            <strong>{groupSize} students</strong>
          </div>

          <div className="review-item">
            <span>Pickup point</span>
            <strong>{pickupPoint}</strong>
          </div>

          <div className="review-total">
            <span>Sample subtotal</span>
            <strong>₹{cartTotal}</strong>
          </div>

          <div className="review-contribution">
            <span>Estimated per student</span>
            <strong>₹{(cartTotal / groupSize).toFixed(2)}</strong>
          </div>

          <p className="demo-note">
            This is a prototype demonstration only. The order ID is
            illustrative; no real order, payment, restaurant notification,
            or pickup booking has been created.
          </p>

          <button
            className="checkout-button"
            onClick={() => {
              setShowOrderReview(false);
              setOrderConfirmed(false);
            }}
          >
            Done — Back to CampusCircle
          </button>
        </div>
      )}
    </section>
  </div>
)}



              <p className="demo-note">
                Demo only: delivery fees, taxes, discounts and payment are
                not included. No real order will be placed.
              </p>
            </>
          )}
        </section>

        <footer>
          <strong>CampusCircle</strong>
          <p>A proposed student-focused Swiggy experience · Prototype demo</p>
        </footer>
      </main>
    </div>
  );
}

export default App;
