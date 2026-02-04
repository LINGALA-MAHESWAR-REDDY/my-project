import Parent from "../components/Parent";

export default function Menu({ addToCart }) {
  return (
    <div>
      <h2>Menu Page</h2>
      <Parent addToCart={addToCart} />
    </div>
  );
}
