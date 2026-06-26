function ProductCard({ name, price, description }) {
  return (
    <div className="bg-white rounded-2xl shadow-md p-5 border border-gray-200 hover:shadow-xl transition">
      <h2 className="text-xl font-bold text-gray-800 mb-2">{name}</h2>
      <p className="text-blue-600 font-semibold mb-2">{price}</p>
      <p className="text-gray-600 text-sm leading-6">{description}</p>
    </div>
  );
}

export default ProductCard;
