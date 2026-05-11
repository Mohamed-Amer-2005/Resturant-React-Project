import styled from "styled-components";

// Card style
const Card = styled.div`
  border: 1px solid #ddd;
  padding: 15px;
  margin: 10px;
  text-align: center;
  border-radius: 10px;
  background: #fff;
  transition: 0.3s;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
  }

  img {
    width: 100%;
    height: 160px;
    object-fit: cover;
    border-radius: 8px;
  }

  h4 {
    margin-top: 10px;
  }

  p {
    margin: 5px 0;
    color: #666;
  }
`;

// Add button style
const AddBtn = styled.button`
  background: #e4b95b;
  border: none;
  color: white;
  padding: 6px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 18px;
  margin-top: 10px;

  &:hover {
    background: #383848;
  }
`;

// Food card component
export default function FoodCard({ food, onAdd }) {
  return (
    <Card>
      {/* Food image */}
      <img src={food.image} alt={food.title} />

      {/* Food title */}
      <h4>{food.title}</h4>

      {/* Food price */}
      <p>{food.price} EGP</p>

      {/* Food description */}
      <p>{food.desc}</p>

      {/* Add to cart button */}
      <AddBtn onClick={() => onAdd(food)}>+</AddBtn>
    </Card>
  );
}
