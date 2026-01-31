import React from 'react'

function IngredientList({ items }) {
    console.log(items);
  return (
    <>
        <h1>Ingredients List</h1>
        {/* <ul>
            <li>I cup of butter</li>
            <li>I cup of butter</li>
            <li>I cup of butter</li>
            <li>I cup of butter</li>
            <li>I cup of butter</li>
            <li>I cup of butter</li>
        </ul> */}
        <ul>
            {
                items.map((ingredient, i) => (
                    <li key={i}>{ingredient}</li>
                ))
            }
        </ul>
    </>
  )
}

export default IngredientList;