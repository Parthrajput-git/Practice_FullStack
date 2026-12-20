function printHello() {
    console.log("Hello programrs");

};

function mouseOver() {
    console.log("Bye Bye!");

};
function dbClick(){
    console.log("I am double click!!");
    
};

export default function Button() {

    return (
        <>
            <div>
                <button onClick={printHello}>Click</button>
                <p onMouseOver={mouseOver}>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis, accusamus. Distinctio sapiente incidunt cupiditate recusandae? Mollitia, necessitatibus omnis odit, nisi officiis, corrupti doloribus libero voluptates vero molestias beatae? Fugit, neque?
                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Deserunt excepturi nisi itaque, tenetur sit laboriosam? Quaerat, ad voluptates sequi debitis eveniet unde consequuntur laboriosam eius soluta sed, repudiandae, eos quia?

                </p>
              <button onDoubleClick={dbClick}>DBClick</button>

            </div>
        </>
    )
}