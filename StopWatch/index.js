const displayTime = document.getElementById("displayTime")
let seconds=0
let minutes=0
let hours=0


let timer = null

function stopwatch() {
    seconds++;
    if (seconds == 60) {
        seconds = 0
        minutes++;
        if (minutes == 60) {
            minutes = 0
            hours++
        }
    }

    let h = hours < 10 ? "0" + hours : hours
    let m = minutes < 10 ? "0" + minutes : minutes
    let s = seconds < 10 ? "0" + seconds : seconds

    displayTime.innerHTML = h + ":" + m + ":" + s
}

function watchStart() {
    if (timer !== null) {
        clearInterval(timer)
    }
    timer = setInterval(stopwatch, 1000)
}

function stopWatch(){
    clearInterval(timer)
}
function resetWatch(){
    clearInterval(timer)
    seconds=0
    minutes=0
    hours=0
    displayTime.innerHTML="00:00:00"
}


function findMissingNumber(arr){
    let n=arr.length+1
    let min=Math.min(...arr)
    let max=min + n-1

    let expectedSum=((min+max)*n)/2

    let actualSum=arr.reduce((sum,num)=>sum+num,0)
    return expectedSum-actualSum
}
const array=[2,3,4,6,7]

console.log("Missing Number");
console.log(findMissingNumber(array));

