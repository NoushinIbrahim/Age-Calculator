let useerInput = document.getElementById("date");
useerInput.max = new Date().toISOString().split("T")[0];

function calculateage(){
    let birthDate = new Date(useerInput.value);

    let d1 = birthDate.getDate();
    let m1 = birthDate.getMonth() + 1;
    let y1 = birthDate.getFullYear();
    let result = document.getElementById("result");

    let today = new Date();

    let d2 = today.getDate();
    let m2 = today.getMonth() + 1;
    let y2 = today.getFullYear();

    let d3, m3, y3;

    y3 = y2 - y1;

    if (m2 >=m1) {
        m3 = m2 - m1;
    }else{
        y3--;
        m3 = 12 + m2 - m1;
    }
    if (d2 >= d1) {
        d3 = d2 - d1;
    }else{
        m3--;
        d3 = getdaysmonth(y2, m2 - 1) + d2 - d1;
}
    if (m3 < 0) {
        m3 = 11;
        y3--;
    }
    result.innerHTML = `You are ${y3} Years ${m3} Months ${d3} Days Old`;
    
}

function getdaysmonth(year, month){
    return new Date(year, month, 0).getDate();
}

// 2nd Attempt ==========================================================================================


// let useerInput = document.getElementById("date");
// useerInput.max = new Date().toDateString().split("T")[0];

// function calculateage(){
//     let birthDate = new Date(useerInput.value);  //this is user input date

//     let d1 = birthDate.getDate();  //this will show date from user input
//     let m1 = birthDate.getMonth() + 1; //this is month from user input
//     let y1 = birthDate.getFullYear(); //this is year from user input

//     let today = new Date(); //this is current date

//     let d2 =today.getDate(); //this is current date
//     let m2 = today.getMonth() + 1; //this is current month
//     let y2 = today.getFullYear(); //this is current year

//     let d3, m3, y3; //this is age variable that we will get after calculation

//     y3 = y2 - y1; //calculating year difference

//     if (m2 >= m1){
//         m3 = m2 - m1; //this will calculate month difference like 8-5=3 8 is current month and 5 is user input month
//     }else{
//         y3--; //decreasing year by 1 if current month is less than user input month
//         m3 = 12 + m2 - m1; //this will calculate month difference like 12+2-5=9 if current month is 2 and user input month is 5 2

//     }if (d2 >=d1) {
//         d3 = d2 - d1; //this will calculate date difference like 25-15=10 25 is current date and 15 is user input date
//     }else{
//         m3--; //decreasing month by 1 if current date is less than user input date
//         d3 = getdaysmonth(y1, m1) + d2 - d1; //this will calculate date difference like 30+5-15=20 if current date is 5 and user input date is 15
//     }if (m3 < 0) {
//         m3 = 11; //if month is less than 0 then month will be 11
//         y3--; //decreasing year by 1 if month is less than 0
//     }
//     }
//     let result = document.getElementById("result");
//     result.innerHTML = `You are ${y3} Years ${m3} Months ${d3} Days Old`;




// function getdaysmonth(year, month){ 
//     return new Date(year, month, 0).getDate();

// }