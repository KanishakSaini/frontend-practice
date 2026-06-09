let count = 0 ;

function Increment(){
    count += 1;
    document.getElementById("count-el").textContent = count;
    console.log("The button was clicked")
}

function save(){
    console.log(count);
}