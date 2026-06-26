import ProductCard from "./components/ProductCard";

function App() {
  const products = [
    {
      id: 1,
      name: "Laptop",
      price: "$1,500",
      description: "A powerful laptop for programming and everyday tasks",
    },
    {
      id: 2,
      name: "Smartphone",
      price: "$900",
      description: "A smart phone with a great camera and long battery life",
    },
    {
      id: 3,
      name: "Headphones",
      price: "$120",
      description: "Wireless headphones with high-quality sound",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
        Product List
      </h1>

      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            description={product.description}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
