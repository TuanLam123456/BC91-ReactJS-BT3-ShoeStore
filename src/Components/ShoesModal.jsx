import React from "react";

const ShoesModal = ({ selectedShoe, onClose }) => {
  if (!selectedShoe) return null;

  return (
    <div
      className="modal fade show"
      style={{ display: "block", backgroundColor: "rgba(0,0,0,.5)" }}
    >
      <div className="modal-dialog modal-lg">
        <div className="modal-content">
          <div className="modal-header">
            <h5 className="modal-title">{selectedShoe.name}</h5>
            <button className="btn-close" onClick={onClose}></button>
          </div>

          <div className="modal-body row">
            <div className="col-5">
              <img
                src={selectedShoe.image}
                alt={selectedShoe.name}
                className="img-fluid"
              />
            </div>
            <div className="col-7">
              <p><strong>Price:</strong> ${selectedShoe.price}</p>
              <p><strong>Description:</strong></p>
              <p>{selectedShoe.description}</p>
              <p><strong>Quantity:</strong> {selectedShoe.quantity}</p>
            </div>
          </div>

          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={onClose}>
              Close
            </button>
            <button className="btn btn-dark">
              Add to cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShoesModal;
