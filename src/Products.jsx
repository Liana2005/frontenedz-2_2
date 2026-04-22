export default function Products({ products, onMove }) {

  return (
    <div>
      <h2>Products</h2>

      <div className="row">
        {products.map(product => (
          <div className="col-md-4 my-4" key={product.id}>

            <img
              className="img-thumbnail"
              width={200}
              src={product.picture}
              alt={product.title}
            />

            <p>{product.title}</p>

            <p className="text-danger">
              <strong>{product.price} USD</strong>
            </p>

            <button
              className="btn btn-outline-dark"
              onClick={() => onMove(product)}
            >
              Move
            </button>

          </div>
        ))}
      </div>
    </div>
  );
}