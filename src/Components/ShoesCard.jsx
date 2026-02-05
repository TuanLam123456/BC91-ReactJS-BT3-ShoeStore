import React from "react";

const ShoesCard = (props) => {
  const { shoes,onSelectShoe } = props;
  return (
    <div className="col-4" key={shoes.id}>
      <div className="card mb-5">
        <img className="card-img-top" src={shoes.image} alt={shoes.name} />
        <h5 className="ps-3 card-title">{shoes.name}</h5>
        <p className="ps-3 card-title">${shoes.price}</p>
        <button className="ms-3 mb-3 btn btn-dark w-50" onClick={e => {
            onSelectShoe(shoes)
        }}>
          Add to cart <i className="fa fa-shopping-cart"></i>
        </button>
      </div>
    </div>
  );
};

export default ShoesCard;
