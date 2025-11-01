import React from "react";
import "../styles/ProductsGrid.css";

const products = [
  {
    id: 1,
    name: "PPX0C MILKYWAY DRESS IN...",
    subtitle: "Sign in or Create an account to see pricing",
    image: "https://media.istockphoto.com/id/2191668141/photo/womans-luxury-leather-bag-mock-up-3d-rendering.jpg?s=1024x1024&w=is&k=20&c=RPQHO2lL99cq5keCLrXxp-tYFMmrDGzq8rXsfL7vW28=",
    label: "NEW PRODUCT",
    outOfStock: false,
    favourite: false
  },
  {
    id: 2,
    name: "PPX0C MILKYWAY DRESS IN...",
    subtitle: "Sign in or Create an account to see pricing",
    image: "https://media.istockphoto.com/id/2191668141/photo/womans-luxury-leather-bag-mock-up-3d-rendering.jpg?s=1024x1024&w=is&k=20&c=RPQHO2lL99cq5keCLrXxp-tYFMmrDGzq8rXsfL7vW28=",
    label: null,
    outOfStock: true,
    favourite: false
  },
  {
    id: 3,
    name: "PRODUCT NAME",
    subtitle: "Sign in or Create an account to see pricing",
    image: "https://media.istockphoto.com/id/2191668141/photo/womans-luxury-leather-bag-mock-up-3d-rendering.jpg?s=1024x1024&w=is&k=20&c=RPQHO2lL99cq5keCLrXxp-tYFMmrDGzq8rXsfL7vW28=",
    label: null,
    outOfStock: false,
    favourite: true
  },
  {
    id: 4,
    name: "PRODUCT NAME",
    subtitle: "Sign in or Create an account to see pricing",
    image: "https://media.istockphoto.com/id/2191668141/photo/womans-luxury-leather-bag-mock-up-3d-rendering.jpg?s=1024x1024&w=is&k=20&c=RPQHO2lL99cq5keCLrXxp-tYFMmrDGzq8rXsfL7vW28=",
    label: null,
    outOfStock: false,
    favourite: false
  },
  {
    id: 5,
    name: "PRODUCT NAME",
    subtitle: "Sign in or Create an account to see pricing",
    image: "https://media.istockphoto.com/id/2191668141/photo/womans-luxury-leather-bag-mock-up-3d-rendering.jpg?s=1024x1024&w=is&k=20&c=RPQHO2lL99cq5keCLrXxp-tYFMmrDGzq8rXsfL7vW28=",
    label: null,
    outOfStock: false,
    favourite: false
  },
  {
    id: 6,
    name: "PRODUCT NAME",
    subtitle: "Sign in or Create an account to see pricing",
    image: "https://media.istockphoto.com/id/2191668141/photo/womans-luxury-leather-bag-mock-up-3d-rendering.jpg?s=1024x1024&w=is&k=20&c=RPQHO2lL99cq5keCLrXxp-tYFMmrDGzq8rXsfL7vW28=",
    label: null,
    outOfStock: false,
    favourite: true
  },
  {
    id: 7,
    name: "PPX0C MILKYWAY DRESS IN...",
    subtitle: "Sign in or Create an account to see pricing",
    image: "https://media.istockphoto.com/id/2191668141/photo/womans-luxury-leather-bag-mock-up-3d-rendering.jpg?s=1024x1024&w=is&k=20&c=RPQHO2lL99cq5keCLrXxp-tYFMmrDGzq8rXsfL7vW28=",
    label: "NEW PRODUCT",
    outOfStock: false,
    favourite: false
  },
  {
    id: 8,
    name: "PPX0C MILKYWAY DRESS IN...",
    subtitle: "Sign in or Create an account to see pricing",
    image: "https://media.istockphoto.com/id/2191668141/photo/womans-luxury-leather-bag-mock-up-3d-rendering.jpg?s=1024x1024&w=is&k=20&c=RPQHO2lL99cq5keCLrXxp-tYFMmrDGzq8rXsfL7vW28=",
    label: "NEW PRODUCT",
    outOfStock: false,
    favourite: false
  },
  {
    id: 9,
    name: "PPX0C MILKYWAY DRESS IN...",
    subtitle: "Sign in or Create an account to see pricing",
    image: "https://media.istockphoto.com/id/2191668141/photo/womans-luxury-leather-bag-mock-up-3d-rendering.jpg?s=1024x1024&w=is&k=20&c=RPQHO2lL99cq5keCLrXxp-tYFMmrDGzq8rXsfL7vW28=",
    label: "NEW PRODUCT",
    outOfStock: false,
    favourite: false
  },
  {
    id: 10,
    name: "PPX0C MILKYWAY DRESS IN...",
    subtitle: "Sign in or Create an account to see pricing",
    image: "https://media.istockphoto.com/id/2191668141/photo/womans-luxury-leather-bag-mock-up-3d-rendering.jpg?s=1024x1024&w=is&k=20&c=RPQHO2lL99cq5keCLrXxp-tYFMmrDGzq8rXsfL7vW28=",
    label: "NEW PRODUCT",
    outOfStock: false,
    favourite: false
  },
  {
    id: 11,
    name: "PPX0C MILKYWAY DRESS IN...",
    subtitle: "Sign in or Create an account to see pricing",
    image: "https://media.istockphoto.com/id/2191668141/photo/womans-luxury-leather-bag-mock-up-3d-rendering.jpg?s=1024x1024&w=is&k=20&c=RPQHO2lL99cq5keCLrXxp-tYFMmrDGzq8rXsfL7vW28=",
    label: "NEW PRODUCT",
    outOfStock: false,
    favourite: false
  },
  {
    id: 12,
    name: "PPX0C MILKYWAY DRESS IN...",
    subtitle: "Sign in or Create an account to see pricing",
    image: "https://media.istockphoto.com/id/2191668141/photo/womans-luxury-leather-bag-mock-up-3d-rendering.jpg?s=1024x1024&w=is&k=20&c=RPQHO2lL99cq5keCLrXxp-tYFMmrDGzq8rXsfL7vW28=",
    label: "NEW PRODUCT",
    outOfStock: false,
    favourite: true
  }
];
function ProductsGrid({ columns }) {
  return (
    <section
      className="products-grid"
      style={{ gridTemplateColumns:` repeat(${columns}, 1fr) `}}
    >
      {products.map((p) => (
        <div className="product-card" key={p.id}>
          <div className="product-img-wrap">
            {p.label && <span className="product-label">{p.label}</span>}
            <img src={p.image} alt={p.name} className="product-img" />
            {p.outOfStock && (
              <span className="product-out-stock">OUT OF STOCK</span>
            )}
          </div>
          <div className="product-info">
            <div className="product-name">{p.name}</div>
            <div className="product-desc">{p.subtitle}</div>
            <span className="product-fav">{p.favourite ? "❤" : "🤍"}</span>
          </div>
        </div>
      ))}
    </section>
  );
}



export default ProductsGrid;