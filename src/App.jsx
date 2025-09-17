import React from "react";
import WordgBlogs from "./Components/Sofasection/Blogs";
import ProductsSection from "./Components/Productsection/ProductsSection";
import Footer from "./Components/Footersection/Footer";
import Card from "./Components/Cardsection/Card";
import TrendingProduct from "./Components/Cardsection/Product";
import Hero from "./Components/Herosecton/Hero";
import MyPhoto1 from "./assets/images/person1.png";
import MyPhoto2 from "./assets/images/person2.png";
import MyPhoto3 from "./assets/images/person3.png";
import MyPhoto4 from "./assets/images/person1.png";
import chairGreen from "./assets/images/sofaa.PNG";
import chairOrange from "./assets/images/sofaa.PNG";
import chairBlue from "./assets/images/sofaa.PNG";
function App() {
  const productData = {
    name: "Sofa",
    style: "Italy Style",
    price: 75.0,
    highlight: "Elegance",
    description:
      "Discover furniture that blends clean lines with cozy elegance - made to make space feel stylish and uniquely yours.",
    colors: [
      { code: "#2E8B57", image: chairGreen },
      { code: "#FFA500", image: chairOrange },
      { code: "#00CED1", image: chairBlue },
    ],
    users: [MyPhoto1, MyPhoto2, MyPhoto3, MyPhoto4],
    userCount: 30000,
  };

  return (
    <div>
      <div className="font-sans">
        <Hero product={productData} />
      </div>

      <Card />
      <TrendingProduct />
      <ProductsSection />
      <WordgBlogs />

      <Footer />
    </div>
  );
}

export default App;
