import classes from './meals-grid.module.css'
import MealItem from '../../components/meals/MealItem'
const MealsGrid = ({meals}) => {
    
  return (
     <ul className={classes.meals}>
        {meals.map(meal => <li>
            <MealItem {...meal}/>
        </li>)}
     </ul>
  )
}

export default MealsGrid
