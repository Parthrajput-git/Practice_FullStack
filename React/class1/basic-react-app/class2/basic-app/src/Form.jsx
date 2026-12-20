function formSubmited(event){
    event.preventDefault();
    console.log("form was Submited");

    
};

export default function Form() {
    return (<>
       <form onSubmit={formSubmited}>
        <input placeholder="write something"></input>
        <button >Submit!</button>
       </form>
    </>
    )
}