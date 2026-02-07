document.getElementById("videoForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let title = document.getElementById("title").value;
    let cName = document.getElementById("cName").value;
    let views = document.getElementById("views").value;
    let monthsOld = document.getElementById("monthsOld").value;
    let duration = document.getElementById("duration").value;
    let thumbnail = document.getElementById("thumbnail").value;

    createCard(title, cName, views, monthsOld, duration, thumbnail)
});
function createCard(title, cName, views, monthsOld, duration, thumbnail){

    let viewstr
    if (views<1000){
        viewstr = views}
    else if (views > 1000000){
        viewstr = views/1000000 + "M"}
    else {
        viewstr = views/1000 + "K"}

        
let html = `<div class="container">
        <div class="card">
            <div class="image">
                <img
                    src="${thumbnail}" />
                <div class="capsule">${duration}</div>
            </div>
            <div class="text">
                <h1>${title}</h1>
                <p>${cName} • ${viewstr} views • ${monthsOld} months ago</p>
            </div>
        </div>
    </div>`

 document.querySelector(".container").innerHTML = document.querySelector(".container").innerHTML + html
    }