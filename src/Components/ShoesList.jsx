import React from "react";
import ShoesCard from "./ShoesCard";

const ShoesList = (props) => {
    const {arrShoes,onSelectShoe} = props;
  return (
    <>
      {arrShoes.map((shoes, index) => {
        return (
          <ShoesCard shoes={shoes} onSelectShoe={onSelectShoe}/>
        );
      })}
    </>
  );
};

export default ShoesList;
