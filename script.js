function incOneA(){
    let oldervalue = document.getElementById("Ascore")
    oldervalue.textContent=parseInt(oldervalue.textContent)+1

}
function incTwoeA(){
    let oldervalue = document.getElementById("Ascore")
    oldervalue.textContent=parseInt(oldervalue.textContent)+2

}
function incThreeeA(){
    let oldervalue = document.getElementById("Ascore")
    oldervalue.textContent=parseInt(oldervalue.textContent)+3

}
function reset(obj){
    let newRest = document.getElementById(obj)
    newRest.textContent=0

}
function incOneB(){
    let oldervalue = document.getElementById("Bscore")
    oldervalue.textContent=parseInt(oldervalue.textContent)+1
}
function incTwoB(){
    let oldervalue = document.getElementById("Bscore")
    oldervalue.textContent=parseInt(oldervalue.textContent)+2
}
function incThrB(){
    let oldervalue = document.getElementById("Bscore")
    oldervalue.textContent=parseInt(oldervalue.textContent)+3
}

function dec(obj){

    
    let oldervalue = document.getElementById(obj)
    if(parseInt(oldervalue.textContent)===0) return
    oldervalue.textContent=parseInt(oldervalue.textContent)-1


}