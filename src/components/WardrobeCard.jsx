// import React, { useState } from "react";
// import "../styles/WardrobeCard.css";

// function WardrobeCard({ item, onDelete }) {

//   const [showDetails, setShowDetails] = useState(false);

//   return (
//     <div
//       className="wardrobe-card"
//       onClick={() => setShowDetails(!showDetails)}
//     >
//       <div className="image-wrapper">
//         <img src={item.image} alt={item.name} />

//         {/* Quantity Badge */}
//         {/* {item.quantity > 1 && (
//           <span className="count-badge">
//             x{item.quantity}
//           </span>
//         )} */}
//       </div>

//       <p className="item-name">{item.name}</p>

//       {showDetails && (
//         <div className="card-details">
//           <p><strong>Category:</strong> {item.category}</p>

//           <button
//             className="delete-btn"
//             onClick={(e) => {
//               e.stopPropagation();
//               onDelete();
//             }}
//           >
//             Delete
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }

// export default WardrobeCard;

// import React, { useState } from "react";
// import "../styles/WardrobeCard.css";

// function WardrobeCard({ item }) {

//   const [showDetails, setShowDetails] = useState(false);

//   return (
//     <div
//       className="wardrobe-card"
//       onClick={() => setShowDetails(!showDetails)}
//     >
//       <img src={item.image} alt={item.name} />

//       <p>{item.name}</p>

//       {showDetails && (
//         <div>
//           <p><strong>Category:</strong> {item.category}</p>
//           <p><strong>Occasion:</strong> {item.occasion}</p>
//         </div>
//       )}
//     </div>
//   );
// }

// export default WardrobeCard;