
// import Navbar from "./components/Navbar";
// import LearningCard from "./components/LearningCard";

// function App() {
//   return (
//     <>
//       <Navbar />

//       <div className="dashboard">
//         <LearningCard />
//       </div>
//     </>
//   );
// }

// export default App;

//---------------------------
// import Navbar from "./components/Navbar";
// import LearningCard from "./components/LearningCard";

// function App() {
//   return (
//     <>
//       <Navbar />

//       <div className="dashboard">

//         <LearningCard
//           title="React"
//           description="Learning frontend development with React."
//           buttonText="Continue Learning"
//         />

//         <LearningCard
//           title="Python"
//           description="Learning Python programming."
//           buttonText="Start Learning"
//         />

//         <LearningCard
//           title="Artificial Intelligence"
//           description="Exploring AI and Machine Learning."
//           buttonText="Explore"
//         />

//         <LearningCard
//           title="JavaScript"
//           description="Learning interactive web development."
//           buttonText="Continue"
//         />
        

//       </div>
//     </>
//   );
// }

// export default App;

//Enhanced version with array and mapping function
import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import LearningCard from "./components/LearningCard";

import ProductList from "./components/ProductList";


function App() {

/*
  const subjects = [
    {
      title: "React",
      description: "Learning frontend development with React.",
      buttonText: "Continue Learning"
    },
    {
      title: "Python",
      description: "Learning Python programming.",
      buttonText: "Start Learning"
    },
    {
      title: "Artificial Intelligence",
      description: "Exploring AI and Machine Learning.",
      buttonText: "Explore"
    },
    {
      title: "JavaScript",
      description: "Learning interactive web development.",
      buttonText: "Continue"
    },
    {
      title: "SQL",
      description: "Learning database management with SQL.",
      buttonText: "Start Learning"
    }
  ];*/

  // Shopping products data
  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 1499,
      category: "Audio",
      icon: "🎧"
    },
    {
      id: 2,
      name: "Smart Watch",
      price: 2499,
      category: "Wearables",
      icon: "⌚"
    },
    {
      id: 3,
      name: "Sneakers",
      price: 1999,
      category: "Fashion",
      icon: "👟"
    },
    {
      id: 4,
      name: "Backpack",
      price: 999,
      category: "Accessories",
      icon: "🎒"
    }
  ];

  const [cart, setCart] = useState([]);
  console.log(cart);
  // changed: derive the displayed cart count from current cart state.
  const totalItems = cart.reduce(
    (total, item) => total + item.quantity, 0
  );

  function addToCart(product) {

  setCart(prevCart => {
    const existingProduct = prevCart.find(
      item => item.id === product.id
    );

    if (existingProduct) {
      return prevCart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    }


    return [...prevCart, { ...product, quantity: 1 }];
  });
}


  return (
    <>
      <Navbar />
    

     {/* <div className="dashboard">

        {subjects.map((subject) => (
          <LearningCard
            title={subject.title}
            description={subject.description}
            buttonText={subject.buttonText}
          />
        ))}

      </div> */}
      
      {/* shopping cart */}
      <h2 style={{ color: 'green' }}>🛒 Cart Items: {totalItems}</h2>
      <main>
        <h1 style={{color: 'blue'}}>Explore Products</h1>
        

        <ProductList products={products} 
        onAddToCart={addToCart}

        
        />
        
        

      </main>
    </>
  );
}

export default App;


