export default function Basket({ basket, onRemove, onPlus, onMinus }) {

  return (
    <div>
      <h2>Basket</h2>

      <table className="table table-bordered table-striped">
        <thead>
          <tr>
            <th>Title</th>
            <th>Price</th>
            <th>Qty</th>
            <th>Subtotal</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {basket.map(item => (
            <tr key={item.id}>
              <td>{item.title}</td>
              <td>{item.price} USD</td>
              <td>{item.quantity}</td>
              <td>{item.price * item.quantity} USD</td>

              <td>
                <button
                  className="btn btn-success mx-1"
                  onClick={() => onPlus(item.id)}
                >
                  +
                </button>

                <button
                  className="btn btn-dark mx-1"
                  onClick={() => onMinus(item.id)}
                >
                  -
                </button>

                <button
                  onClick={() => onRemove(item.id)}
                  className="btn btn-danger mx-1"
                >
                  x
                </button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>
    </div>
  );
}