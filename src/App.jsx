import Rating from "./components/Rating"
import List from "./components/List"
const App = () => {

  const cities = [
    "Tokyo",
    "Amesterdam",
    'Oslo'
  ]

  const foods = [
    "Pizza",
    "Burger",
    "Sushi",
    "Salad"
  ]

  const colors = [
    "red",
    "green",
    "blue",
    "yellow"
  ]

  const title1 = "My Cities"
  const title2 = "My Food"
  const title3 = "My Colors"
  return (
    <div>
      <Rating title="Rate Your Experience" />
 
    </div>
  )
}

export default App