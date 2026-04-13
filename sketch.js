let headerElement;
let slider;
let inputText;
let dropdown;


function setup() {
  createCanvas(400, 400);
  
  headerElement = createElement('h2','hi this is an h2')
   headerElement.position(0,0)
  headerElement.html('i have changed this')
  
  slider = createSlider(0,width, width/2,100)
  
  inputText = createInput('some text')
  inputText.position(10,350)
  
  dropdown = createSelect()
  dropdown.option('sky blue','skyblue')
  dropdown.option('pink')
}
 

function draw() {
  background(dropdown.selected());
  text('this is text inside     canvas',slider.value(),height/2)
}