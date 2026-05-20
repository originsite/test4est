import Ingredients from "./ingredients"
export default function BodySection(){

    // Ingredients array
    let list = []
    // submit form action
    function formSubmit(e){
        e.preventDefault()
        console.log("form submitted")
        onSuccess(true)
        const formData = new FormData(e.currentTarget)
        const newIngredient = formData.get("ingredient")
        list.push(newIngredient);
        console.log(list);
        <Ingredients />
    }

    function onSuccess(bool){
        console.log("Success : ", bool);
    }

    return(<div className="body-section">
    
    
    <form onSubmit={formSubmit}>
        <input 
            type="text"
            name="ingredient"
            placeholder="eg. potato"
            aria-label="Add ingredient"
            className="input-data"
        />
        <button className="add-ind">
            Add Ingredient
        </button>

    </form>
    
    </div>)
}