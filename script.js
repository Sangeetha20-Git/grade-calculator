function getGrade(){
    let mark = Number(document.getElementById("mark").value);
    let result = "";
    color = "green";

    if(isNaN(mark)){
        result="Enter valid number";
        color : "red";
    }else if(mark>=90){
        result="Grade A";
    } else if (mark>=75 && mark<=89){
        result="Grade B";
    } else if (mark>=60 && mark<=74){
        result="Grade C";
    } else if (mark>=40 && mark<=59){
        result="Grade D"; 
    } else {
        result="Fail";
        color = "red";
    }
0
    let output=document.getElementById("Finalresult");
    output.innerText=result;
    output.style.color=color;

}

function clearInput(){
    document.getElementById("mark").value="";
    document.getElementById("Finalresult").innerText="";
}
        
        

    
    
