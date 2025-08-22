import React from "react";

const ServiceCard = ({ serviceName, price, fabricsAvailable }) => (
  <div style={{ margin: "10px", padding: "10px", border: "1px solid black" }}>
    <h4>{serviceName}</h4>
    <p>Price: ₹{price}</p>
    <p>Fabrics:</p>
    <ul>
      {fabricsAvailable.map((f, i) => (
        <li key={i}>{f}</li>
      ))}
    </ul>
  </div>
);

export default function TailorShop() {
  const services = [
    { serviceName: "Shirt", price: 20, fabricsAvailable: ["Cotton", "Linen", "Polyester"] },
    { serviceName: "Pants", price: 30, fabricsAvailable: ["Denim", "Wool", "Chino"] },
    { serviceName: "Lehenga", price: 150, fabricsAvailable: ["Silk", "Georgette", "Chiffon"] },
    { serviceName: "Blouse", price: 40, fabricsAvailable: ["Cotton", "Silk", "Satin"] },
  ];
  return (
    <div>
      <h2>Tailoring Services</h2>
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {services.map((s, i) => (
          <ServiceCard key={i} {...s} />
        ))}
      </div>
    </div>
  );
}